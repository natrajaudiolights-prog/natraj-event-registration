import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import {
  CalendarDays,
  MapPin,
  RefreshCw,
  Users,
  CircleCheck,
  Clock,
} from "lucide-react";

import { requireStaff } from "@/lib/auth/require-staff";
import { getDashboardData } from "@/lib/admin/get-dashboard";

import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import DashboardStats from "@/components/admin/DashboardStats";

import "../admin.css";

export const metadata: Metadata = {
  title: "Admin Dashboard | Natraj Audio & Lights",
  robots: {
    index: false,
    follow: false,
  },
};

async function DashboardContent() {
  await connection();

  const staff = await requireStaff(["admin"]);
  const data = await getDashboardData();
  return (
    <div className="dashboard-shell">

      <AdminSidebar />

      <div className="dashboard-main">

        <AdminHeader email={staff.email} />

        <main className="dashboard-content">

          <section className="dashboard-welcome">

            <div>
              <span className="dashboard-eyebrow">
                EVENT OVERVIEW
              </span>

              <h1>Welcome, Administrator</h1>

              <p>
                Manage your event registrations and attendance.
              </p>
            </div>

            <a
              href="/admin/dashboard"
              className="dashboard-refresh"
            >
              <RefreshCw size={18} />
              Refresh Data
            </a>

          </section>

          <section className="dashboard-event-banner">

            <div>

              <small>UPCOMING EVENT</small>

              <h2>
                Audiotrack Professional
                <br />
                Live Outdoor Demo 2026
              </h2>

              <div className="dashboard-event-details">

                <span>
                  <CalendarDays size={18} />
                  13 December 2026
                </span>

                <span>
                  <MapPin size={18} />
                  Sai Samrat Lawns, Satara
                </span>

              </div>

            </div>

            <div
              className={`dashboard-event-status ${
                data.event.registration_open
                  ? "open"
                  : "closed"
              }`}
            >
              <span />

              {data.event.registration_open
                ? "REGISTRATION ENABLED"
                : "REGISTRATION CLOSED"}

            </div>

          </section>

          <DashboardStats data={data} />

          <div className="dashboard-overview-grid">

            <section className="dashboard-panel">

              <div className="dashboard-panel-heading">
                <h2>Attendance Overview</h2>
                <p>Event check-in performance</p>
              </div>

              <div className="dashboard-attendance">

                <div
                  className="dashboard-attendance-ring"
                  style={{
                    background: `conic-gradient(
                      #00C8FF ${data.attendanceRate}%,
                      #203044 0
                    )`,
                  }}
                >
                  <div>
                    <strong>
                      {data.attendanceRate}%
                    </strong>
                    <small>Attendance</small>
                  </div>
                </div>

                <div className="dashboard-attendance-info">

                  <div>
                    <CircleCheck color="#4ADE80" size={21} />
                    <span>Checked In</span>
                    <strong>{data.checkedInCount}</strong>
                  </div>

                  <div>
                    <Clock color="#FFC66D" size={21} />
                    <span>Pending</span>
                    <strong>{data.pendingCheckIn}</strong>
                  </div>

                  <div>
                    <Users color="#00C8FF" size={21} />
                    <span>Confirmed</span>
                    <strong>
                      {data.confirmedRegistrations}
                    </strong>
                  </div>

                </div>

              </div>

            </section>

            <section className="dashboard-panel">

              <div className="dashboard-panel-heading">
                <h2>Event Information</h2>
                <p>Official event details</p>
              </div>

              <div className="dashboard-event-info">

                <div>
                  <small>ORGANIZER</small>
                  <strong>Natraj Audio & Lights</strong>
                </div>

                <div>
                  <small>EVENT DATE</small>
                  <strong>Sunday, 13 December 2026</strong>
                </div>

                <div>
                  <small>EVENT TIME</small>
                  <strong>10:00 AM – 6:00 PM</strong>
                </div>

                <div>
                  <small>VENUE</small>
                  <strong>Sai Samrat Lawns, Satara</strong>
                </div>

              </div>

            </section>

          </div>

          <section className="dashboard-panel">

            <div className="dashboard-panel-heading">

              <h2>Recent Registrations</h2>

              <p>Latest 8 event registrations</p>

            </div>

            <div className="dashboard-table-wrapper">

              <table className="dashboard-table">

                <thead>
                  <tr>
                    <th>Registration ID</th>
                    <th>Attendee Name</th>
                    <th>Business Type</th>
                    <th>Location</th>
                    <th>Source</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>

                  {data.recentRegistrations.map((item) => (
                    <tr key={item.id}>

                      <td className="dashboard-id">
                        {item.registration_number}
                      </td>

                      <td>{item.full_name}</td>

                      <td>{item.business_type}</td>

                      <td>
                        {item.city}, {item.district}
                      </td>

                      <td>{item.registration_source}</td>

                      <td>
                        <span
                          className={`dashboard-table-status ${
                            item.status === "cancelled"
                              ? "cancelled"
                              : item.checked_in
                              ? "checked-in"
                              : "confirmed"
                          }`}
                        >
                          {item.status === "cancelled"
                            ? "Cancelled"
                            : item.checked_in
                            ? "Checked In"
                            : "Confirmed"}
                        </span>
                      </td>

                    </tr>
                  ))}

                  {data.recentRegistrations.length === 0 && (
                    <tr>
                      <td colSpan={6} className="dashboard-empty">
                        No registrations yet.
                      </td>
                    </tr>
                  )}

                </tbody>

              </table>

            </div>

          </section>

          <footer className="dashboard-footer">
            © 2026 Natraj Audio & Lights.
            Designed & Developed by Sparkle Creative.
          </footer>

        </main>

      </div>

    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <main className="dashboard-loading">
          <div className="pass-loader" />
          Loading event dashboard...
        </main>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}