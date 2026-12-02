import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";

import { requireStaff } from "@/lib/auth/require-staff";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import RegistrationManager from "@/components/admin/RegistrationManager";

import "../admin.css";

export const metadata: Metadata = {
  title: "Registrations | Natraj Audio & Lights",
  robots: {
    index: false,
    follow: false,
  },
};

async function RegistrationsContent() {
  await connection();

  const staff = await requireStaff(["admin"]);

  return (
    <div className="dashboard-shell">

      <AdminSidebar />

      <div className="dashboard-main">

        <AdminHeader email={staff.email} />

        <main className="dashboard-content">

          <section className="dashboard-welcome">
            <div>
              <span className="dashboard-eyebrow">
                ATTENDEE MANAGEMENT
              </span>

              <h1>Event Registrations</h1>

              <p>
                Search, filter and manage event attendees.
              </p>
            </div>
          </section>

          <RegistrationManager />

          <footer className="dashboard-footer">
            Designed & Developed by Sparkle Creative.
          </footer>

        </main>

      </div>

    </div>
  );
}

export default function RegistrationsPage() {
  return (
    <Suspense
      fallback={
        <main className="dashboard-loading">
          Loading registrations...
        </main>
      }
    >
      <RegistrationsContent />
    </Suspense>
  );
}