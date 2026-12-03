"use client";

import { useRef, useState } from "react";

import {
  Download,
  Share2,
  Check,
  Camera,
  AlertTriangle,
  LoaderCircle,
} from "lucide-react";

type PassActionsProps = {
  variant?: "notice" | "footer";
};

export default function PassActions({
  variant = "footer",
}: PassActionsProps) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const savingRef = useRef(false);

  function savePass() {
    setError("");
    window.print();
  }

  async function downloadImage() {
    if (savingRef.current) return;

    setError("");
    setSaving(true);
    savingRef.current = true;

    try {
      const pass = document.getElementById(
        "digital-entry-pass"
      );

      if (!pass) {
        throw new Error("Pass not found");
      }

      await document.fonts.ready;

      await Promise.all(
        Array.from(pass.querySelectorAll("img")).map(
          (image) => image.decode()
        )
      );

      const { toPng } = await import("html-to-image");

      const dataUrl = await toPng(pass, {
        pixelRatio: 2,
        backgroundColor: "#0b1422",
        cacheBust: false,
      });

      const link = document.createElement("a");

      link.download = "Audiotrack-Entry-Pass-2026.png";
      link.href = dataUrl;

      document.body.appendChild(link);
      link.click();
      link.remove();

    } catch {
      setError(
        "पासची इमेज डाउनलोड करता आली नाही. कृपया PDF पर्याय वापरा किंवा मोबाईलवर स्क्रीनशॉट घ्या."
      );
    } finally {
      setSaving(false);
      savingRef.current = false;
    }
  }

  async function sharePass() {
    setError("");

    const url = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: "Audiotrack Live Outdoor Demo 2026",
          text: "My Digital Event Entry Pass",
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);

        setCopied(true);

        window.setTimeout(() => {
          setCopied(false);
        }, 3000);
      }
    } catch (error) {
      if (
        error instanceof Error &&
        error.name === "AbortError"
      ) {
        return;
      }

      setError(
        "Pass Share करता आला नाही. Browser मधील Link Copy करा."
      );
    }
  }

  if (variant === "notice") {
    return (
      <section
        className="pass-important-notice"
        aria-label="प्रवेशासाठी महत्त्वाची सूचना"
      >
        <div className="pass-notice-heading">
          <AlertTriangle size={23} />
          <h2>महत्त्वाची सूचना</h2>
        </div>

        <p className="pass-notice-main">
          कार्यक्रमाच्या प्रवेशासाठी हा QR पास आवश्यक आहे.
        </p>

        <p className="pass-notice-description">
          कृपया हा पास डाउनलोड करून ठेवा किंवा
          त्याची इमेज मोबाईलमध्ये जतन करा.
        </p>

        <div className="pass-quick-actions">

          <button
            type="button"
            className="pass-quick-download"
            onClick={savePass}
            disabled={saving}
          >
            <Download size={20} />
            पास डाउनलोड करा
          </button>

          <span className="pass-notice-or">
            किंवा
          </span>

          <button
            type="button"
            className="pass-quick-screenshot"
            onClick={downloadImage}
            disabled={saving}
          >
            {saving ? (
              <LoaderCircle
                size={20}
                className="pass-download-spinner"
              />
            ) : (
              <Camera size={20} />
            )}

            {saving
              ? "इमेज तयार होत आहे..."
              : "स्क्रीनशॉट जतन करा"}
          </button>

        </div>

        <p className="pass-image-note">
          स्क्रीनशॉट पर्यायातून संपूर्ण पास PNG इमेजमध्ये
          डाउनलोड होईल.
        </p>

        {error && (
          <p role="alert" className="pass-action-error">
            {error}
          </p>
        )}

        <p className="pass-notice-bottom">
          प्रवेशावेळी हा QR पास दाखवा.
        </p>

      </section>
    );
  }

  return (
    <div className="pass-actions-wrapper">

      <div className="pass-share-warning">
        हा तुमचा वैयक्तिक प्रवेश पास आहे.
        अनोळखी व्यक्तीसोबत शेअर करू नका.
      </div>

      <div className="pass-actions">

        <button
          type="button"
          className="pass-save-button"
          onClick={savePass}
        >
          <Download size={21} />
          SAVE AS PDF
        </button>

        <button
          type="button"
          className="pass-share-button"
          onClick={sharePass}
        >
          {copied ? (
            <Check size={21} />
          ) : (
            <Share2 size={21} />
          )}

          {copied ? "LINK COPIED" : "SHARE PASS"}
        </button>

      </div>

      {error && (
        <p role="alert" className="pass-action-error">
          {error}
        </p>
      )}

      <p className="pass-action-note">
        कार्यक्रमाच्या दिवशी प्रवेशासाठी
        हा पास मोबाइलमध्ये Save करून ठेवा.
      </p>

    </div>
  );
}