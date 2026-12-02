"use client";

import { useState } from "react";
import { LogOut, LoaderCircle } from "lucide-react";

export default function LogoutButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogout() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/logout", {
        method: "POST",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error("Logout failed");
      }

      window.location.replace("/admin/login");

    } catch {
      setError("Logout failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        className="dashboard-logout"
        onClick={handleLogout}
        disabled={loading}
      >
        {loading ? (
          <LoaderCircle
            size={19}
            className="admin-spinner"
          />
        ) : (
          <LogOut size={19} />
        )}

        <span>Logout</span>
      </button>

      {error && (
        <p role="alert" className="text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}