import React from "react";

export default function StatisticsPage() {
  return (
    <section className="space-y-6">
      {/* Filters */}
      <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">
        <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-700">From</label>
            <input
              type="date"
              placeholder="mm/dd/yyyy"
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-700">To</label>
            <input
              type="date"
              placeholder="mm/dd/yyyy"
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="sm:pb-0">
            <button
              type="button"
              className="inline-flex w-full items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-500 sm:w-auto"
            >
              Apply
            </button>
          </div>
        </div>
      </div>

      {/* Reactions Overview */}
      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
        <div className="border-b border-zinc-100 px-6 py-4">
          <h3 className="text-[15px] font-semibold text-zinc-900">Reactions Overview</h3>
        </div>
        <div className="flex items-center justify-center p-8">
          <div className="flex h-64 w-full max-w-5xl flex-col items-center justify-center rounded-lg border border-dashed border-zinc-300 bg-zinc-50">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-zinc-400">
              <path d="M4 20V10M10 20V4M16 20v-6M22 20v-8" stroke="currentColor" strokeWidth="2" />
            </svg>
            <p className="mt-2 text-xs text-zinc-500">Chart will appear here</p>
          </div>
        </div>
      </div>

      {/* Reaction Log */}
      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
        <div className="border-b border-zinc-100 px-6 py-4">
          <h3 className="text-[15px] font-semibold text-zinc-900">Reaction Log</h3>
        </div>
        <div className="p-6">
          <div className="flex h-56 flex-col items-center justify-center rounded-lg border border-dashed border-zinc-300 bg-zinc-50">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-indigo-500">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <p className="mt-2 text-xs text-zinc-500">Logs will appear here</p>
          </div>
        </div>
      </div>
    </section>
  );
}

