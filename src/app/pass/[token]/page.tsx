import type { Metadata } from "next";

import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import QRCode from "qrcode";

import {
  CircleCheck,
  CircleAlert,
  MapPin,
  Ticket,
  Phone,
  ArrowLeft,
} from "lucide-react";

import { getPass } from "@/lib/get-pass";
import PassActions from "@/components/pass/PassActions";

export const metadata: Metadata = {
  title: "Digital Entry Pass | Audiotrack Live Demo 2026",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
  referrer: "no-referrer",
};

type PageProps = {
  params: Promise<{
    token: string;
  }>;
};

async function PassContent({ params }: PageProps) {
  const { token } = await params;

  const pass = await getPass(token);

  if (!pass || pass.status !== "confirmed") {
    return (
      <main className="pass-invalid-page">
        <CircleAlert size={55} />

        <h1>Invalid Entry Pass</h1>

        <p>
          हा प्रवेश पास उपलब्ध नाही किंवा रद्द करण्यात
          आला आहे.
        </p>

        <a href="tel:+919890730060">
          आयोजकांशी संपर्क: 9890730060
        </a>

        <Link href="/">मुख्य पृष्ठावर जा</Link>
      </main>
    );
  }

  const qrCode = await QRCode.toDataURL(
    `NAL:${pass.qr_token}`,
    {
      width: 600,
      margin: 3,
      errorCorrectionLevel: "M",
      color: {
        dark: "#000000",
        light: "#ffffff",
      },
    }
  );

  return (
    <main className="digital-pass-page">
      <div className="digital-pass-container">

        <Link href="/" className="pass-back-link">
          <ArrowLeft size={18} />
          मुख्य पृष्ठावर जा
        </Link>

        <div className="pass-success">
          <div className="pass-success-icon">
            <CircleCheck size={40} />
          </div>

          <h1>REGISTRATION CONFIRMED</h1>

          <p>आपली नोंदणी यशस्वी झाली आहे!</p>
        </div>

        <PassActions variant="notice" />

        <article
  id="digital-entry-pass"
  className="digital-entry-pass"
>

          <div className="pass-top-line" />

          <div className="pass-brand-header">
            <Image
              src="/logos/natraj-logo.webp"
              alt="Natraj Audio & Lights"
              width={160}
              height={75}
              className="pass-natraj-logo"
            />

            <span />

            <Image
              src="/logos/audiotrack-logo.webp"
              alt="Audiotrack Professional"
              width={170}
              height={75}
              className="pass-audiotrack-logo"
            />
          </div>

          <div className="pass-event-heading">

            <small>OFFICIAL DIGITAL ENTRY PASS</small>

            <p>AUDIOTRACK PROFESSIONAL</p>

            <h2>
              LIVE OUTDOOR
              <span>DEMO 2026</span>
            </h2>

            <div className="pass-live-text">
              LIVE SOUND · LIVE SINGING
            </div>

          </div>

          <div className="pass-attendee-section">

            <div className="pass-attendee-name">
              <small>ATTENDEE NAME</small>
              <h3>{pass.full_name}</h3>
              <p>{pass.business_type}</p>
            </div>

            <div className="pass-information-grid">

              <div>
                <small>REGISTRATION ID</small>
                <strong>
                  {pass.registration_number}
                </strong>
              </div>

              <div>
                <small>ENTRY TYPE</small>
                <strong>FREE ENTRY</strong>
              </div>

              <div>
                <small>EVENT DATE</small>
                <strong>13 DEC 2026</strong>
              </div>

              <div>
                <small>EVENT TIME</small>
                <strong>10 AM – 6 PM</strong>
              </div>

            </div>

          </div>

          <div className="pass-ticket-divider">
            <span />
            <div />
            <span />
          </div>

          <div className="pass-qr-section">

            <div className="pass-qr-image">
              <Image
                src={qrCode}
                alt="Personal event entry QR code"
                width={220}
                height={220}
                unoptimized
              />
            </div>

            <h3>SCAN AT ENTRY GATE</h3>

            <p>प्रवेशासाठी हा QR Code दाखवा.</p>

            <div className="pass-status-label">
              <Ticket size={16} />

              {pass.checked_in
                ? "ALREADY CHECKED IN"
                : "VALID ENTRY PASS"}
            </div>

          </div>

          <div className="pass-venue-section">

            <div>
              <MapPin size={18} />

              <span>
                साई सम्राट लॉन्स,
                रहिमतपूर रोड, कोडोली, सातारा
              </span>
            </div>

            <div>
              <Phone size={18} />
              9890730060
            </div>

          </div>

          <div className="pass-brand-footer">

            <small>DESIGNED & DEVELOPED BY</small>

            <Image
              src="/logos/sparkle-logo.png"
              alt="Sparkle Creative"
              width={140}
              height={55}
              className="pass-sparkle-logo"
            />

            <p>The Spark Behind Your Brand.</p>

          </div>

        </article>

        <PassActions />

      </div>
    </main>
  );
}

export default function PassPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <main className="pass-invalid-page">
          <div className="pass-loader" />
          आपला प्रवेश पास तयार होत आहे...
        </main>
      }
    >
      <PassContent params={params} />
    </Suspense>
  );
}