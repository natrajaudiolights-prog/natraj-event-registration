import type { Metadata } from "next";

import { Suspense } from "react";
import { connection } from "next/server";

import { requireStaff } from "@/lib/auth/require-staff";

import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import CampaignManager from "@/components/admin/CampaignManager";

import "../admin.css";

export const metadata: Metadata = {
  title: "Marketing Campaigns | Natraj Audio & Lights",
  robots: {
    index: false,
    follow: false,
  },
};

async function CampaignsContent() {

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
                DIGITAL MARKETING
              </span>

              <h1>Marketing Campaigns</h1>

              <p>
                Manage campaign links, promotional
                QR codes and registration sources.
              </p>

            </div>

          </div>

          <CampaignManager />

        </main>

        <footer className="dashboard-footer">
          Designed & Developed by Sparkle Creative
        </footer>

      </div>

    </div>
  );
}

export default function CampaignsPage() {

  return (
    <Suspense
      fallback={
        <main className="dashboard-loading">
          Loading marketing campaigns...
        </main>
      }
    >
      <CampaignsContent />
    </Suspense>
  );
}