"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import {
  Printer,
  FileDown,
  RefreshCw,
  LoaderCircle,
  CircleAlert,
} from "lucide-react";

import type {
  EventAnalytics,
  AnalyticsItem,
} from "@/types/analytics";

function formatName(value: string) {
  return value
    .replace(/[-_]/g, " ")
    .replace(/\b[a-z]/g, (char) =>
      char.toUpperCase()
    );
}

function ReportTable({
  title,
  label,
  items,
  total,
}: {
  title: string;
  label: string;
  items: AnalyticsItem[];
  total: number;
}) {
  return (
    <section className="report-section">

      <h2>{title}</h2>

      <table className="report-table">

        <thead>
          <tr>
            <th>{label}</th>
            <th>Registrations</th>
            <th>Share</th>
          </tr>
        </thead>

        <tbody>

          {items.length === 0 && (
            <tr>
              <td colSpan={3}>No data available</td>
            </tr>
          )}

          {items.map((item, index) => (
            <tr key={`${item.name}-${index}`}>

              <td>{formatName(item.name)}</td>

              <td>{item.total}</td>

              <td>
                {total > 0
                  ? ((item.total / total) * 100).toFixed(1)
                  : "0.0"}
                %
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </section>
  );
}

export default function EventReport() {

  const [data, setData] =
    useState<EventAnalytics | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [generatedAt, setGeneratedAt] = useState("");
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {

    const controller = new AbortController();

    async function loadReport() {

      setLoading(true);
      setError("");

      try {

        const response = await fetch(
          "/api/admin/analytics",
          {
            cache: "no-store",
            signal: controller.signal,
          }
        );

        if (response.status === 401) {
          window.location.replace("/admin/login");
          return;
        }

        if (response.status === 403) {
          window.location.replace("/admin/unauthorized");
          return;
        }

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error("Unable to generate report.");
        }

        if (controller.signal.aborted) return;

        setData(result);

        setGeneratedAt(
          new Date().toLocaleString("en-IN", {
            timeZone: "Asia/Kolkata",
            dateStyle: "medium",
            timeStyle: "short",
          })
        );

      } catch (err) {

        if (controller.signal.aborted) return;

        setError(
          err instanceof Error
            ? err.message
            : "Unable to load report."
        );

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }
    }

    void loadReport();

    return () => controller.abort();

  }, [refresh]);

  if (loading) {
    return (
      <div className="analytics-loading">
        <LoaderCircle
          size={32}
          className="admin-spinner"
        />
        <p>Generating event report...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="analytics-error">
        <CircleAlert size={24} />

        <p>{error || "Report unavailable."}</p>

        <button
          onClick={() => setRefresh((n) => n + 1)}
        >
          Try Again
        </button>
      </div>
    );
  }

  const total = data.total_registrations;

  const attendanceRate =
    total > 0
      ? ((data.total_attendance / total) * 100)
          .toFixed(1)
      : "0.0";

  const consentRate =
    total > 0
      ? ((data.marketing_opt_ins / total) * 100)
          .toFixed(1)
      : "0.0";

  return (
    <div className="event-report-wrapper">

      <div className="report-toolbar">

        <button
          className="dashboard-refresh"
          onClick={() => setRefresh((n) => n + 1)}
        >
          <RefreshCw size={18} />
          Refresh Report
        </button>

        <button
          className="report-print-button"
          onClick={() => window.print()}
        >
          <Printer size={18} />
          Print / Save PDF
        </button>

      </div>

      <article className="event-report">

        <header className="report-header">

          <div className="report-brand-logos">

            <Image
              src="/logos/natraj-logo.webp"
              alt="Natraj Audio & Lights"
              width={150}
              height={70}
              unoptimized
            />

            <Image
              src="/logos/sparkle-logo.png"
              alt="Sparkle Creative"
              width={140}
              height={65}
              unoptimized
            />

          </div>

          <span className="report-eyebrow">
            EVENT PERFORMANCE REPORT
          </span>

          <h1>
            Audiotrack Professional
            Live Outdoor Demo
          </h1>

          <p>Natraj Audio & Lights</p>

          <div className="report-event-details">

            <div>
              <small>EVENT DATE</small>
              <strong>13 December 2026</strong>
            </div>

            <div>
              <small>VENUE</small>
              <strong>Sai Samrat Lawns, Satara</strong>
            </div>

            <div>
              <small>REPORT GENERATED</small>
              <strong>{generatedAt} IST</strong>
            </div>

          </div>

        </header>

        <section className="report-section">

          <h2>01. Executive Summary</h2>

          <div className="report-kpi-grid">

            {[
              {
                label: "Confirmed Registrations",
                value: total,
              },
              {
                label: "Actual Attendance",
                value: data.total_attendance,
              },
              {
                label: "Pending Attendance",
                value: data.pending_attendance,
              },
              {
                label: "Attendance Rate",
                value: `${attendanceRate}%`,
              },
              {
                label: "Marketing Opt-ins",
                value: data.marketing_opt_ins,
              },
              {
                label: "Marketing Consent Rate",
                value: `${consentRate}%`,
              },
            ].map((item) => (
              <div
                className="report-kpi"
                key={item.label}
              >
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}

          </div>

        </section>

        <ReportTable
          title="02. Business Category Analysis"
          label="Business Category"
          items={data.business_categories}
          total={total}
        />

        <ReportTable
          title="03. Campaign Source Analysis"
          label="Registration Source"
          items={data.registration_sources}
          total={total}
        />

        <ReportTable
          title="04. District-wise Analysis"
          label="District"
          items={data.districts}
          total={total}
        />

        <section className="report-section">

          <h2>05. Taluka-wise Market Analysis</h2>

          <table className="report-table">

            <thead>
              <tr>
                <th>District</th>
                <th>Taluka</th>
                <th>Registrations</th>
              </tr>
            </thead>

            <tbody>

              {data.talukas.length === 0 && (
                <tr>
                  <td colSpan={3}>No data available</td>
                </tr>
              )}

              {data.talukas.map((item, index) => (
                <tr key={index}>
                  <td>{formatName(item.district)}</td>
                  <td>{formatName(item.name)}</td>
                  <td>{item.total}</td>
                </tr>
              ))}

            </tbody>

          </table>

        </section>

        <section className="report-section">

          <h2>06. Daily Registration Activity</h2>

          <table className="report-table">

            <thead>
              <tr>
                <th>Date</th>
                <th>Registrations</th>
              </tr>
            </thead>

            <tbody>

              {data.daily_registrations.length === 0 && (
                <tr>
                  <td colSpan={2}>No data available</td>
                </tr>
              )}

              {data.daily_registrations.map((item) => (
                <tr key={item.date}>
                  <td>{item.date}</td>
                  <td>{item.total}</td>
                </tr>
              ))}

            </tbody>

          </table>

        </section>

        <section className="report-section">

          <h2>07. Marketing Opportunities</h2>

          <p>
            {data.marketing_opt_ins} confirmed attendees
            have provided consent to receive future
            promotional communication.
          </p>

          <p>
            Business categories and geographical insights
            can support future product campaigns,
            dealer outreach and customer engagement.
          </p>

        </section>

        <section className="report-disclaimer">

          <h3>Report Methodology</h3>

          <p>
            This report includes confirmed registrations
            recorded in the event database. Attendance
            is based on recorded QR check-ins.
            Registration sources represent recorded
            attribution values and do not independently
            verify advertising performance or ROI.
          </p>

        </section>

        <footer className="report-footer">

          <Image
            src="/logos/sparkle-logo.png"
            alt="Sparkle Creative"
            width={125}
            height={55}
            unoptimized
          />

          <strong>Prepared by Sparkle Creative</strong>

          <span>The Spark Behind Your Brand.</span>

          <small>
            Confidential — For Client Business Use
          </small>

        </footer>

      </article>

      <div className="report-download-note">

        <FileDown size={20} />

        Select Save as PDF in the browser print window
        to download this report.

      </div>

    </div>
  );
}