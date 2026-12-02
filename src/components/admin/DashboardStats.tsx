import {
  Users,
  TicketCheck,
  CircleCheck,
  Clock,
  CircleX,
} from "lucide-react";

import type { DashboardData } from "@/lib/admin/get-dashboard";

export default function DashboardStats({
  data,
}: {
  data: DashboardData;
}) {
  const stats = [
    {
      title: "Total Registrations",
      value: data.totalRegistrations,
      icon: Users,
      color: "#00C8FF",
      description: "All event registrations",
    },
    {
      title: "Confirmed Entries",
      value: data.confirmedRegistrations,
      icon: TicketCheck,
      color: "#FFC66D",
      description: "Valid entry passes",
    },
    {
      title: "Checked In",
      value: data.checkedInCount,
      icon: CircleCheck,
      color: "#4ADE80",
      description: "Attendees arrived",
    },
    {
      title: "Pending Check-in",
      value: data.pendingCheckIn,
      icon: Clock,
      color: "#C4B5FD",
      description: "Awaiting entry",
    },
    {
      title: "Cancelled",
      value: data.cancelledCount,
      icon: CircleX,
      color: "#F87171",
      description: "Cancelled registrations",
    },
  ];

  return (
    <div className="dashboard-stats-grid">

      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <article
            className="dashboard-stat-card"
            key={stat.title}
          >

            <div
              className="dashboard-stat-icon"
              style={{
                color: stat.color,
                background: `${stat.color}15`,
              }}
            >
              <Icon size={25} />
            </div>

            <p>{stat.title}</p>

            <h3 style={{ color: stat.color }}>
              {stat.value.toLocaleString("en-IN")}
            </h3>

            <small>{stat.description}</small>

          </article>
        );
      })}

    </div>
  );
}