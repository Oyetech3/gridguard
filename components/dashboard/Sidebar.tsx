"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  History,
  Bell,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutGrid },
  { label: "History", href: "/dashboard/history", icon: History },
  { label: "Notifications", href: "/dashboard/notifications", icon: Bell },
  { label: "Reports", href: "/dashboard/reports", icon: BarChart3 },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="sticky top-0 z-40 flex h-16 items-center justify-between px-4 md:hidden">
        <button onClick={() => setOpen(true)}>
          <Menu size={26} />
        </button>
      </div>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col justify-between border-r border-outline-variant/40 bg-surface-container-lowest px-4 py-6 transition-transform duration-300 md:static md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="mb-8 flex items-start justify-between px-2">
            <div>
              <h1 className="text-xl font-semibold text-primary-container">
                GridGuard IoT
              </h1>
              <p className="text-sm text-on-surface-variant">
                System Monitoring
              </p>
            </div>

            <button
              className="md:hidden"
              onClick={() => setOpen(false)}
            >
              <X size={24} />
            </button>
          </div>

          <nav className="flex flex-col gap-1">
            {navItems.map(({ label, href, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-secondary-container text-primary-container"
                      : "text-on-surface-variant hover:bg-surface-container-low"
                  }`}
                >
                  <Icon size={18} strokeWidth={2} />
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div>
          <div className="mb-2 flex items-center gap-3 rounded-md px-2 py-2">
            <div className="h-9 w-9 rounded-full bg-secondary-container" />
            <div>
              <p className="text-sm font-medium text-on-surface">Operator 07</p>
              <p className="text-xs text-success">ONLINE</p>
            </div>
          </div>
          {/* <Link
            href="/login"
            className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-on-surface-variant hover:bg-surface-container-low"
          >
            <LogOut size={18} strokeWidth={2} />
            Logout
          </Link> */}
        </div>
    </aside>
    </>
  );
}
