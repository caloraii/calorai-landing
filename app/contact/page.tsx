"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const SUPPORT_EMAIL = "support@calorai.app";

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");

    // Construct mailto fallback — replace with your backend/form endpoint as needed
    const mailtoLink = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
      `[${form.subject}] ${form.name}`
    )}&body=${encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )}`;

    window.location.href = mailtoLink;
    setStatus("sent");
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

      <main className="mx-auto max-w-2xl px-6 py-16 text-slate-700">
        <h1 className="mb-2 text-4xl font-bold text-slate-900">Contact Us</h1>
        <p className="mb-10 text-slate-500">
          Have a question, feedback, or need support? We typically respond within 1–2 business days.
        </p>

        {/* Direct contact info */}
        <div className="mb-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-4">
          <ContactRow
            icon="✉️"
            label="Email"
            value={SUPPORT_EMAIL}
            href={`mailto:${SUPPORT_EMAIL}`}
          />
          <ContactRow
            icon="🔒"
            label="Privacy requests"
            value="privacy@calorai.app"
            href="mailto:privacy@calorai.app"
          />
          <ContactRow
            icon="📋"
            label="Privacy Policy"
            value="View our Privacy Policy"
            href="/privacy"
            internal
          />
          <ContactRow
            icon="📄"
            label="Terms of Service"
            value="View our Terms of Service"
            href="/terms"
            internal
          />
        </div>

        {/* Contact form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Your name" required>
              <input
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Jane Smith"
                className="input"
              />
            </Field>
            <Field label="Email address" required>
              <input
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="jane@example.com"
                className="input"
              />
            </Field>
          </div>

          <Field label="Subject" required>
            <select
              name="subject"
              required
              value={form.subject}
              onChange={handleChange}
              className="input"
            >
              <option value="" disabled>Select a topic…</option>
              <option value="General Question">General Question</option>
              <option value="App Support">App Support / Bug Report</option>
              <option value="Account & Billing">Account &amp; Billing</option>
              <option value="Privacy Request">Privacy / Data Request</option>
              <option value="Partnership">Partnership Enquiry</option>
              <option value="Other">Other</option>
            </select>
          </Field>

          <Field label="Message" required>
            <textarea
              name="message"
              required
              rows={6}
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us how we can help…"
              className="input resize-none"
            />
          </Field>

          <button
            type="submit"
            disabled={status === "sending" || status === "sent"}
            className="w-full rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:opacity-60 transition-colors"
          >
            {status === "sending" ? "Opening mail client…" : status === "sent" ? "Message prepared ✓" : "Send Message"}
          </button>

          {status === "sent" && (
            <p className="text-center text-sm text-slate-500">
              Your mail client should open with the message pre-filled. If it didn&apos;t, email us directly at{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="text-emerald-600 hover:underline">
                {SUPPORT_EMAIL}
              </a>
              .
            </p>
          )}
        </form>
      </main>

      <footer className="border-t border-slate-200 px-6 py-6 text-center text-sm text-slate-500">
        © 2026 CALORAI. All rights reserved.{" "}
        <Link href="/" className="hover:text-slate-900 underline">
          Back to home
        </Link>
      </footer>

      <style jsx>{`
        .input {
          display: block;
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid #e2e8f0;
          background: #fff;
          padding: 0.625rem 0.875rem;
          font-size: 0.875rem;
          color: #1e293b;
          outline: none;
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .input:focus {
          border-color: #10b981;
          box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.15);
        }
        .input::placeholder {
          color: #94a3b8;
        }
      `}</style>
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}{required && <span className="ml-0.5 text-emerald-500">*</span>}
      </label>
      {children}
    </div>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
  internal,
}: {
  icon: string;
  label: string;
  value: string;
  href: string;
  internal?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xl">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</p>
        {internal ? (
          <Link href={href} className="text-sm text-emerald-600 hover:underline">
            {value}
          </Link>
        ) : (
          <a href={href} className="text-sm text-emerald-600 hover:underline break-all">
            {value}
          </a>
        )}
      </div>
    </div>
  );
}
