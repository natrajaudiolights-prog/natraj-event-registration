import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";

import AdminLoginForm from "@/components/admin/AdminLoginForm";

import "../admin.css";

export const metadata: Metadata = {
  title: "Admin Login | Natraj Audio & Lights",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLoginPage() {
  return (
    <main className="admin-login-page">

      <div className="admin-login-grid" />

      <div className="admin-login-container">

        <Link href="/" className="admin-back-link">
          <ArrowLeft size={17} />
          Back to Event Website
        </Link>

        <div className="admin-login-brand">

          <Image
            src="/logos/natraj-logo.webp"
            alt="Natraj Audio & Lights"
            width={220}
            height={100}
            priority
          />

          <p>EVENT MANAGEMENT SYSTEM</p>

        </div>

        <section className="admin-login-card">

          <div className="admin-login-heading">

            <div className="admin-shield-icon">
              <ShieldCheck size={32} />
            </div>

            <h1>Admin Login</h1>

            <p>Secure Event Management Portal</p>

          </div>

          <AdminLoginForm />

        </section>

        <footer className="admin-login-footer">

          <small>DESIGNED & DEVELOPED BY</small>

          <Image
            src="/logos/sparkle-logo.png"
            alt="Sparkle Creative"
            width={135}
            height={50}
          />

          <p>The Spark Behind Your Brand.</p>

        </footer>

      </div>

    </main>
  );
}