import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";

import { requireStaff } from "@/lib/auth/require-staff";

import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import EventSettingsForm from "@/components/admin/EventSettingsForm";

import "../admin.css";

export const metadata: Metadata = {
  title: "Event Settings | Natraj Admin",
  robots: {
    index: false,
    follow: false,
  },
};

async function SettingsContent() {
  await connection();

  const staff = await requireStaff(["admin"]);

  return (
    <div className="dashboard-shell">

      <AdminSidebar />

      <main className="dashboard-main">

        <AdminHeader email={staff.email} />

        <div className="dashboard-content">

          <div className="dashboard-welcome">

            <div>
              <span className="dashboard-eyebrow">
                EVENT CONTROL CENTER
              </span>

              <h1>Event Settings</h1>

              <p>
                Manage registrations, gate entry
                and event capacity.
              </p>
            </div>

          </div>

          <EventSettingsForm />

          <footer className="dashboard-footer">
            Natraj Audio & Lights · Powered by Sparkle Creative
          </footer>

        </div>

      </main>

    </div>
  );
}

export default function SettingsPage() {
  return (
    <Suspense
      fallback={
        <div className="dashboard-loading">
          Loading event settings...
        </div>
      }
    >
      <SettingsContent />
    </Suspense>
  );
}