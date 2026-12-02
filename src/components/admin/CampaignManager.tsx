"use client";

import { useSyncExternalStore, useState } from "react";

import QRCode from "qrcode";

import {
  Copy,
  Check,
  QrCode,
  Download,
  ExternalLink,
  Megaphone,
  Link2,
  X,
} from "lucide-react";

import { campaigns } from "@/lib/campaigns";

function subscribe() {
  return () => {};
}

function getSnapshot() {
  return window.location.origin;
}

function getServerSnapshot() {
  return "";
}

export default function CampaignManager() {

  const baseUrl = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
  const [copied, setCopied] = useState("");
  const [qrImage, setQrImage] = useState("");
  const [qrName, setQrName] = useState("");
  const [qrId, setQrId] = useState("");
  const [qrLink, setQrLink] = useState("");
  const [error, setError] = useState("");
  const [generating, setGenerating] = useState(false);



  function getCampaignLink(id: string) {

    if (!baseUrl) return "";

    const url = new URL("/register", baseUrl);

    url.searchParams.set("source", id);

    return url.toString();
  }

  async function copyLink(id: string) {

    setError("");

    try {

      await navigator.clipboard.writeText(
        getCampaignLink(id)
      );

      setCopied(id);

    } catch {

      setError(
        "Unable to copy. Please copy the link manually."
      );

    }
  }

  async function generateQR(
    id: string,
    name: string
  ) {

    if (generating || !baseUrl) return;

    setError("");
    setGenerating(true);

    try {

      const link = getCampaignLink(id);

      const image = await QRCode.toDataURL(
        link,
        {
          width: 1200,
          margin: 4,
          errorCorrectionLevel: "M",
          color: {
            dark: "#000000",
            light: "#ffffff",
          },
        }
      );

      setQrImage(image);
      setQrName(name);
      setQrId(id);
      setQrLink(link);

    } catch {

      setError("Unable to generate QR code.");

    } finally {

      setGenerating(false);

    }
  }

  function downloadQR() {

    if (!qrImage) return;

    const anchor = document.createElement("a");

    anchor.href = qrImage;

    anchor.download =
      `Natraj-Campaign-${qrId}-QR.png`;

    anchor.click();
  }

  function closeQR() {

    setQrImage("");
    setQrName("");
    setQrId("");
    setQrLink("");
  }

  return (
    <div className="campaign-manager">

      <section className="campaign-overview">

        <Megaphone size={30} />

        <div>

          <span>CAMPAIGN MANAGEMENT</span>

          <h2>Marketing Link Generator</h2>

          <p>
            Generate unique registration links
            and QR codes for every marketing campaign.
          </p>

        </div>

      </section>

      <div className="campaign-domain">

        <Link2 size={20} />

        <div>
          <small>Current Website Domain</small>
          <strong>
            {baseUrl || "Loading..."}
          </strong>
        </div>

      </div>

      {baseUrl.includes("localhost") && (
        <div className="campaign-warning">
          Development links are for local testing only.
          Generate new links after website deployment.
        </div>
      )}

      {error && (
        <div className="analytics-error" role="alert">
          {error}
        </div>
      )}

      <div className="campaign-grid">

        {campaigns.map((campaign) => (

          <article
            className="campaign-card"
            key={campaign.id}
          >

            <div className="campaign-card-top">

              <div className="campaign-icon">
                <Megaphone size={22} />
              </div>

              <span className="campaign-platform">
                {campaign.platform}
              </span>

            </div>

            <h3>{campaign.name}</h3>

            <p>{campaign.medium}</p>

            <input
              className="campaign-link-input"
              aria-label={`${campaign.name} link`}
              readOnly
              value={getCampaignLink(campaign.id)}
              onFocus={(event) =>
                event.target.select()
              }
            />

            <div className="campaign-actions">

              <button
                disabled={!baseUrl}
                onClick={() =>
                  copyLink(campaign.id)
                }
              >

                {copied === campaign.id ? (
                  <Check size={16} />
                ) : (
                  <Copy size={16} />
                )}

                {copied === campaign.id
                  ? "Copied"
                  : "Copy Link"}

              </button>

              <button
                disabled={!baseUrl || generating}
                onClick={() =>
                  generateQR(
                    campaign.id,
                    campaign.name
                  )
                }
              >
                <QrCode size={16} />
                QR Code
              </button>

              {baseUrl && (
                <a
                  href={getCampaignLink(campaign.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${campaign.name} link`}
                >
                  <ExternalLink size={17} />
                </a>
              )}

            </div>

          </article>

        ))}

      </div>

      {qrImage && (

        <div className="campaign-modal-overlay">

          <section
            className="campaign-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="campaign-qr-title"
          >

            <button
              className="campaign-modal-close"
              onClick={closeQR}
              aria-label="Close QR code"
            >
              <X size={23} />
            </button>

            <QrCode size={30} />

            <h2 id="campaign-qr-title">
              {qrName}
            </h2>

            <p>Registration QR Code</p>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={qrImage}
              alt={`${qrName} registration QR code`}
              className="campaign-qr-image"
            />

            <small className="campaign-qr-url">
              {qrLink}
            </small>

            <button
              className="campaign-download"
              onClick={downloadQR}
            >
              <Download size={20} />
              Download QR Code
            </button>

            <small>
              High-resolution PNG — 1200 × 1200 px
            </small>

          </section>

        </div>

      )}

    </div>
  );
}