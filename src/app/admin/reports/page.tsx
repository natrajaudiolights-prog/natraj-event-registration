import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";

import { requireStaff } from "@/lib/auth/require-staff";

import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import EventReport from "@/components/admin/EventReport";

import "../admin.css";

export const metadata: Metadata = {
  title: "Event Reports | Natraj Audio & Lights",
  robots: {
    index: false,
    follow: false,
  },
};

async function ReportsContent() {

  await connection();

  const staff = await requireStaff(["admin"]);

  return (
    <div className="dashboard-shell report-page-shell">

      <AdminSidebar />

      <div className="dashboard-main">

        <AdminHeader email={staff.email} />

        <main className="dashboard-content">

          <div className="dashboard-welcome">

            <div>

              <span className="dashboard-eyebrow">
                BUSINESS PERFORMANCE
              </span>

              <h1>Event Reports</h1>

              <p>
                Generate professional client-ready
                event performance reports.
              </p>

            </div>

          </div>

          <EventReport />

        </main>

        <footer className="dashboard-footer">
          Designed & Developed by Sparkle Creative
        </footer>

      </div>

    </div>
  );
}

export default function ReportsPage() {

  return (
    <Suspense
      fallback={
        <main className="dashboard-loading">
          Loading event reports...
        </main>
      }
    >
      <ReportsContent />
    </Suspense>
  );
}