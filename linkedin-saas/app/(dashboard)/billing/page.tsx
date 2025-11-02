import React from "react";

export default function BillingPage() {
  return (
    <section className="space-y-6">
      {/* Pricing cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Basic plan */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-sm font-semibold text-zinc-900">Basic</h3>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-2xl font-bold text-zinc-900">$29</span>
                <span className="text-xs text-zinc-500">per month</span>
              </div>
            </div>
          </div>

          <ul className="mt-5 space-y-2 text-sm text-zinc-700">
            {[
              "5 active campaigns",
              "2 own LinkedIn accounts",
              "Basic analytics",
              "Email support",
            ].map((feat) => (
              <li key={feat} className="flex items-start gap-2">
                <span className="mt-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 12l4 4L19 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <button type="button" className="mt-6 w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500">
            Get Started
          </button>
        </div>

        {/* Pro plan */}
        <div className="relative rounded-2xl border border-indigo-200 bg-white p-6 shadow-sm ring-1 ring-indigo-100">
          <div className="absolute right-4 top-4 rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
            Popular
          </div>
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-sm font-semibold text-zinc-900">Pro</h3>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-2xl font-bold text-zinc-900">$79</span>
                <span className="text-xs text-zinc-500">per month</span>
              </div>
            </div>
          </div>

          <ul className="mt-5 space-y-2 text-sm text-zinc-700">
            {[
              "Unlimited campaigns",
              "5 own LinkedIn accounts",
              "Advanced analytics",
              "Priority support",
            ].map((feat) => (
              <li key={feat} className="flex items-start gap-2">
                <span className="mt-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 12l4 4L19 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <button type="button" className="mt-6 w-full rounded-lg border border-indigo-600 bg-white px-4 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-50">
            Upgrade to Pro
          </button>
        </div>
      </div>

      {/* Rented Accounts info */}
      <div className="rounded-2xl border border-zinc-200 bg-white shadow-sm">
        <div className="border-b border-zinc-100 px-6 py-4">
          <h3 className="text-[15px] font-semibold text-zinc-900">Rented Accounts</h3>
        </div>
        <div className="px-6 py-4">
          <ul className="list-disc space-y-2 pl-5 text-sm text-zinc-700">
            <li>Rented accounts are billed separately from your main plan</li>
            <li>If a rented account remains inactive for more than 30 days, it will automatically return to the available pool</li>
            <li>If no free accounts are available in the pool, you may need to wait up to 1 week for availability</li>
          </ul>
        </div>
      </div>

      {/* White Label banner */}
      <div className="flex items-center gap-3 rounded-2xl border border-indigo-100 bg-indigo-50 p-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-indigo-600">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 3l9 4-9 4-9-4 9-4zm0 8l9 4-9 4-9-4 9-4z" fill="currentColor" />
          </svg>
        </div>
        <div className="text-sm text-zinc-800">
          <div className="font-medium">White Label Package Available</div>
          <div className="text-xs text-zinc-600">Looking to resell our service? Contact us for white label options and enterprise pricing.</div>
        </div>
        <div className="ml-auto">
          <a href="#" className="text-sm font-medium text-indigo-700 hover:underline">Contact us</a>
        </div>
      </div>
    </section>
  );
}

