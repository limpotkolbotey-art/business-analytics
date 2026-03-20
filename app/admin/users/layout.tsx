"use client";

import Link from "next/link";
import Image from "next/image";
import { ReactNode } from "react";
import { usePathname } from "next/navigation";
import AdminProfileDropdown from "@/app/components/admin/AdminProfileDropdown";

type Props = {
  children: ReactNode;
};

const navItems = [
  { label: "Dashboard", href: "/admin" },
  { label: "Users", href: "/admin/users" },
  { label: "Subscriptions", href: "/admin/subscriptions" },
  { label: "Analytics", href: "/admin/analytics" },
];

export default function AdminLayout({ children }: Props) {
  const pathname = usePathname();

  return (
    <main className="min-h-screen bg-[#f4f4f1] text-[#1f1f1f]">

      {/* OUTER WRAPPER (FULL WIDTH) */}
      <div className="w-full px-3 py-3 md:px-4 md:py-4">

        {/* MAIN CONTAINER */}
        <div className="min-h-[calc(100vh-24px)] w-full rounded-[30px] bg-gradient-to-br from-[#f4f4f1] via-[#f2f2ef] to-[#f2e8a8] px-6 py-6 shadow-[0_10px_35px_rgba(0,0,0,0.05)]">

          {/* ================= HEADER ================= */}
          <header className="mb-10 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">

            {/* LOGO */}
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="Syntrix Logo"
                width={36}
                height={36}
                className="rounded-full object-cover"
              />
              <span className="text-[16px] font-semibold tracking-wide">
                Syntrix
              </span>
            </div>

            {/* NAV + RIGHT SIDE */}
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center">

              {/* NAVIGATION */}
              <nav className="flex flex-wrap items-center gap-2 rounded-full bg-white px-2 py-2 shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
                {navItems.map((item) => {
                  const isActive =
                    item.href === "/admin"
                      ? pathname === "/admin"
                      : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                        isActive
                          ? "bg-[#2a2927] text-white shadow-[0_10px_24px_rgba(0,0,0,0.28)]"
                          : "text-[#1f1f1f] hover:bg-[#f2f2f2]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              {/* RIGHT SIDE */}
              <div className="flex items-center gap-3">

                {/* SETTINGS BUTTON */}
                <Link
                  href="/admin/settings"
                  className={`rounded-full px-5 py-3 text-sm font-medium transition ${
                    pathname === "/admin/settings"
                      ? "bg-[#2a2927] text-white shadow-[0_10px_24px_rgba(0,0,0,0.28)]"
                      : "bg-white shadow-[0_4px_12px_rgba(0,0,0,0.08)] hover:bg-[#f7f7f7]"
                  }`}
                >
                  Setting
                </Link>

                {/* PROFILE DROPDOWN */}
                <AdminProfileDropdown />
              </div>
            </div>
          </header>

          {/* ================= PAGE CONTENT ================= */}
          <div className="w-full">{children}</div>

          {/* ================= FOOTER ================= */}
          <footer className="mt-10 text-center text-sm text-[#555]">
            © 2026 Syntrix. All rights reserved.
          </footer>

        </div>
      </div>
    </main>
  );
}