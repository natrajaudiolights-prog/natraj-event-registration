"use client";

import { useState, useRef } from "react";
import type { FormEvent } from "react";

import {
  UserPlus,
  CircleCheck,
  CircleAlert,
  LoaderCircle,
  Ticket,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

import { businessTypes } from "@/lib/validation";

type RegistrationResult = {
  registrationNumber: string;
  passUrl: string;
  checkedIn: boolean;
  checkedInAt?: string;
};

export default function WalkInForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const submittingRef = useRef(false);

  const [result, setResult] =
    useState<RegistrationResult | null>(null);

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (submittingRef.current) return;

    const form = new FormData(event.currentTarget);

    submittingRef.current = true;
    setLoading(true);
    setError("");

    const payload = {
      full_name: String(form.get("full_name") || ""),
      mobile: String(form.get("mobile") || ""),
      business_name: String(form.get("business_name") || ""),
      business_type: String(form.get("business_type") || ""),
      city: String(form.get("city") || ""),
      taluka: String(form.get("taluka") || ""),
      district: String(form.get("district") || ""),
      equipment_interest: String(
        form.get("equipment_interest") || ""
      ),
      privacy_consent:
        form.get("privacy_consent") === "on",
      marketing_consent:
        form.get("marketing_consent") === "on",
    };

    try {
      const response = await fetch("/api/admin/walk-in", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        cache: "no-store",
      });

      if (response.status === 401) {
        window.location.replace("/admin/login");
        return;
      }

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Registration failed."
        );
      }

      if (
        typeof data.passUrl !== "string" ||
        !/^\/pass\/[0-9a-f-]{36}$/i.test(data.passUrl) ||
        typeof data.registrationNumber !== "string" ||
        data.checkedIn !== true
      ) {
        throw new Error(
          "Unable to verify confirmation. Please check the admin dashboard before retrying."
        );
      }

      setResult({
        registrationNumber: data.registrationNumber,
        passUrl: data.passUrl,
        checkedIn: true,
        checkedInAt: data.checkedInAt,
      });

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  }

  if (result) {
    return (
      <section className="walkin-success">

        <CircleCheck size={70} />

        <h2>Registration & Check-in Successful</h2>

        <p>
          Attendee registration and attendance
          confirmed successfully.
        </p>

        <div className="walkin-registration-id">
          <small>REGISTRATION NUMBER</small>
          <strong>{result.registrationNumber}</strong>
        </div>

        <div className="walkin-confirmation">

          <div>
            <CircleCheck size={20} />
            Registration Confirmed
          </div>

          <div>
            <CircleCheck size={20} />
            Attendance Confirmed
          </div>

          <div>
            <CircleCheck size={20} />
            Digital QR Pass Generated
          </div>

          <div>
            <CircleCheck size={20} />
            Check-in History Saved
          </div>

        </div>

        {result.checkedInAt && (
          <p className="walkin-checkin-time">
            Check-in Time:{" "}
            {new Date(result.checkedInAt).toLocaleString(
              "en-IN",
              {
                timeZone: "Asia/Kolkata",
                dateStyle: "medium",
                timeStyle: "short",
              }
            )}
          </p>
        )}

        <a
          href={result.passUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="walkin-submit"
        >
          <Ticket size={20} />
          View Digital QR Pass
        </a>

        <button
          type="button"
          className="walkin-secondary"
          onClick={() => {
            setResult(null);
            setError("");
          }}
        >
          <RotateCcw size={18} />
          Register Next Attendee
        </button>

        <div className="walkin-auto-note">
          <ShieldCheck size={20} />
          No additional QR scan required.
        </div>

      </section>
    );
  }

  return (
    <section className="walkin-card">

      <div className="walkin-card-heading">
        <UserPlus size={25} />
        <h2>Attendee Information</h2>
      </div>

      <div className="walkin-auto-note">
        <ShieldCheck size={22} />
        Registration and attendance will be
        confirmed together.
      </div>

      <form onSubmit={handleSubmit}>

        <fieldset disabled={loading}>

          <div className="walkin-grid">

            <label>
              Full Name *
              <input
                name="full_name"
                placeholder="Enter full name"
                minLength={2}
                maxLength={100}
                required
              />
            </label>

            <label>
              Mobile Number *
              <input
                name="mobile"
                type="tel"
                inputMode="numeric"
                placeholder="10 digit mobile number"
                pattern="[6-9][0-9]{9}"
                maxLength={10}
                required
              />
            </label>

            <label>
              Business Name
              <input
                name="business_name"
                placeholder="Business name"
                maxLength={150}
              />
            </label>

            <label>
              Business Type *
              <select
                name="business_type"
                defaultValue=""
                required
              >
                <option value="">
                  Select business type
                </option>

                {businessTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}

              </select>
            </label>

            <label>
              City / Village *
              <input
                name="city"
                placeholder="City or village"
                minLength={2}
                maxLength={100}
                required
              />
            </label>

            <label>
              Taluka *
              <input
                name="taluka"
                placeholder="Taluka"
                minLength={2}
                maxLength={100}
                required
              />
            </label>

            <label>
              District *
              <input
                name="district"
                placeholder="District"
                minLength={2}
                maxLength={100}
                required
              />
            </label>

            <label>
              Equipment Interest
              <input
                name="equipment_interest"
                placeholder="Speakers, amplifiers, etc."
                maxLength={500}
              />
            </label>

          </div>

          <div className="walkin-consent">

            <label>
              <input
                type="checkbox"
                name="privacy_consent"
                required
              />
              <span>
                कार्यक्रमाच्या नोंदणीसाठी आणि व्यवस्थापनासाठी
                माहिती वापरण्यास ग्राहकाची संमती घेतली आहे.
              </span>
            </label>

            <label>
              <input
                type="checkbox"
                name="marketing_consent"
              />
              <span>
                भविष्यातील ऑफर्स आणि उत्पादनांची माहिती
                मिळवण्यासाठी ग्राहकाने स्वतंत्र संमती दिली आहे.
              </span>
            </label>

          </div>

          {error && (
            <div className="walkin-error" role="alert">
              <CircleAlert size={20} />
              {error}
            </div>
          )}

          <button
            type="submit"
            className="walkin-submit"
            disabled={loading}
          >
            {loading ? (
              <LoaderCircle
                size={20}
                className="admin-spinner"
              />
            ) : (
              <ShieldCheck size={22} />
            )}

            {loading
              ? "Confirming Registration & Check-in..."
              : "Register & Check In"}

          </button>

        </fieldset>

      </form>

    </section>
  );
}