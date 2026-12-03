"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, Ticket } from "lucide-react";
import type { MouseEvent } from "react";

export default function Header() {

  const pathname = usePathname();
  const router = useRouter();

  const isRegistrationPage = pathname === "/register";

  function handleRegister(
    event: MouseEvent<HTMLAnchorElement>
  ) {

    if (
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) return;

    if (isRegistrationPage) {

      event.preventDefault();

      document
        .getElementById("registration-form")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

      return;
    }

    const params = new URLSearchParams(
      window.location.search
    );

    const source =
      params.get("source") ||
      params.get("utm_source");

    if (source) {

      event.preventDefault();

      router.push(
        `/register?source=${encodeURIComponent(source)}`
      );

    }
  }

  return (

    <header className="event-header">

      <div className="site-container header-inner">

        <Link
          href="/"
          className="header-brands"
          aria-label="Event home"
        >

          <Image
            src="/logos/natraj-logo.webp"
            alt="Natraj Audio & Lights"
            width={200}
            height={90}
            className="natraj-logo"
          />

          <span className="brand-divider" />

          <Image
            src="/logos/audiotrack-logo.webp"
            alt="Audiotrack Professional"
            width={220}
            height={90}
            className="audiotrack-logo"
          />

        </Link>

        <Link
          href={
            isRegistrationPage
              ? "#registration-form"
              : "/register"
          }
          onClick={handleRegister}
          className="header-register"
        >

          <Ticket size={18} />

          <span>नोंदणी करा</span>

          <ArrowUpRight
            size={17}
            className="header-register-arrow"
          />

        </Link>

      </div>

    </header>

  );
}