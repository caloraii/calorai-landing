"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const SUPPORT_EMAIL = "support@calorai.app";

const FAQS: { category: string; icon: string; items: { q: string; a: React.ReactNode }[] }[] = [
  {
    category: "Getting Started",
    icon: "🚀",
    items: [
      {
        q: "How do I create a CALORAI account?",
        a: "Download the CALORAI app, open it, and tap Get Started. Enter your email and a password, then follow the onboarding steps to set your goals.",
      },
      {
        q: "How does CALORAI calculate my calorie target?",
        a: "We use your age, sex, height, weight, activity level, and goal (lose, maintain, or gain) to calculate your Total Daily Energy Expenditure (TDEE) and set a personalised calorie target.",
      },
      {
        q: "Can I use CALORAI without creating an account?",
        a: "Basic food logging is available as a guest, but your data won't sync across devices or be backed up. We recommend creating a free account to keep your history safe.",
      },
    ],
  },
  {
    category: "Food & Calorie Logging",
    icon: "🥗",
    items: [
      {
        q: "How do I log a meal?",
        a: "Tap the + button on the Home screen, choose Log Meal, then search for a food, scan a barcode, or describe your meal to the AI assistant.",
      },
      {
        q: "Can I scan barcodes to log food?",
        a: "Yes. Tap the barcode icon in the food search screen and point your camera at any packaged food barcode. CALORAI will look up the nutrition info automatically.",
      },
      {
        q: "How do I add a custom food or recipe?",
        a: "Go to Log Meal → search field → Create Custom Food. Enter the name, serving size, and macros. For recipes, tap Create Recipe and add individual ingredients.",
      },
      {
        q: "Can I edit or delete a logged meal?",
        a: "Yes. Go to the day's log, tap the meal entry, and choose Edit or Delete.",
      },
    ],
  },
  {
    category: "Workouts & Activity",
    icon: "🏋️",
    items: [
      {
        q: "How do I log a workout?",
        a: "Tap + → Log Workout, choose a workout type or search, then enter duration and intensity. CALORAI will estimate calories burned and add them to your daily budget.",
      },
      {
        q: "Does CALORAI sync with Apple Health or Google Health Connect?",
        a: "Yes. Go to Settings → Integrations and enable Apple Health (iOS) or Health Connect (Android). CALORAI can read steps, active calories, and workouts, and write nutrition data back.",
      },
      {
        q: "Why are my steps not showing up?",
        a: "Check that Health permissions are granted: on iOS go to Settings → Health → Data Access & Devices → CALORAI. On Android go to Health Connect → App permissions → CALORAI.",
      },
    ],
  },
  {
    category: "Subscription & Billing",
    icon: "💳",
    items: [
      {
        q: "How do I upgrade to CALORAI Pro?",
        a: "Tap the crown icon or go to Settings → Upgrade to Pro and choose a monthly or annual plan. Payment is processed through the App Store or Google Play.",
      },
      {
        q: "How do I cancel my subscription?",
        a: (
          <>
            Subscriptions are managed by Apple or Google, not by CALORAI.
            <br />
            <strong>iOS:</strong> Settings app → [your name] → Subscriptions → CALORAI → Cancel.
            <br />
            <strong>Android:</strong> Play Store → Profile → Payments & subscriptions → Subscriptions → CALORAI → Cancel.
          </>
        ),
      },
      {
        q: "Can I get a refund?",
        a: "Refunds are handled by Apple or Google. On iOS visit reportaproblem.apple.com; on Android visit play.google.com/store → order history → Request a refund.",
      },
      {
        q: "I subscribed on one device — can I use Pro on another?",
        a: "Yes. Sign in with the same CALORAI account on any device and your Pro subscription will be restored automatically. Tap Settings → Restore Purchases if it doesn't appear.",
      },
    ],
  },
  {
    category: "Account & Privacy",
    icon: "🔒",
    items: [
      {
        q: "How do I reset my password?",
        a: "On the login screen tap Forgot Password, enter your email, and we'll send a reset link. Check your spam folder if it doesn't arrive within a few minutes.",
      },
      {
        q: "How do I change my email address?",
        a: "Go to Settings → Account → Edit Profile → Email. You'll receive a verification email at the new address.",
      },
      {
        q: "How do I delete my account and data?",
        a: (
          <>
            Go to <strong>Settings → Account → Delete Account</strong> inside the app, or visit our{" "}
            <Link href="/delete-account" className="text-emerald-600 hover:underline font-medium">
              account deletion page
            </Link>{" "}
            if you no longer have app access. Your data is permanently deleted within 30 days.
          </>
        ),
      },
      {
        q: "What data does CALORAI collect?",
        a: (
          <>
            See our{" "}
            <Link href="/privacy" className="text-emerald-600 hover:underline font-medium">
              Privacy Policy
            </Link>{" "}
            for full details. We collect the health and fitness data you log, account info, and anonymised usage analytics. We never sell your data.
          </>
        ),
      },
    ],
  },
  {
    category: "Troubleshooting",
    icon: "🛠️",
    items: [
      {
        q: "The app is crashing — what should I do?",
        a: "Force-close the app and reopen it. If the problem persists, update to the latest version from the App Store / Play Store, or try uninstalling and reinstalling. Contact support if the issue continues.",
      },
      {
        q: "My data isn't syncing across devices.",
        a: "Make sure you're signed into the same account on both devices and have an active internet connection. Pull down on the Home screen to force a sync. If it still doesn't work, contact support.",
      },
      {
        q: "The barcode scanner isn't finding my food.",
        a: "Our database is large but not exhaustive. If a barcode isn't found, tap Create Custom Food to add it manually — your entry will be available for future logs.",
      },
    ],
  },
];

