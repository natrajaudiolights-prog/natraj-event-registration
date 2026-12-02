import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import Image from "next/image";
import Link from "next/link";

import { requireStaff } from "@/lib/auth/require-staff";
import QRScanner from "@/components/admin/QRScanner";
import LogoutButton from "@/components/admin/LogoutButton";

import "../admin.css";

export const metadata: Metadata = {
  title: "QR Scanner | Natraj Audio & Lights",
  robots: {
    index: false,
    follow: false,
  },
};

async function ScannerContent() {
  await connection();

  const staff = await requireStaff(["admin", "scanner"]);

  return (
    <main className="scanner-page">

      <header className="scanner-header">

        <Image
          src="/logos/natraj-logo.webp"
          alt="Natraj Audio & Lights"
          width={180}
          height={70}
          className="scanner-brand-logo"
        />

        <div className="scanner-header-actions">

          {staff.role === "admin" && (
            <Link href="/admin/dashboard">
              Dashboard
            </Link>
          )}

          <Link href="/admin/walk-in">
  Walk-in Entry
</Link>

<LogoutButton />

        </div>

      </header>

      <section className="scanner-container">

        <div className="scanner-heading">

          <span>GATE ENTRY MANAGEMENT</span>

          <h1>QR Pass Scanner</h1>

          <p>
            Audiotrack Professional Live Outdoor Demo
          </p>

          <div className="scanner-staff-badge">
            {staff.role.toUpperCase()} ACCESS
          </div>

        </div>

        <QRScanner />

        <footer className="scanner-footer">

          <Image
            src="/logos/sparkle-logo.png"
            alt="Sparkle Creative"
            width={110}
            height={45}
          />

          <p>The Spark Behind Your Brand.</p>

        </footer>

      </section>

    </main>
  );
}

export default function ScannerPage() {
  return (
    <Suspense fallback={
      <main className="dashboard-loading">
        Loading scanner...
      </main>
    }>
      <ScannerContent />
    </Suspense>
  );
}