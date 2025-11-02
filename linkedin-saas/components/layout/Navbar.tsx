"use client";

import { usePathname } from "next/navigation";
import React from "react";

function titleFromPath(pathname: string) {
  const seg = pathname.split("/").filter(Boolean)[0] || "";
  const map: Record<string, string> = {
    campaigns: "Campaigns",
    accounts: "Accounts & Pages",
    statistics: "Statistics",
    billing: "Billing",
  };
  return map[seg] || "Campaigns";
}

export default function Navbar() {
  const pathname = usePathname();
  const title = titleFromPath(pathname || "/campaigns");
  const isCampaigns = (pathname || "").startsWith("/campaigns");

  return (
    <header className="h-16 w-full border-b border-zinc-200 bg-white">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <h1 className="text-[15px] font-medium text-zinc-900">{title}</h1>
        <div className="flex items-center gap-3">
          {isCampaigns ? (
            <button
              type="button"
              onClick={() => {
                try {
                  window.dispatchEvent(new CustomEvent("open-create-campaign"));
                } catch (e) {
                  /* no-op */
                }
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-500 focus-visible:outline-none"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Create Campaign
            </button>
          ) : null}

          <button type="button" className="rounded-lg p-2 text-zinc-600 hover:bg-zinc-50 hover:text-zinc-800">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 8a6 6 0 10-12 0c0 7-3 8-3 8h18s-3-1-3-8" stroke="currentColor" strokeWidth="2" />
              <circle cx="12" cy="20" r="1" fill="currentColor" />
            </svg>
          </button>
          <div className="flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-2 py-1">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-[12px] font-semibold text-indigo-700">JD</div>
            <span className="hidden text-sm text-zinc-700 sm:inline">John Doe</span>
          </div>
        </div>
      </div>
    </header>
  );
}

