"use client";

import { useState, type FormEvent } from "react";

import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  LoaderCircle,
  CircleAlert,
  ShieldCheck,
} from "lucide-react";

export default function AdminLoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");
    setLoading(true);

    const form = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          email: form.get("email"),
          password: form.get("password"),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setError(
          result.message || "Login अयशस्वी."
        );
        return;
      }

      if (
        result.redirectTo === "/admin/dashboard" ||
        result.redirectTo === "/admin/scanner"
      ) {
        window.location.replace(result.redirectTo);
      } else {
        setError("Invalid login response.");
      }
    } catch {
      setError(
        "Server शी संपर्क होऊ शकला नाही."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      className="admin-login-form"
      onSubmit={handleSubmit}
    >
      <fieldset disabled={loading}>

        <label htmlFor="admin-email">
          EMAIL ADDRESS
        </label>

        <div className="admin-input-wrapper">

          <Mail size={20} />

          <input
            id="admin-email"
            name="email"
            type="email"
            placeholder="Enter your email address"
            autoComplete="username"
            required
          />

        </div>

        <label htmlFor="admin-password">
          PASSWORD
        </label>

        <div className="admin-input-wrapper">

          <LockKeyhole size={20} />

          <input
            id="admin-password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            autoComplete="current-password"
            required
          />

          <button
            type="button"
            className="admin-password-toggle"
            aria-label={
              showPassword
                ? "Hide password"
                : "Show password"
            }
            onClick={() =>
              setShowPassword(!showPassword)
            }
          >
            {showPassword ? (
              <EyeOff size={19} />
            ) : (
              <Eye size={19} />
            )}
          </button>

        </div>

        {error && (
          <div className="admin-login-error" role="alert">
            <CircleAlert size={19} />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          className="admin-login-submit"
        >
          {loading ? (
            <>
              <LoaderCircle
                size={21}
                className="admin-spinner"
              />
              SIGNING IN...
            </>
          ) : (
            <>
              SIGN IN TO DASHBOARD
              <ArrowRight size={21} />
            </>
          )}
        </button>

      </fieldset>

      <div className="admin-security-note">
        <ShieldCheck size={17} />
        Authorized Personnel Only
      </div>

    </form>
  );
}