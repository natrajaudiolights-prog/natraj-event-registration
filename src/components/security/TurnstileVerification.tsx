"use client";

import { Turnstile } from "@marsidev/react-turnstile";
import { ShieldCheck } from "lucide-react";

type TurnstileVerificationProps = {
  onVerify: (token: string) => void;
  onExpire: () => void;
  onError: () => void;
  resetKey: number;
};

export default function TurnstileVerification({
  onVerify,
  onExpire,
  onError,
  resetKey,
}: TurnstileVerificationProps) {

  const siteKey =
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  if (!siteKey) {
    return (
      <p className="security-error">
        Security verification is unavailable.
      </p>
    );
  }

  return (
    <div className="security-verification">

      <div className="security-heading">
        <ShieldCheck size={21} />
        <strong>Security Verification</strong>
      </div>

      <p>
        सुरक्षित नोंदणीसाठी Security Verification
        पूर्ण करा.
      </p>

      <Turnstile
        key={resetKey}
        siteKey={siteKey}
        onSuccess={onVerify}
        onExpire={onExpire}
        onError={onError}
        options={{
          theme: "dark",
          size: "flexible",
          action: "registration",
        }}
      />

    </div>
  );
}