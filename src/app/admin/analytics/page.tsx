import type { Metadata } from "next";

import { Suspense } from "react";
import { connection } from "next/server";

import { requireStaff } from "@/lib/auth/require-staff";

import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import AnalyticsDashboard from "@/components/admin/AnalyticsDashboard";

import "../admin.css";

export const metadata: Metadata = {
  title: "Event Analytics | Natraj Audio & Lights",
  robots: {
    index: false,
    follow: false,
  },
};

async function AnalyticsContent() {
  await connection();

  const staff = await requireStaff(["admin"]);

  return (
    <div className="dashboard-shell">

      <AdminSidebar />

      <div className="dashboard-main">

        <AdminHeader email={staff.email} />

        <main className="dashboard-content">

          <div className="dashboard-welcome">

            <div>

              <span className="dashboard-eyebrow">
                MARKETING INTELLIGENCE
              </span>

              <h1>Event Analytics</h1>

              <p>
                Understand your audience, campaign
                performance and event attendance.
              </p>

            </div>

          </div>

          <AnalyticsDashboard />

        </main>

        <footer className="dashboard-footer">
          Designed & Developed by Sparkle Creative
        </footer>

      </div>

    </div>
  );
}

export default function AnalyticsPage() {
  return (
    <Suspense
      fallback={
        <main className="dashboard-loading">
          Loading analytics dashboard...
        </main>
      }
    >
      <AnalyticsContent />
    </Suspense>
  );
}