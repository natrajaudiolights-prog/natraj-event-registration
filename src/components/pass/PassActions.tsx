"use client";

import { useState } from "react";

import {
  Download,
  Share2,
  Check,
} from "lucide-react";

export default function PassActions() {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  function savePass() {
    window.print();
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