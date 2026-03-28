"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import {
  Plus,
  Film,
  Video,
  BookOpen,
  CreditCard,
  Settings,
  Sparkles,
  User,
} from "lucide-react";

const mainRoutes = [
  {
    label: "Series",
    icon: Film,
    href: "/dashboard",
  },
  {
    label: "Videos",
    icon: Video,
    href: "/dashboard/videos",
  },
  {
    label: "Guides",
    icon: BookOpen,
    href: "/dashboard/guides",
  },
  {
    label: "Billing",
    icon: CreditCard,
    href: "/dashboard/billing",
  },
  {
    label: "Settings",
    icon: Settings,
    href: "/dashboard/settings",
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="sidebar-root">
      {/* Logo / Brand */}
      <div className="sidebar-brand">
        <Link href="/dashboard" className="sidebar-brand-link">
          <Image
            src="/logo.png"
            alt="ClipPilot Logo"
            width={36}
            height={36}
            className="sidebar-logo"
          />
          <span className="sidebar-brand-name">ClipPilot</span>
        </Link>
      </div>

      {/* Create New Series Button */}
      <div className="sidebar-create-section">
        <Link href="/dashboard/create" className="sidebar-create-btn">
          <Plus className="sidebar-create-icon" />
          <span>Create New Series</span>
        </Link>
      </div>

      {/* Main Navigation */}
      <nav className="sidebar-nav">
        <p className="sidebar-nav-label">Menu</p>
        {mainRoutes.map((route) => {
          const isActive = route.href === "/dashboard" 
            ? pathname === "/dashboard" 
            : pathname === route.href || pathname.startsWith(route.href + "/");
          return (
            <Link
              key={route.href}
              href={route.href}
              className={`sidebar-nav-item ${isActive ? "sidebar-nav-item--active" : ""}`}
            >
              <route.icon className="sidebar-nav-icon" />
              <span>{route.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="sidebar-footer">
        <Link href="/dashboard/upgrade" className="sidebar-footer-upgrade">
          <Sparkles className="sidebar-footer-icon" />
          <span>Upgrade Plan</span>
        </Link>

        <div className="sidebar-footer-divider" />

        <div className="sidebar-footer-profile">
          <UserButton
            appearance={{
              elements: {
                avatarBox: "h-9 w-9",
              },
            }}
          />
          <Link href="/dashboard/profile" className="sidebar-footer-profile-text">
            <span className="sidebar-footer-profile-label">Profile Settings</span>
            <User className="sidebar-footer-profile-icon" />
          </Link>
        </div>
      </div>
    </div>
  );
}
