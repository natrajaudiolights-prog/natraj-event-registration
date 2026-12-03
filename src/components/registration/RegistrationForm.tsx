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
  LoaderCircle,
  CircleAlert,
  ArrowRight,
  ChevronDown,
} from "lucide-react";

import {
  businessTypes,
  registrationSchema,
} from "@/lib/validation";

const businessLabels: Record<
  (typeof businessTypes)[number],
  string
> = {
  "DJ Owner": "डीजे व्यावसायिक",
  "Sound System Owner": "साउंड सिस्टीम व्यावसायिक",
  "Event Organizer": "इव्हेंट आयोजक",
  "Audio Dealer": "ऑडिओ उपकरण विक्रेता",
  "Sound Engineer": "साउंड इंजिनिअर",
  Other: "इतर",
};

export default function RegistrationForm() {

  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mobile, setMobile] = useState("");

  const [fieldErrors, setFieldErrors] =
    useState<Record<string, string>>({});

  const submittingRef = useRef(false);

  function clearFieldError(name: string) {
    setFieldErrors((previous) => {
      const next = { ...previous };
      delete next[name];
      return next;
    });
  }

  async function handleSubmit(
    e: FormEvent<HTMLFormElement>
  ) {

    e.preventDefault();

    if (submittingRef.current) return;

    setError("");
    setFieldErrors({});

    const form = e.currentTarget;
    const formData = new FormData(form);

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

      equipment_interest: "",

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

      const errors: Record<string, string> = {};

      for (const issue of validation.error.issues) {

        const field = String(issue.path[0]);

        errors[field] =
          field === "business_type"
            ? "कृपया व्यवसायाचा प्रकार निवडा."
            : field === "privacy_consent"
              ? "कृपया गोपनीयता धोरणास संमती द्या."
              : issue.message;
      }

      setFieldErrors(errors);

      const firstField = Object.keys(errors)[0];

      const element = form.elements.namedItem(
        firstField
      );

      if (element instanceof HTMLElement) {

        const details = element.closest("details");

        if (details) details.open = true;

        element.focus();
      }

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

        body: JSON.stringify(validation.data),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {

        setError(
          result.message ||
          "नोंदणी करता आली नाही. पुन्हा प्रयत्न करा."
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
        "इंटरनेट कनेक्शन तपासा किंवा आयोजकांशी संपर्क साधा."
      );

    } finally {

      if (!registrationCompleted) {
        submittingRef.current = false;
        setLoading(false);
      }

    }
  }

  function fieldError(name: string) {

    return fieldErrors[name] ? (
      <p
        id={`${name}-error`}
        className="simple-field-error"
        role="alert"
      >
        {fieldErrors[name]}
      </p>
    ) : null;
  }

  return (

    <form
      className="registration-form simple-registration-form"
      onSubmit={handleSubmit}
      noValidate
    >

      <fieldset disabled={loading}>

        <p className="simple-form-instruction">
          * चिन्ह असलेली माहिती भरणे आवश्यक आहे.
        </p>

        {/* FULL NAME */}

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
              maxLength={100}
              required
              aria-invalid={!!fieldErrors.full_name}
              aria-describedby={
                fieldErrors.full_name
                  ? "full_name-error"
                  : undefined
              }
              onChange={() =>
                clearFieldError("full_name")
              }
            />

          </div>

          {fieldError("full_name")}

        </div>

        {/* MOBILE NUMBER */}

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
              value={mobile}
              maxLength={10}
              required
              aria-invalid={!!fieldErrors.mobile}
              aria-describedby={
                fieldErrors.mobile
                  ? "mobile-error"
                  : undefined
              }
              onChange={(e) => {

                setMobile(
                  e.target.value
                    .replace(/\D/g, "")
                    .slice(0, 10)
                );

                clearFieldError("mobile");
              }}
            />

          </div>

          {fieldError("mobile")}

        </div>

        {/* BUSINESS TYPE */}

        <div className="form-field">

          <label htmlFor="business_type">
            व्यवसायाचा प्रकार *
          </label>

          <select
            id="business_type"
            name="business_type"
            defaultValue=""
            required
            aria-invalid={!!fieldErrors.business_type}
            aria-describedby={
              fieldErrors.business_type
                ? "business_type-error"
                : undefined
            }
            onChange={() =>
              clearFieldError("business_type")
            }
          >

            <option value="" disabled>
              तुमचा व्यवसाय निवडा
            </option>

            {businessTypes.map((type) => (

              <option key={type} value={type}>
                {businessLabels[type]}
              </option>

            ))}

          </select>

          {fieldError("business_type")}

        </div>

        {/* CITY */}

        <div className="form-field">

          <label htmlFor="city">
            गाव / शहर *
          </label>

          <div className="input-wrapper">

            <MapPin size={19} />

            <input
              id="city"
              name="city"
              placeholder="तुमचे गाव किंवा शहर"
              maxLength={100}
              required
              aria-invalid={!!fieldErrors.city}
              aria-describedby={
                fieldErrors.city
                  ? "city-error"
                  : undefined
              }
              onChange={() =>
                clearFieldError("city")
              }
            />

          </div>

          {fieldError("city")}

        </div>

        {/* DISTRICT */}

        <div className="form-field">

          <label htmlFor="district">
            जिल्हा *
          </label>

          <div className="input-wrapper">

            <MapPin size={19} />

            <input
              id="district"
              name="district"
              placeholder="उदा. सातारा"
              maxLength={100}
              required
              aria-invalid={!!fieldErrors.district}
              aria-describedby={
                fieldErrors.district
                  ? "district-error"
                  : undefined
              }
              onChange={() =>
                clearFieldError("district")
              }
            />

          </div>

          {fieldError("district")}

        </div>

        {/* OPTIONAL INFORMATION */}

        <details className="optional-registration">

          <summary>

            <Building2 size={19} />

            <span>
              अतिरिक्त माहिती (ऐच्छिक)
            </span>

            <ChevronDown
              size={19}
              className="optional-chevron"
            />

          </summary>

          <div className="optional-registration-content">

            <div className="form-field">

              <label htmlFor="business_name">
                व्यवसायाचे नाव
              </label>

              <input
                id="business_name"
                name="business_name"
                placeholder="तुमच्या व्यवसायाचे नाव"
                maxLength={150}
                onChange={() =>
                  clearFieldError("business_name")
                }
              />

              {fieldError("business_name")}

            </div>

            <div className="form-field">

              <label htmlFor="taluka">
                तालुका
              </label>

              <input
                id="taluka"
                name="taluka"
                placeholder="तुमचा तालुका"
                maxLength={100}
                onChange={() =>
                  clearFieldError("taluka")
                }
              />

              {fieldError("taluka")}

            </div>

          </div>

        </details>

        {/* CONSENT */}

        <div className="consent-section simple-consent">

          <label className="consent-label">

            <input
              type="checkbox"
              name="privacy_consent"
              required
              aria-invalid={
                !!fieldErrors.privacy_consent
              }
              aria-describedby={
                fieldErrors.privacy_consent
                  ? "privacy_consent-error"
                  : undefined
              }
              onChange={() =>
                clearFieldError("privacy_consent")
              }
            />

            <span>
              नोंदणी, प्रवेश पास आणि कार्यक्रमासंबंधी
              संपर्कासाठी माझी माहिती वापरण्यास
              मी सहमत आहे. *
            </span>

          </label>

          <a
            href="/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="simple-privacy-link"
          >
            गोपनीयता धोरण वाचा
          </a>

          {fieldError("privacy_consent")}

          <label className="consent-label">

            <input
              type="checkbox"
              name="marketing_consent"
            />

            <span>
              भविष्यातील ऑफर्स व कार्यक्रमांची
              माहिती मिळावी. (ऐच्छिक)
            </span>

          </label>

        </div>

        {/* ERROR */}

        {error && (

          <div
            className="registration-error"
            role="alert"
          >

            <CircleAlert size={22} />

            <span>{error}</span>

          </div>

        )}

        {/* SUBMIT */}

        <button
          type="submit"
          disabled={loading}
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

              नोंदणी पूर्ण करा

              <ArrowRight size={21} />

            </>

          )}

        </button>

        <p className="form-bottom-note">
          मोफत प्रवेश · डिजिटल QR पास
        </p>

      </fieldset>

    </form>

  );
}