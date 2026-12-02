"use client";

import { useState, useRef } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";

import {
  UserRound,
  Phone,
  Building2,
  MapPin,
  Ticket,
  ShieldCheck,
  LoaderCircle,
  CircleAlert,
  ArrowUpRight,
} from "lucide-react";

import {
  businessTypes,
  registrationSchema,
} from "@/lib/validation";

import TurnstileVerification from
  "@/components/security/TurnstileVerification";

export default function RegistrationForm() {

  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [securityToken, setSecurityToken] =
    useState("");

  const [securityResetKey, setSecurityResetKey] =
    useState(0);

  const [securityError, setSecurityError] =
    useState("");

  const submittingRef = useRef(false);

  function resetSecurity() {
    setSecurityToken("");
    setSecurityResetKey((previous) => previous + 1);
  }

  async function handleSubmit(
    e: FormEvent<HTMLFormElement>
  ) {

    e.preventDefault();

    if (submittingRef.current) return;

    setError("");

    const formData = new FormData(e.currentTarget);

    const params = new URLSearchParams(
      window.location.search
    );

    const data = {
      full_name: String(
        formData.get("full_name") || ""
      ),

      mobile: String(
        formData.get("mobile") || ""
      ),

      business_name: String(
        formData.get("business_name") || ""
      ),

      business_type: String(
        formData.get("business_type") || ""
      ),

      city: String(
        formData.get("city") || ""
      ),

      taluka: String(
        formData.get("taluka") || ""
      ),

      district: String(
        formData.get("district") || ""
      ),

      equipment_interest: String(
        formData.get("equipment_interest") || ""
      ),

      registration_source: (
        params.get("source") ||
        params.get("utm_source") ||
        "direct"
      ).slice(0, 100),

      privacy_consent:
        formData.get("privacy_consent") === "on",

      marketing_consent:
        formData.get("marketing_consent") === "on",
    };

    const validation =
      registrationSchema.safeParse(data);

    if (!validation.success) {

      setError(
        validation.error.issues[0]?.message ||
        "कृपया योग्य माहिती भरा."
      );

      return;
    }

    if (!securityToken) {

      setError(
        "कृपया Security Verification पूर्ण करा."
      );

      return;
    }

    submittingRef.current = true;

    setLoading(true);

    let registrationCompleted = false;

    try {

      const response = await fetch("/api/register", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          ...validation.data,
          turnstile_token: securityToken,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {

        setError(
          result.message ||
          "नोंदणी करताना समस्या आली. पुन्हा प्रयत्न करा."
        );

        return;
      }

      if (
        typeof result.passUrl !== "string" ||
        !/^\/pass\/[0-9a-f-]{36}$/i.test(
          result.passUrl
        )
      ) {

        setError(
          "नोंदणी झाली आहे, परंतु पास उघडता आला नाही. आयोजकांशी संपर्क साधा."
        );

        return;
      }

      registrationCompleted = true;

      router.replace(result.passUrl);

    } catch {

      setError(
        "Internet Connection तपासा किंवा आयोजकांशी संपर्क साधा."
      );

    } finally {

      if (!registrationCompleted) {
        resetSecurity();
        submittingRef.current = false;
        setLoading(false);
      }

    }
  }

  return (
    <form
      className="registration-form"
      onSubmit={handleSubmit}
    >

      <fieldset disabled={loading}>

        <div className="form-section-heading">
          <UserRound size={22} />
          <h2>वैयक्तिक माहिती</h2>
        </div>

        <div className="form-field">

          <label htmlFor="full_name">
            संपूर्ण नाव *
          </label>

          <div className="input-wrapper">

            <UserRound size={19} />

            <input
              id="full_name"
              name="full_name"
              placeholder="तुमचे संपूर्ण नाव"
              autoComplete="name"
              minLength={2}
              maxLength={100}
              required
            />

          </div>

        </div>

        <div className="form-field">

          <label htmlFor="mobile">
            मोबाइल नंबर *
          </label>

          <div className="input-wrapper">

            <Phone size={19} />

            <span className="country-code">
              +91
            </span>

            <input
              id="mobile"
              name="mobile"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="10 अंकी मोबाइल नंबर"
              pattern="[6-9][0-9]{9}"
              maxLength={10}
              required
            />

          </div>

        </div>

        <div className="form-section-heading">

          <Building2 size={22} />

          <h2>व्यवसायाची माहिती</h2>

        </div>

        <div className="form-field">

          <label htmlFor="business_name">
            व्यवसायाचे नाव
          </label>

          <input
            id="business_name"
            name="business_name"
            placeholder="Business / Company Name"
            maxLength={150}
          />

        </div>

        <div className="form-field">

          <label htmlFor="business_type">
            व्यवसायाचा प्रकार *
          </label>

          <select
            id="business_type"
            name="business_type"
            defaultValue=""
            required
          >

            <option value="" disabled>
              व्यवसाय निवडा
            </option>

            {businessTypes.map((type) => (

              <option key={type} value={type}>
                {type}
              </option>

            ))}

          </select>

        </div>

        <div className="form-section-heading">

          <MapPin size={22} />

          <h2>पत्ता</h2>

        </div>

        <div className="form-field">

          <label htmlFor="city">
            गाव / शहर *
          </label>

          <input
            id="city"
            name="city"
            placeholder="गाव किंवा शहर"
            minLength={2}
            maxLength={100}
            required
          />

        </div>

        <div className="form-grid">

          <div className="form-field">

            <label htmlFor="taluka">
              तालुका *
            </label>

            <input
              id="taluka"
              name="taluka"
              placeholder="तालुका"
              minLength={2}
              maxLength={100}
              required
            />

          </div>

          <div className="form-field">

            <label htmlFor="district">
              जिल्हा *
            </label>

            <input
              id="district"
              name="district"
              placeholder="जिल्हा"
              minLength={2}
              maxLength={100}
              required
            />

          </div>

        </div>

        <div className="form-field">

          <label htmlFor="equipment_interest">
            कोणत्या Audio Equipment मध्ये रुची आहे?
          </label>

          <textarea
            id="equipment_interest"
            name="equipment_interest"
            placeholder="Speakers, Amplifiers, Subwoofers..."
            rows={3}
            maxLength={500}
          />

        </div>

        {/* PRIVACY AND CONSENT */}

        <div className="consent-section">

          <div className="privacy-heading">

            <ShieldCheck size={21} />

            <strong>Privacy & Consent</strong>

          </div>

          <p className="registration-privacy-note">

            नोंदणी करण्यापूर्वी आमचे{" "}

            <a
              href="/privacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              गोपनीयता धोरण (Privacy Policy)
            </a>

            {" "}वाचा.

          </p>

          <label className="consent-label">

            <input
              type="checkbox"
              name="privacy_consent"
              required
            />

            <span>
              मी गोपनीयता धोरण वाचले असून,
              कार्यक्रमाची नोंदणी, प्रवेश पास आणि
              कार्यक्रमासंबंधित संपर्कासाठी आयोजकांना
              माझी माहिती वापरण्यास मी संमती देतो. *
            </span>

          </label>

          <label className="consent-label">

            <input
              type="checkbox"
              name="marketing_consent"
            />

            <span>
              भविष्यातील Products, Offers आणि
              कार्यक्रमांची माहिती मिळण्यास माझी
              संमती आहे. (Optional)
            </span>

          </label>

        </div>

        {/* CLOUDFLARE SECURITY */}

        <TurnstileVerification

          resetKey={securityResetKey}

          onVerify={(token) => {

            setSecurityToken(token);

            setSecurityError("");

          }}

          onExpire={() => {

            setSecurityToken("");

            setSecurityError(
              "Security Verification कालबाह्य झाले आहे."
            );

          }}

          onError={() => {

            setSecurityToken("");

            setSecurityError(
              "Security Verification पूर्ण झाले नाही."
            );

          }}

        />

        {securityError && (

          <div className="registration-error" role="alert">

            <CircleAlert size={20} />

            <span>{securityError}</span>

            <button
              type="button"
              onClick={() => {
                setSecurityError("");
                resetSecurity();
              }}
            >
              Retry
            </button>

          </div>

        )}

        {/* REGISTRATION ERROR */}

        {error && (

          <div className="registration-error" role="alert">

            <CircleAlert size={22} />

            <span>{error}</span>

          </div>

        )}

        {/* SUBMIT BUTTON */}

        <button
          type="submit"
          disabled={loading || !securityToken}
          className="registration-submit"
        >

          {loading ? (

            <>

              <LoaderCircle
                size={23}
                className="loading-spinner"
              />

              नोंदणी सुरू आहे...

            </>

          ) : (

            <>

              <Ticket size={23} />

              CONFIRM FREE REGISTRATION

              <ArrowUpRight size={21} />

            </>

          )}

        </button>

        <p className="form-bottom-note">

          Free Registration · Digital QR Entry Pass

        </p>

      </fieldset>

    </form>
  );
}