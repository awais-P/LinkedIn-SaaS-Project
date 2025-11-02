"use client";

import React from "react";

export default function CreateCampaignDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  // Prevent body scroll when open
  React.useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  return (
    <div className="fixed inset-0 z-50" aria-hidden={!open} style={{ pointerEvents: open ? "auto" : "none" }}>
      {/* Backdrop */}
      <div
        className={[
          "absolute inset-0 bg-black/40 transition-opacity",
          open ? "opacity-100" : "opacity-0",
        ].join(" ")}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className={[
          "absolute inset-y-0 right-0 w-full max-w-xl transform bg-white shadow-2xl ring-1 ring-black/5 transition-transform",
          open ? "translate-x-0" : "translate-x-full",
        ].join(" ")}
        role="dialog"
        aria-modal="true"
      >
        <div className="flex h-16 items-center justify-between border-b border-zinc-200 px-6">
          <h3 className="text-base font-semibold text-zinc-900">Create Campaign</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-zinc-600 hover:bg-zinc-50 hover:text-zinc-800"
            aria-label="Close"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <form className="flex h-[calc(100%-4rem)] flex-col overflow-hidden">
          <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
            {/* Campaign Name */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-800">
                Campaign Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g., Tech News Engagement"
                className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Company Page */}
            <div className="space-y-1">
              <label className="text-sm font-medium text-zinc-800">
                LinkedIn Company Page <span className="text-rose-500">*</span>
              </label>
              <select className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option value="">Select a company page</option>
              </select>
              <button type="button" className="text-xs text-indigo-600 hover:underline">Or add new page</button>
            </div>

            {/* Account */}
            <div className="space-y-1">
              <label className="text-sm font-medium text-zinc-800">
                LinkedIn Account <span className="text-rose-500">*</span>
              </label>
              <select className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option value="">Select an account</option>
              </select>
              <div className="flex gap-4 pt-1">
                <button type="button" className="text-xs text-indigo-600 hover:underline">+ Connect via Unipile</button>
                <button type="button" className="text-xs text-indigo-600 hover:underline">Request Rented Account</button>
              </div>
            </div>

            {/* Feed URL */}
            <div className="space-y-1">
              <label className="text-sm font-medium text-zinc-800">
                Feed URL <span className="text-rose-500">*</span>
              </label>
              <input
                type="url"
                placeholder="https://www.linkedin.com/company/example/posts/"
                className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <p className="text-[11px] text-zinc-500">
                URL will be normalized with datePosted=past-24h & sortBy=date_posted
              </p>
            </div>

            {/* Keywords and locations */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-800">Keywords</label>
                <input
                  type="text"
                  placeholder="tech, AI, startup"
                  className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-800">Author Locations</label>
                <input
                  type="text"
                  placeholder="San Francisco, Remote"
                  className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-800">Author Keywords</label>
              <input
                type="text"
                placeholder="founder, CEO, engineer"
                className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Cadence + Reaction */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-800">Cadence</label>
                <select className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option>Every 15 minutes</option>
                  <option>Every 30 minutes</option>
                  <option>Hourly</option>
                  <option>Daily</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-800">Reaction Type</label>
                <select className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option>Like</option>
                  <option>Celebrate</option>
                  <option>Support</option>
                  <option>Love</option>
                  <option>Insightful</option>
                  <option>Curious</option>
                </select>
              </div>
            </div>

            {/* Status toggle */}
            <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-zinc-800">Campaign Status</p>
                  <p className="text-xs text-zinc-500">Active campaigns will run automatically</p>
                </div>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input type="checkbox" className="peer sr-only" />
                  <div className="h-6 w-10 rounded-full bg-zinc-300 transition-colors peer-checked:bg-indigo-600" />
                  <span className="pointer-events-none absolute right-1 h-4 w-4 translate-x-0 rounded-full bg-white shadow transition-transform peer-checked:translate-x-4" />
                </label>
              </div>
            </div>
          </div>

          <div className="border-t border-zinc-200 p-4">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                className="inline-flex w-full items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-500"
              >
                Save Campaign
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex w-full items-center justify-center rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

