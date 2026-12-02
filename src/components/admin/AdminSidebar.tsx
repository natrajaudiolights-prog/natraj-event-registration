"use client";

import Image from "next/image";
import Link from "next/link";

import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Users,
  ScanQrCode,
  UserPlus,
  FileDown,
  Settings,
  Megaphone,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
    ready: true,
  },
  {
  name: "Registrations",
  href: "/admin/registrations",
  icon: Users,
  ready: true,
},
  {
  name: "QR Scanner",
  href: "/admin/scanner",
  icon: ScanQrCode,
  ready: true,
},
  {
  name: "Walk-in Entry",
  href: "/admin/walk-in",
  icon: UserPlus,
  ready: true,
},
  {
  name: "Campaigns",
  href: "/admin/campaigns",
  icon: Megaphone,
  ready: true,
},
  {
  name: "Reports",
  href: "/admin/reports",
  icon: FileDown,
  ready: true,
},
  {
  name: "Settings",
  href: "/admin/settings",
  icon: Settings,
  ready: true,
},
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="dashboard-sidebar">

      <div className="dashboard-sidebar-brand">

        <Image
          src="/logos/natraj-logo.webp"
          alt="Natraj Audio & Lights"
          width={190}
          height={80}
        />

        <p>EVENT MANAGEMENT</p>

      </div>

      <div className="dashboard-menu-label">
        WORKSPACE
      </div>

      <nav className="dashboard-navigation">

        {menuItems.map((item) => {
          const Icon = item.icon;

          if (!item.ready) {
            return (
              <span
                key={item.href}
                className="dashboard-nav-link disabled"
                aria-disabled="true"
                title="Coming soon"
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </span>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`dashboard-nav-link ${
                pathname === item.href ? "active" : ""
              }`}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </Link>
          );
        })}

      </nav>

      <div className="dashboard-sidebar-footer">

        <small>DESIGNED & DEVELOPED BY</small>

        <Image
          src="/logos/sparkle-logo.png"
          alt="Sparkle Creative"
          width={120}
          height={45}
        />

        <p>The Spark Behind Your Brand.</p>

      </div>

    </aside>
  );
}