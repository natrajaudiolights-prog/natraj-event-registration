"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { normalizeCampaignSource } from "@/lib/campaigns";

type RegisterButtonProps = {
  className?: string;
  label?: string;
};

function RegisterButtonContent({
  className = "",
  label = "मोफत नोंदणी करा",
}: RegisterButtonProps) {

  const searchParams = useSearchParams();

  const source = normalizeCampaignSource(
    searchParams.get("source") ||
    searchParams.get("utm_source")
  );

  const href =
    `/register?source=${encodeURIComponent(source)}`;

  return (
    <Link
      href={href}
      className={`event-register-button ${className}`}
    >
      {label}
      <ArrowRight size={20} />
    </Link>
  );
}

export default function RegisterButton({
  className = "",
  label = "मोफत नोंदणी करा",
}: RegisterButtonProps) {

  return (
    <Suspense
      fallback={
        <Link
          href="/register"
          className={`event-register-button ${className}`}
        >
          {label}
          <ArrowRight size={20} />
        </Link>
      }
    >
      <RegisterButtonContent
        className={className}
        label={label}
      />
    </Suspense>
  );
}