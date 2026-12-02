"use client";

import { useEffect, useRef, useState } from "react";
import type { Html5Qrcode } from "html5-qrcode";

import {
  Camera,
  CameraOff,
  ScanQrCode,
  CircleCheck,
  CircleX,
  TriangleAlert,
  LoaderCircle,
  Keyboard,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

type ScanResult = {
  success: boolean;
  code: string;
  message: string;
  registration_number?: string;
  full_name?: string;
  business_type?: string;
  city?: string;
  checked_in_at?: string;
};

export default function QRScanner() {

  const scannerRef = useRef<Html5Qrcode | null>(null);
  const busyRef = useRef(false);
  const startingRef = useRef(false);
  const mountedRef = useRef(true);

  const audioRef = useRef<AudioContext | null>(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [starting, setStarting] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [manualValue, setManualValue] = useState("");
  const [result, setResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState("");

  const [approvedCount, setApprovedCount] = useState(0);
  const [duplicateCount, setDuplicateCount] = useState(0);

  function prepareAudio() {
    try {
      if (!audioRef.current) {
        audioRef.current = new AudioContext();
      }

      void audioRef.current.resume().catch(() => {});
    } catch {
      // Sound is optional.
    }
  }

  function playSound(success: boolean) {
    try {
      const audio = audioRef.current;

      if (!audio || audio.state !== "running") return;

      const oscillator = audio.createOscillator();
      const gain = audio.createGain();

      oscillator.connect(gain);
      gain.connect(audio.destination);

      oscillator.type = "sine";
      oscillator.frequency.value = success ? 880 : 220;

      gain.gain.value = 0.12;

      oscillator.start();
      oscillator.stop(audio.currentTime + 0.25);

    } catch {
      // Scanner continues without sound.
    }
  }

  async function stopCamera() {
    const scanner = scannerRef.current;

    if (scanner) {
      try {
        if (scanner.isScanning) {
          await scanner.stop();
        }

        scanner.clear();

        if (scannerRef.current === scanner) {
          scannerRef.current = null;
        }
      } catch {
        if (mountedRef.current) {
          setError("Unable to stop camera. Please reload the page.");
        }
      }
    }

    if (mountedRef.current) {
      setCameraActive(false);
    }
  }

  async function verifyPass(qrValue: string) {

    if (busyRef.current || !mountedRef.current) return;

    busyRef.current = true;

    setProcessing(true);
    setResult(null);
    setError("");

    try {

      await stopCamera();

      const response = await fetch("/api/admin/scanner", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          qrValue: qrValue.trim(),
        }),
        cache: "no-store",
      });

      if (response.status === 401) {
        window.location.replace("/admin/login");
        return;
      }

      const data: ScanResult = await response.json();

      if (!mountedRef.current) return;

      setResult(data);

      if (data.code === "APPROVED") {

        setApprovedCount((value) => value + 1);
        playSound(true);

        if (navigator.vibrate) {
          navigator.vibrate(150);
        }

      } else {

        playSound(false);

        if (data.code === "ALREADY_CHECKED_IN") {
          setDuplicateCount((value) => value + 1);
        }

        if (navigator.vibrate) {
          navigator.vibrate([100, 80, 100]);
        }
      }

    } catch {

      if (mountedRef.current) {
        setError(
          "Verification failed. Scan again to confirm entry status."
        );
      }

    } finally {

      busyRef.current = false;

      if (mountedRef.current) {
        setProcessing(false);
      }
    }
  }

  async function startCamera() {

    if (
      startingRef.current ||
      busyRef.current ||
      scannerRef.current
    ) return;

    prepareAudio();

    setError("");
    setResult(null);
    setManualValue("");

    if (!window.isSecureContext || !navigator.mediaDevices) {
      setError(
        "Camera requires HTTPS or localhost."
      );
      return;
    }

    startingRef.current = true;
    setStarting(true);

    try {

      const { Html5Qrcode, Html5QrcodeSupportedFormats } =
        await import("html5-qrcode");

      if (!mountedRef.current) return;

      const scanner = new Html5Qrcode(
        "qr-reader",
        {
          formatsToSupport: [
            Html5QrcodeSupportedFormats.QR_CODE,
          ],
          verbose: false,
        }
      );

      scannerRef.current = scanner;

      await scanner.start(

        {
          facingMode: "environment",
        },

        {
          fps: 8,
          qrbox: (width, height) => {
            const size = Math.floor(
              Math.min(width, height) * 0.72
            );

            return {
              width: size,
              height: size,
            };
          },
        },

        (decodedText) => {
          if (!startingRef.current && !busyRef.current) {
            void verifyPass(decodedText);
          }
        },

        () => {
          // No QR detected yet.
        }

      );

      if (!mountedRef.current) {
        await scanner.stop();
        scanner.clear();
        return;
      }

      setCameraActive(true);

    } catch {

      await stopCamera();

      if (mountedRef.current) {
        setError(
          "Unable to access camera. Check camera permission and try again."
        );
      }

    } finally {

      startingRef.current = false;

      if (mountedRef.current) {
        setStarting(false);
      }
    }
  }

  useEffect(() => {

    mountedRef.current = true;

    return () => {

      mountedRef.current = false;

      const scanner = scannerRef.current;

      if (scanner?.isScanning) {
        void scanner.stop()
          .then(() => scanner.clear())
          .catch(() => {});
      }

      if (audioRef.current) {
        void audioRef.current.close().catch(() => {});
        audioRef.current = null;
      }
    };

  }, []);

  function resetScanner() {
    setResult(null);
    setError("");
    setManualValue("");
  }

  const resultType =
    result?.code === "APPROVED"
      ? "approved"
      : result?.code === "ALREADY_CHECKED_IN"
      ? "duplicate"
      : "denied";

  return (
    <div className="qr-scanner">

      <div className="scanner-stats">

        <div className="scanner-stat">
          <CircleCheck size={22} />
          <strong>{approvedCount}</strong>
          <small>Session Approved</small>
        </div>

        <div className="scanner-stat duplicate">
          <TriangleAlert size={22} />
          <strong>{duplicateCount}</strong>
          <small>Session Duplicates</small>
        </div>

      </div>

      <section className="scanner-camera-card">

        <div className="scanner-camera-title">
          <ScanQrCode size={21} />
          <h2>Live QR Scanner</h2>
        </div>

        <div className="scanner-camera-area">

          <div
            id="qr-reader"
            className="scanner-reader"
          />

          {!cameraActive && !starting && (
            <div className="scanner-placeholder">
              <ScanQrCode size={75} strokeWidth={1} />
              <p>Camera is inactive</p>
              <small>Start camera to scan event passes</small>
            </div>
          )}

          {starting && (
            <div className="scanner-placeholder">
              <LoaderCircle
                size={40}
                className="admin-spinner"
              />
              <p>Starting camera...</p>
            </div>
          )}

        </div>

        <div className="scanner-controls">

          {!cameraActive ? (

            <button
              type="button"
              className="scanner-primary-button"
              onClick={startCamera}
              disabled={starting || processing}
            >
              <Camera size={20} />
              {result ? "Scan Next Pass" : "Start Camera"}
            </button>

          ) : (

            <button
              type="button"
              className="scanner-stop-button"
              onClick={() => void stopCamera()}
              disabled={processing}
            >
              <CameraOff size={20} />
              Stop Camera
            </button>

          )}

        </div>

        <p className="scanner-instruction">
          QR Pass स्कॅनिंगच्या चौकटीमध्ये ठेवा.
        </p>

      </section>

      {processing && (
        <div className="scanner-processing" role="status">
          <LoaderCircle
            size={30}
            className="admin-spinner"
          />
          <strong>Verifying Event Pass...</strong>
        </div>
      )}

      {error && (
        <div className="scanner-error" role="alert">
          <TriangleAlert size={22} />
          <p>{error}</p>
        </div>
      )}

      {result && (
        <section
          className={`scanner-result ${resultType}`}
          aria-live="polite"
        >

          {resultType === "approved" ? (
            <CircleCheck size={65} />
          ) : resultType === "duplicate" ? (
            <TriangleAlert size={65} />
          ) : (
            <CircleX size={65} />
          )}

          <h2>
            {resultType === "approved"
              ? "ENTRY APPROVED"
              : resultType === "duplicate"
              ? "ALREADY CHECKED IN"
              : "ENTRY NOT APPROVED"}
          </h2>

          <p>{result.message}</p>

          {result.full_name && (
            <div className="scanner-attendee">

              <h3>{result.full_name}</h3>

              <strong>
                {result.registration_number}
              </strong>

              <p>
                {result.business_type} · {result.city}
              </p>

              {result.checked_in_at && (
                <small>
                  Check-in: {
                    new Date(
                      result.checked_in_at
                    ).toLocaleString("en-IN", {
                      timeZone: "Asia/Kolkata",
                    })
                  }
                </small>
              )}

            </div>
          )}

          <button
            className="scanner-reset-button"
            onClick={resetScanner}
          >
            <RotateCcw size={17} />
            Clear Result
          </button>

        </section>
      )}

      <section className="scanner-manual-card">

        <div className="scanner-camera-title">
          <Keyboard size={20} />
          <h2>Manual QR Entry</h2>
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();

            if (starting || processing) return;

            prepareAudio();
            void verifyPass(manualValue);
          }}
        >

          <input
            type="text"
            value={manualValue}
            onChange={(event) =>
              setManualValue(event.target.value)
            }
            placeholder="NAL:xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
            aria-label="QR token"
            autoComplete="off"
            spellCheck={false}
            maxLength={40}
            required
          />

          <button
            type="submit"
            disabled={
              processing ||
              starting ||
              !manualValue.trim()
            }
          >
            Verify Pass
          </button>

        </form>

      </section>

      <div className="scanner-security-note">
        <ShieldCheck size={17} />
        Secure Staff Access · Duplicate Entry Protection
      </div>

    </div>
  );
}