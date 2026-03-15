"use client";

import { UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";

export function Header() {
  return (
    <header className="dashboard-header">
      {/* Left: Logo + App Name (visible on mobile when sidebar is hidden) */}
      <div className="dashboard-header-brand">
        <Link href="/dashboard" className="dashboard-header-brand-link">
          <Image
            src="/logo.png"
            alt="ClipPilot Logo"
            width={30}
            height={30}
            className="dashboard-header-logo"
          />
          <span className="dashboard-header-brand-name">ClipPilot</span>
        </Link>
      </div>

      {/* Right: User Profile */}
      <div className="dashboard-header-actions">
        <UserButton
          appearance={{
            elements: {
              avatarBox: "h-10 w-10",
              userButtonTrigger:
                "dashboard-header-user-btn",
            },
          }}
        />
      </div>
    </header>
  );
}
