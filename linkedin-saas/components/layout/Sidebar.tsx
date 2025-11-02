"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

type NavItem = {
  key: string;
  label: string;
  href: string;
  icon: (active: boolean) => React.ReactNode;
};

const items: NavItem[] = [
  {
    key: "campaigns",
    label: "Campaigns",
    href: "/campaigns",
    icon: (active: boolean) => (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <circle cx="12" cy="12" r="9" stroke={active ? "#4f46e5" : "currentColor"} strokeWidth="2" />
        <circle cx="12" cy="12" r="3" fill={active ? "#4f46e5" : "currentColor"} />
      </svg>
    ),
  },
  {
    key: "accounts",
    label: "Accounts & Pages",
    href: "/accounts",
    icon: (active: boolean) => (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path d="M3 20c0-3.866 3.134-7 7-7h4c3.866 0 7 3.134 7 7" stroke={active ? "#4f46e5" : "currentColor"} strokeWidth="2" />
        <circle cx="12" cy="7" r="4" stroke={active ? "#4f46e5" : "currentColor"} strokeWidth="2" />
      </svg>
    ),
  },
  {
    key: "statistics",
    label: "Statistics",
    href: "/statistics",
    icon: (active: boolean) => (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path d="M4 20V10" stroke={active ? "#4f46e5" : "currentColor"} strokeWidth="2" />
        <path d="M10 20V4" stroke={active ? "#4f46e5" : "currentColor"} strokeWidth="2" />
        <path d="M16 20v-6" stroke={active ? "#4f46e5" : "currentColor"} strokeWidth="2" />
        <path d="M22 20v-8" stroke={active ? "#4f46e5" : "currentColor"} strokeWidth="2" />
      </svg>
    ),
  },
  {
    key: "billing",
    label: "Billing",
    href: "/billing",
    icon: (active: boolean) => (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" stroke={active ? "#4f46e5" : "currentColor"} strokeWidth="2" />
        <path d="M3 10h18" stroke={active ? "#4f46e5" : "currentColor"} strokeWidth="2" />
      </svg>
    ),
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex md:w-64 lg:w-72 xl:w-72 flex-col border-r border-zinc-200 bg-white">
      <div className="h-16 shrink-0 px-6 flex items-center border-b border-zinc-200">
        <span className="text-[15px] font-semibold tracking-tight text-zinc-900">LinkedIn Auto React</span>
      </div>
      <nav className="flex-1 p-3">
        <ul className="space-y-1">
          {items.map((item) => {
            const active = pathname?.startsWith(item.href) && item.href !== "#";
            return (
              <li key={item.key}>
                <Link
                  href={item.href}
                  className={[
                    "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                    active
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900",
                  ].join(" ")}
                >
                  {item.icon(Boolean(active))}
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}

