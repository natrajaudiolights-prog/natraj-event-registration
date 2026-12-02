"use client";

import { useCallback, useEffect, useState } from "react";

import {
  Users,
  UserCheck,
  Target,
  TrendingUp,
  RefreshCw,
  MapPin,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  CalendarDays,
  Clock,
  LoaderCircle,
  CircleAlert,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";

import type { EventAnalytics } from "@/types/analytics";

const COLORS = [
  "#00C8FF",
  "#FFC66D",
  "#818CF8",
  "#34D399",
  "#F472B6",
  "#94A3B8",
];

const tooltipStyle = {
  backgroundColor: "#101e30",
  border: "1px solid #263548",
  borderRadius: "10px",
  color: "#ffffff",
};

function formatName(value: string) {
  return value
    .replace(/[-_]/g, " ")
    .replace(/\b[a-z]/g, (char) => char.toUpperCase());
}

function formatHour(hour: number) {
  const suffix = hour >= 12 ? "PM" : "AM";
  return `${hour % 12 || 12} ${suffix}`;
}

export default function AnalyticsDashboard() {
  const [data, setData] = useState<EventAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatedAt, setUpdatedAt] = useState("");

  const loadAnalytics = useCallback(
    async (signal?: AbortSignal) => {

      try {
        const response = await fetch(
          "/api/admin/analytics",
          {
            cache: "no-store",
            signal,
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
          throw new Error(
            result.message || "Unable to load analytics."
          );
        }

        if (signal?.aborted) return;

        setData(result);

        setUpdatedAt(
          new Date().toLocaleTimeString("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
          })
        );

      } catch (err) {
        if (signal?.aborted) return;

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );

      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    []
  );

  function refreshAnalytics() {
    setLoading(true);
    setError("");
    void loadAnalytics();
  }

  useEffect(() => {
  const controller = new AbortController();

  const timer = window.setTimeout(() => {
    if (!controller.signal.aborted) {
      void loadAnalytics(controller.signal);
    }
  }, 0);

  return () => {
    window.clearTimeout(timer);
    controller.abort();
  };
}, [loadAnalytics]);

  if (loading && !data) {
    return (
      <div className="analytics-loading">
        <LoaderCircle
          size={32}
          className="admin-spinner"
        />
        <p>Loading event analytics...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="analytics-error">
        <CircleAlert size={25} />

        <p>{error || "Analytics unavailable."}</p>

        <button onClick={refreshAnalytics}>
          Try Again
        </button>
      </div>
    );
  }

  const attendanceRate =
    data.total_registrations > 0
      ? Math.round(
          (data.total_attendance /
            data.total_registrations) *
            100
        )
      : 0;

  const stats = [
    {
      title: "Confirmed Registrations",
      value: data.total_registrations,
      icon: Users,
      color: "#00C8FF",
      description: "Confirmed event attendees",
    },
    {
      title: "Actual Attendance",
      value: data.total_attendance,
      icon: UserCheck,
      color: "#34D399",
      description: "Successfully checked in",
    },
    {
      title: "Attendance Rate",
      value: `${attendanceRate}%`,
      icon: TrendingUp,
      color: "#FFC66D",
      description: "Registration to attendance",
    },
    {
      title: "Marketing Opt-ins",
      value: data.marketing_opt_ins,
      icon: Target,
      color: "#818CF8",
      description: "Customers with marketing consent",
    },
  ];

  const businessData = data.business_categories.map(
    (item) => ({
      ...item,
      name: formatName(item.name),
    })
  );

  const districtData = data.districts
    .slice(0, 10)
    .map((item) => ({
      ...item,
      name: formatName(item.name),
    }));

  const sourceData = data.registration_sources.map(
    (item) => ({
      ...item,
      name: formatName(item.name),
    })
  );

  const dailyData = data.daily_registrations.map(
    (item) => ({
      ...item,
      label: new Date(
        `${item.date}T00:00:00+05:30`
      ).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        timeZone: "Asia/Kolkata",
      }),
    })
  );

  const hourlyData = Array.from(
    { length: 24 },
    (_, hour) => ({
      hour: formatHour(hour),
      total:
        data.attendance_by_hour.find(
          (item) => item.hour === hour
        )?.total || 0,
    })
  );

  const maxBusiness = Math.max(
    1,
    ...businessData.map((item) => item.total)
  );

  return (
    <div className="analytics-dashboard">

      <div className="analytics-toolbar">

        <div className="analytics-live-status">
          <span />
          {error ? "Refresh failed" : "Database Connected"}

          {updatedAt && (
            <small>Updated: {updatedAt} IST</small>
          )}
        </div>

        <button
          className="dashboard-refresh"
          disabled={loading}
          onClick={refreshAnalytics}
        >
          <RefreshCw
            size={17}
            className={loading ? "admin-spinner" : ""}
          />
          Refresh Analytics
        </button>

      </div>

      {error && (
        <div className="analytics-error" role="alert">
          <CircleAlert size={20} />
          {error} Showing previously loaded data.
        </div>
      )}

      {/* KPI CARDS */}

      <div className="analytics-stats-grid">

        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <article
              className="analytics-stat-card"
              key={item.title}
            >

              <div
                className="analytics-stat-icon"
                style={{
                  color: item.color,
                  backgroundColor: `${item.color}15`,
                }}
              >
                <Icon size={24} />
              </div>

              <span>{item.title}</span>

              <strong style={{ color: item.color }}>
                {item.value}
              </strong>

              <small>{item.description}</small>

            </article>
          );
        })}

      </div>

      {/* ATTENDANCE OVERVIEW */}

      <section className="analytics-attendance-card">

        <div>
          <span>EVENT PERFORMANCE</span>
          <h2>Attendance Overview</h2>

          <p>
            Confirmed registrations versus actual
            event attendance.
          </p>
        </div>

        <div className="analytics-attendance-numbers">

          <div>
            <strong>{data.total_attendance}</strong>
            <small>Checked In</small>
          </div>

          <div>
            <strong>{data.pending_attendance}</strong>
            <small>Pending</small>
          </div>

          <div>
            <strong>{attendanceRate}%</strong>
            <small>Attendance Rate</small>
          </div>

        </div>

        <div className="analytics-progress-track">
          <div
            className="analytics-progress-fill"
            style={{ width: `${attendanceRate}%` }}
          />
        </div>

      </section>

      <div className="analytics-charts-grid">

        {/* BUSINESS CATEGORIES */}

        <section className="analytics-chart-card">

          <div className="analytics-chart-heading">
            <BriefcaseBusiness size={21} />

            <div>
              <h2>Business Categories</h2>
              <p>Audience segmentation by profession</p>
            </div>
          </div>

          {businessData.length === 0 ? (
            <div className="analytics-empty">
              No registration data available.
            </div>
          ) : (
            <div className="analytics-business-list">

              {businessData.map((item) => (
                <div
                  className="analytics-business-item"
                  key={item.name}
                >

                  <div>
                    <span>{item.name}</span>
                    <strong>{item.total}</strong>
                  </div>

                  <div className="analytics-bar-track">
                    <div
                      className="analytics-bar-fill"
                      style={{
                        width: `${
                          (item.total / maxBusiness) * 100
                        }%`,
                      }}
                    />
                  </div>

                </div>
              ))}

            </div>
          )}

        </section>

        {/* REGISTRATION SOURCES */}

        <section className="analytics-chart-card">

          <div className="analytics-chart-heading">
            <Target size={21} />

            <div>
              <h2>Registration Sources</h2>
              <p>Campaign and channel attribution</p>
            </div>
          </div>

          {sourceData.length === 0 ? (
            <div className="analytics-empty">
              No source data available.
            </div>
          ) : (
            <>
              <div className="analytics-chart-area">

                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >
                  <PieChart>

                    <Pie
                      data={sourceData}
                      dataKey="total"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={65}
                      outerRadius={100}
                      paddingAngle={3}
                      stroke="none"
                    >
                      {sourceData.map((item, index) => (
                        <Cell
                          key={`${item.name}-${index}`}
                          fill={
                            COLORS[index % COLORS.length]
                          }
                        />
                      ))}
                    </Pie>

                    <Tooltip
                      contentStyle={tooltipStyle}
                      itemStyle={{ color: "#ffffff" }}
                    />

                  </PieChart>
                </ResponsiveContainer>

              </div>

              <div className="analytics-source-legend">

                {sourceData.map((item, index) => (
                  <div key={`${item.name}-${index}`}>

                    <span
                      style={{
                        backgroundColor:
                          COLORS[index % COLORS.length],
                      }}
                    />

                    <p>{item.name}</p>

                    <strong>{item.total}</strong>

                  </div>
                ))}

              </div>
            </>
          )}

        </section>

        {/* DISTRICT ANALYSIS */}

        <section className="analytics-chart-card">

          <div className="analytics-chart-heading">
            <MapPin size={21} />

            <div>
              <h2>District-wise Registrations</h2>
              <p>Top 10 geographical markets</p>
            </div>
          </div>

          {districtData.length === 0 ? (
            <div className="analytics-empty">
              No district data available.
            </div>
          ) : (
            <div
              className="analytics-chart-area"
              style={{
                height: Math.max(
                  260,
                  districtData.length * 35
                ),
              }}
            >

              <ResponsiveContainer
                width="100%"
                height="100%"
              >

                <BarChart
                  data={districtData}
                  layout="vertical"
                  margin={{
                    top: 10,
                    right: 20,
                    left: 5,
                    bottom: 10,
                  }}
                >

                  <CartesianGrid
                    stroke="#263548"
                    strokeDasharray="3 3"
                    horizontal={false}
                  />

                  <XAxis
                    type="number"
                    stroke="#94a3b8"
                    allowDecimals={false}
                  />

                  <YAxis
                    type="category"
                    dataKey="name"
                    width={90}
                    stroke="#94a3b8"
                    tick={{ fontSize: 11 }}
                  />

                  <Tooltip
                    contentStyle={tooltipStyle}
                    cursor={{ fill: "#ffffff08" }}
                  />

                  <Bar
                    dataKey="total"
                    name="Registrations"
                    fill="#00C8FF"
                    radius={[0, 5, 5, 0]}
                    maxBarSize={28}
                  />

                </BarChart>

              </ResponsiveContainer>

            </div>
          )}

        </section>

        {/* DAILY REGISTRATIONS */}

        <section className="analytics-chart-card">

          <div className="analytics-chart-heading">
            <CalendarDays size={21} />

            <div>
              <h2>Daily Registrations</h2>
              <p>Registration activity over time</p>
            </div>
          </div>

          {dailyData.length === 0 ? (
            <div className="analytics-empty">
              No daily registration data available.
            </div>
          ) : (
            <div className="analytics-chart-area">

              <ResponsiveContainer
                width="100%"
                height="100%"
              >

                <AreaChart data={dailyData}>

                  <defs>
                    <linearGradient
                      id="registrationGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#00C8FF"
                        stopOpacity={0.4}
                      />
                      <stop
                        offset="100%"
                        stopColor="#00C8FF"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    stroke="#263548"
                    strokeDasharray="3 3"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="label"
                    stroke="#94a3b8"
                    tick={{ fontSize: 11 }}
                  />

                  <YAxis
                    stroke="#94a3b8"
                    allowDecimals={false}
                    width={35}
                  />

                  <Tooltip contentStyle={tooltipStyle} />

                  <Area
                    type="monotone"
                    dataKey="total"
                    name="Registrations"
                    stroke="#00C8FF"
                    strokeWidth={3}
                    fill="url(#registrationGradient)"
                    dot={{ r: 4 }}
                  />

                </AreaChart>

              </ResponsiveContainer>

            </div>
          )}

        </section>

        {/* HOURLY ATTENDANCE */}

        <section className="analytics-chart-card analytics-full-width">

          <div className="analytics-chart-heading">
            <Clock size={21} />

            <div>
              <h2>Hourly Event Attendance</h2>
              <p>Check-in activity by hour — IST</p>
            </div>
          </div>

          <div className="analytics-chart-area">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <BarChart data={hourlyData}>

                <CartesianGrid
                  stroke="#263548"
                  strokeDasharray="3 3"
                  vertical={false}
                />

                <XAxis
                  dataKey="hour"
                  stroke="#94a3b8"
                  tick={{ fontSize: 10 }}
                />

                <YAxis
                  stroke="#94a3b8"
                  allowDecimals={false}
                  width={35}
                />

                <Tooltip contentStyle={tooltipStyle} />

                <Bar
                  dataKey="total"
                  name="Check-ins"
                  fill="#34D399"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={40}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </section>

        {/* TALUKA ANALYSIS */}

        <section className="analytics-chart-card analytics-full-width">

          <div className="analytics-chart-heading">
            <ChartNoAxesCombined size={21} />

            <div>
              <h2>Taluka-wise Market Analysis</h2>
              <p>Geographical audience distribution</p>
            </div>
          </div>

          <div className="dashboard-table-wrapper">

            <table className="analytics-table">

              <thead>
                <tr>
                  <th>Rank</th>
                  <th>District</th>
                  <th>Taluka</th>
                  <th>Registrations</th>
                  <th>Audience Share</th>
                </tr>
              </thead>

              <tbody>

                {data.talukas.length === 0 && (
                  <tr>
                    <td colSpan={5}>
                      No taluka data available.
                    </td>
                  </tr>
                )}

                {data.talukas.map((item, index) => (
                  <tr key={`${item.district}-${item.name}`}>

                    <td>{index + 1}</td>

                    <td>{formatName(item.district)}</td>

                    <td>{formatName(item.name)}</td>

                    <td>{item.total}</td>

                    <td>
                      {data.total_registrations > 0
                        ? (
                            (item.total /
                              data.total_registrations) *
                            100
                          ).toFixed(1)
                        : "0"}
                      %
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </section>

      </div>

      <div className="analytics-note">
        Analytics includes confirmed registrations only.
        Campaign attribution is based on registration
        source values, not verified advertising spend.
      </div>

    </div>
  );
}