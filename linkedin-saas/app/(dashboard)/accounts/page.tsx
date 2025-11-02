import React from "react";

export default function AccountsPage() {
  return (
    <section className="space-y-6">
      {/* Top two cards: LinkedIn Accounts and Company Pages */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* LinkedIn Accounts */}
        <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-zinc-100 px-6 py-4">
            <h3 className="text-[15px] font-semibold text-zinc-900">LinkedIn Accounts</h3>
            <button type="button" className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-500">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Connect Account
            </button>
          </div>
          <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 20c0-3.866 3.134-7 7-7h4c3.866 0 7 3.134 7 7" stroke="currentColor" strokeWidth="2" />
                <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <p className="mt-5 text-sm font-medium text-zinc-900">No accounts connected</p>
            <p className="mt-1 max-w-sm text-xs text-zinc-600">
              Connect your LinkedIn accounts to start auto-reacting
            </p>
            <button type="button" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500">
              Connect Account
            </button>
          </div>
        </div>

        {/* Company Pages */}
        <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-zinc-100 px-6 py-4">
            <h3 className="text-[15px] font-semibold text-zinc-900">Company Pages</h3>
            <button type="button" className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-500">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Add Page
            </button>
          </div>
          <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="5" y="4" width="14" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
                <path d="M8 8h8M8 12h8M8 16h8" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <p className="mt-5 text-sm font-medium text-zinc-900">No company pages</p>
            <p className="mt-1 max-w-sm text-xs text-zinc-600">
              Add LinkedIn company pages to manage campaigns
            </p>
            <button type="button" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500">
              Add Page
            </button>
          </div>
        </div>
      </div>

      {/* Account Slot Usage */}
      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
        <div className="border-b border-zinc-100 px-6 py-4">
          <h3 className="text-[15px] font-semibold text-zinc-900">Account Slot Usage</h3>
        </div>
        <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "M15 Slots", value: "0" },
            { label: "M30 Slots", value: "0" },
            { label: "M60 Slots", value: "0" },
            { label: "Total Units", value: "0/4" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl border border-zinc-200 bg-zinc-50 p-5 text-center">
              <div className="text-2xl font-semibold text-indigo-600">{stat.value}</div>
              <div className="mt-1 text-xs font-medium text-zinc-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

