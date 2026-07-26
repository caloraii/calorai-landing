"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function DeleteAccountPage() {
  const SUPPORT_EMAIL = "support@calorai.app";
  const [step, setStep] = useState<"info" | "confirm" | "sent">("info");
  const [form, setForm] = useState({ email: "", reason: "", confirm: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.confirm.toLowerCase() !== "delete") return;

    const body = `Account deletion request\n\nEmail: ${form.email}\nReason: ${form.reason}\n\nI confirm I want to permanently delete my CALORAI account and all associated data.`;
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
      "Account Deletion Request"
    )}&body=${encodeURIComponent(body)}`;
    setStep("sent");
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <header className="border-b border-slate-200 px-6 py-4">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <Image src="/logo.jpg" alt="CALORAI logo" width={32} height={32} className="rounded-xl object-cover" />
          <span className="text-lg font-bold tracking-tight text-slate-900">CALORAI</span>
        </Link>
      </header>

      <main className="mx-auto max-w-xl px-6 py-16 text-slate-700">
        {/* Warning badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-1.5 text-sm font-medium text-red-600">
          <span>⚠️</span> Permanent action — cannot be undone
        </div>

        <h1 className="mb-3 text-4xl font-bold text-slate-900">Delete Your Account</h1>
        <p className="mb-10 leading-relaxed text-slate-500">
          You can also delete your account directly inside the app via{" "}
          <strong className="text-slate-700">Settings → Account → Delete Account</strong>. Use this
          page if you no longer have access to the app.
        </p>

        {/* What gets deleted */}
        <div className="mb-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="mb-4 font-semibold text-slate-900">What will be deleted</h2>
          <ul className="space-y-2 text-sm">
            {[
              "Your account and login credentials",
              "All calorie, meal, and nutrition logs",
              "Workout and activity history",
              "Water intake and daily goal records",
              "Profile data (name, age, weight, goals)",
              "Subscription entitlements (no refund issued)",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-0.5 text-red-400">✕</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h2 className="mb-4 mt-6 font-semibold text-slate-900">What we retain</h2>
          <ul className="space-y-2 text-sm">
            {[
              "Anonymised, aggregated analytics (no personal identifiers)",
              "Records required by law or for fraud prevention (up to 7 years)",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-0.5 text-slate-400">→</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="mt-4 text-xs text-slate-400">
            Personal data is permanently deleted within <strong>30 days</strong> of your request being processed.
          </p>
        </div>

        {step === "info" && (
          <div className="space-y-4">
            <button
              onClick={() => setStep("confirm")}
              className="w-full rounded-xl border-2 border-red-200 bg-red-50 px-6 py-3 text-sm font-semibold text-red-600 hover:bg-red-100 transition-colors"
            >
              I understand — continue with deletion
            </button>
            <Link
              href="/contact"
              className="block w-full rounded-xl border border-slate-200 px-6 py-3 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Contact support instead
            </Link>
          </div>
        )}

        {step === "confirm" && (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Account email address <span className="text-red-500">*</span>
              </label>
              <input
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="the email you used to sign up"
                className="block w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Reason for leaving (optional)
              </label>
              <select
                name="reason"
                value={form.reason}
                onChange={handleChange}
                className="block w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
              >
                <option value="">Prefer not to say</option>
                <option value="Privacy concerns">Privacy concerns</option>
                <option value="Switching to another app">Switching to another app</option>
                <option value="Too expensive">Too expensive</option>
                <option value="Missing features">Missing features I need</option>
                <option value="Technical issues">Technical issues</option>
                <option value="No longer using">No longer tracking fitness</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Type <strong>DELETE</strong> to confirm <span className="text-red-500">*</span>
              </label>
              <input
                name="confirm"
                type="text"
                required
                value={form.confirm}
                onChange={handleChange}
                placeholder="DELETE"
                className="block w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
              />
            </div>

            <button
              type="submit"
              disabled={form.confirm.toLowerCase() !== "delete" || !form.email}
              className="w-full rounded-xl bg-red-500 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-red-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Submit Deletion Request
            </button>

            <button
              type="button"
              onClick={() => setStep("info")}
              className="w-full text-center text-sm text-slate-400 hover:text-slate-600 transition-colors"
            >
              Cancel
            </button>
          </form>
        )}

        {step === "sent" && (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
            <div className="mb-3 text-4xl">✓</div>
            <h2 className="mb-2 text-lg font-semibold text-emerald-800">Request submitted</h2>
            <p className="text-sm text-emerald-700">
              Your mail client should have opened with the request pre-filled. We will process
              your deletion within <strong>30 days</strong> and send a confirmation to your email.
            </p>
            <p className="mt-4 text-sm text-emerald-600">
              Didn&apos;t work?{" "}
              <a href={`mailto:${SUPPORT_EMAIL}?subject=Account%20Deletion%20Request`} className="underline font-medium">
                Email us directly
              </a>
            </p>
          </div>
        )}
      </main>

      <footer className="border-t border-slate-200 px-6 py-6 text-center text-sm text-slate-500">
        © 2026 CALORAI. All rights reserved.{" "}
        <Link href="/privacy" className="hover:text-slate-900 underline">Privacy Policy</Link>
        {" · "}
        <Link href="/" className="hover:text-slate-900 underline">Back to home</Link>
      </footer>
    </div>
  );
}
