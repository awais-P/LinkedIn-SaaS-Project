"use client";

import React from "react";
import CreateCampaignDrawer from "@/components/campaigns/CreateCampaignDrawer";

export default function CampaignsPage() {
  const [open, setOpen] = React.useState(false);

  // Also react to navbar button if clicked
  React.useEffect(() => {
    const handler = (_e: Event) => setOpen(true);
    window.addEventListener("open-create-campaign", handler);
    return () => window.removeEventListener("open-create-campaign", handler);
  }, []);

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-zinc-900">Your Campaigns</h2>
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
        <div className="grid grid-cols-6 gap-4 px-6 py-3 text-sm font-medium text-zinc-600">
          <div>Name</div>
          <div>Status</div>
          <div>Reaction</div>
          <div>Cadence</div>
          <div>Next Run</div>
          <div>Actions</div>
        </div>
        <div className="border-t border-zinc-100">
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="9" stroke="#6366f1" strokeWidth="2" />
                <circle cx="12" cy="12" r="4" fill="#6366f1" />
              </svg>
            </div>
            <p className="mt-5 text-sm font-medium text-zinc-900">No campaigns yet</p>
            <p className="mt-1 max-w-md text-xs text-zinc-600">
              Create your first campaign to start auto-reacting to LinkedIn posts
            </p>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-500"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Create Campaign
            </button>
          </div>
        </div>
      </div>

      <CreateCampaignDrawer open={open} onClose={() => setOpen(false)} />
    </section>
  );
}

