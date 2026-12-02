"use client";

import { useState } from "react";
import { Download, LoaderCircle } from "lucide-react";

export default function ExportButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleExport() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "/api/admin/registrations/export",
        {
          cache: "no-store",
        }
      );

      if (response.status === 401) {
        window.location.replace("/admin/login");
        return;
      }

      if (!response.ok) {
        throw new Error("Export failed");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;
      link.download = "Natraj-Event-Registrations-2026.csv";

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => URL.revokeObjectURL(url), 1000);

    } catch {
      setError("Unable to download CSV. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="export-button-wrapper">

      <button
        type="button"
        className="registration-export"
        onClick={handleExport}
        disabled={loading}
      >
        {loading ? (
          <LoaderCircle
            size={18}
            className="export-spinner"
          />
        ) : (
          <Download size={18} />
        )}

        {loading ? "Exporting..." : "Export All CSV"}

      </button>

      {error && (
        <p className="export-error" role="alert">
          {error}
        </p>
      )}

    </div>
  );
}