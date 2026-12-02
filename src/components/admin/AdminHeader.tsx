import {
  ShieldCheck,
  CircleUserRound,
} from "lucide-react";

import LogoutButton from "./LogoutButton";

type Props = {
  email?: string;
};

export default function AdminHeader({ email }: Props) {
  return (
    <header className="dashboard-header">

      <div className="dashboard-header-title">

        <h2>Event Management System</h2>

        <p>Audiotrack Live Outdoor Demo 2026</p>

      </div>

      <div className="dashboard-header-actions">

        <div className="dashboard-admin-role">
          <ShieldCheck size={17} />
          ADMIN
        </div>

        <div className="dashboard-user">

          <CircleUserRound size={30} />

          <div>
            <strong>Administrator</strong>
            <small>{email}</small>
          </div>

        </div>

        <LogoutButton />

      </div>

    </header>
  );
}