export default function SupportPage() {
  const [open, setOpen] = useState<string | null>(null);

  function toggle(key: string) {
    setOpen((prev) => (prev === key ? null : key));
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

      <main className="mx-auto max-w-3xl px-6 py-16 text-slate-700">
        <h1 className="mb-2 text-4xl font-bold text-slate-900">Support & FAQ</h1>
        <p className="mb-12 text-slate-500">
          Find answers to common questions below, or{" "}
          <Link href="/contact" className="text-emerald-600 hover:underline">
            contact us
          </Link>{" "}
          and we'll get back to you within 1–2 business days.
        </p>

        {/* Quick links */}
        <div className="mb-12 grid gap-4 sm:grid-cols-3">
          <QuickLink href="/contact" icon="✉️" label="Email Support" sub="1–2 business days" />
          <QuickLink href="/delete-account" icon="🗑️" label="Delete Account" sub="Permanent data removal" />
          <QuickLink href="/privacy" icon="🔒" label="Privacy Policy" sub="How we handle your data" />
        </div>

        {/* FAQ accordion */}
        <div className="space-y-10">
          {FAQS.map((cat) => (
            <div key={cat.category}>
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-900">
                <span>{cat.icon}</span> {cat.category}
              </h2>
              <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 overflow-hidden">
                {cat.items.map((item) => {
                  const key = `${cat.category}::${item.q}`;
                  const isOpen = open === key;
                  return (
                    <div key={key}>
                      <button
                        onClick={() => toggle(key)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors"
                      >
                        <span>{item.q}</span>
                        <span className={`text-slate-400 transition-transform duration-200 shrink-0 ${isOpen ? "rotate-45" : ""}`}>
                          ＋
                        </span>
                      </button>
                      {isOpen && (
                        <div className="border-t border-slate-100 bg-slate-50 px-5 py-4 text-sm leading-relaxed text-slate-600">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Still need help */}
        <div className="mt-16 rounded-2xl bg-emerald-50 border border-emerald-100 p-8 text-center">
          <h2 className="mb-2 text-lg font-semibold text-slate-900">Still need help?</h2>
          <p className="mb-6 text-sm text-slate-500">
            Our support team is happy to assist with anything not covered above.
          </p>
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="inline-block rounded-xl bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-600 transition-colors"
          >
            Email {SUPPORT_EMAIL}
          </a>
        </div>
      </main>

      <footer className="border-t border-slate-200 px-6 py-6 text-center text-sm text-slate-500">
        © 2026 CALORAI. All rights reserved.{" "}
        <Link href="/privacy" className="hover:text-slate-900 underline">Privacy</Link>
        {" · "}
        <Link href="/terms" className="hover:text-slate-900 underline">Terms</Link>
        {" · "}
        <Link href="/" className="hover:text-slate-900 underline">Back to home</Link>
      </footer>
    </div>
  );
}

function QuickLink({ href, icon, label, sub }: { href: string; icon: string; label: string; sub: string }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-4 hover:border-emerald-300 hover:bg-emerald-50 transition-colors"
    >
      <span className="text-2xl">{icon}</span>
      <div>
        <p className="text-sm font-semibold text-slate-800">{label}</p>
        <p className="text-xs text-slate-400">{sub}</p>
      </div>
    </Link>
  );
}
