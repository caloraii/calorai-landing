import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy – CALORAI",
  description: "Privacy Policy for the CALORAI AI Fitness & Nutrition App.",
};

const EFFECTIVE_DATE = "July 26, 2026";
const CONTACT_EMAIL = "privacy@calorai.app";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <header className="border-b border-slate-200 px-6 py-4">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <Image src="/logo.jpg" alt="CALORAI logo" width={32} height={32} className="rounded-xl object-cover" />
          <span className="text-lg font-bold tracking-tight text-slate-900">CALORAI</span>
        </Link>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12 text-slate-700">
        <h1 className="mb-2 text-4xl font-bold text-slate-900">Privacy Policy</h1>
        <p className="mb-10 text-sm text-slate-500">Effective Date: {EFFECTIVE_DATE}</p>

        <p className="mb-8 leading-relaxed">
          Welcome to CALORAI ("we," "us," or "our"). This Privacy Policy explains how we collect,
          use, disclose, and safeguard your information when you use the CALORAI mobile application
          and any associated services (collectively, the "App"). Please read this policy carefully.
          By using the App you agree to the practices described here.
        </p>

        <Section title="1. Information We Collect">
          <SubSection title="1.1 Information You Provide">
            <ul className="ml-6 list-disc space-y-1">
              <li>Account details: name, email address, and password when you register.</li>
              <li>Profile data: age, sex, height, weight, and fitness goals you enter to personalise your experience.</li>
              <li>Health &amp; fitness data: meals, calorie logs, macro targets, water intake, workout records, and daily goals you log in the App.</li>
              <li>Communications: messages you send us via support channels.</li>
            </ul>
          </SubSection>
          <SubSection title="1.2 Information Collected Automatically">
            <ul className="ml-6 list-disc space-y-1">
              <li>Device information: device model, operating system version, unique device identifiers, and app version.</li>
              <li>Usage data: features accessed, screens viewed, session duration, and crash reports.</li>
              <li>IP address and general location (country/region level) for analytics and fraud prevention.</li>
            </ul>
          </SubSection>
          <SubSection title="1.3 Health Data from Apple HealthKit / Google Health Connect">
            <p>
              With your explicit permission, the App may read from or write to Apple HealthKit or
              Google Health Connect (e.g., steps, active calories, body weight). We use this data
              solely to provide features you request within the App. We do not share HealthKit or
              Health Connect data with advertisers or use it for advertising purposes.
            </p>
          </SubSection>
        </Section>

        <Section title="2. How We Use Your Information">
          <ul className="ml-6 list-disc space-y-1">
            <li>Provide, operate, and improve the App and its AI-powered features.</li>
            <li>Personalise calorie targets, meal recommendations, and fitness insights.</li>
            <li>Authenticate your account and keep it secure.</li>
            <li>Send transactional emails (account verification, password reset).</li>
            <li>Analyse usage trends to fix bugs and improve performance.</li>
            <li>Comply with legal obligations.</li>
          </ul>
          <p className="mt-3">
            We do <strong>not</strong> sell your personal data or health data to third parties.
            We do not use health data for advertising or marketing purposes.
          </p>
        </Section>

        <Section title="3. Sharing Your Information">
          <p className="mb-3">We may share information with:</p>
          <ul className="ml-6 list-disc space-y-2">
            <li>
              <strong>Service providers</strong> — third-party vendors who help us operate the App
              (e.g., cloud hosting, analytics, crash reporting) under strict confidentiality
              obligations.
            </li>
            <li>
              <strong>Legal requirements</strong> — when required by law, court order, or
              government authority, or to protect the rights and safety of users or the public.
            </li>
            <li>
              <strong>Business transfers</strong> — in connection with a merger, acquisition, or
              sale of assets, with appropriate notice to you.
            </li>
          </ul>
        </Section>

        <Section title="4. Data Retention">
          <p>
            We retain your personal data for as long as your account is active or as needed to
            provide the App. You may delete your account at any time from the App settings, which
            will delete your personal data within 30 days, except where we are required to retain
            it for legal purposes.
          </p>
        </Section>

        <Section title="5. Data Security">
          <p>
            We use industry-standard encryption (TLS in transit, AES-256 at rest) and access
            controls to protect your data. However, no method of transmission over the internet is
            100% secure. If you believe your account has been compromised, contact us immediately.
          </p>
        </Section>

        <Section title="6. Your Rights and Choices">
          <ul className="ml-6 list-disc space-y-2">
            <li>
              <strong>Access &amp; correction</strong> — view and update your profile data at any
              time within the App.
            </li>
            <li>
              <strong>Data deletion</strong> — delete your account and associated data from
              Settings → Account → Delete Account.
            </li>
            <li>
              <strong>Health permissions</strong> — revoke HealthKit or Health Connect access at
              any time through your device's system settings.
            </li>
            <li>
              <strong>Marketing emails</strong> — opt out via the unsubscribe link in any
              marketing email.
            </li>
            <li>
              <strong>GDPR / CCPA</strong> — if you are a resident of the EEA, UK, or California,
              you have additional rights to data portability, restriction of processing, and to
              lodge a complaint with your local supervisory authority. Contact us to exercise these
              rights.
            </li>
          </ul>
        </Section>

        <Section title="7. Children's Privacy">
          <p>
            The App is not directed to children under 13 (or under 16 in the EEA). We do not
            knowingly collect personal information from children. If you believe a child has
            provided us with their data, please contact us and we will delete it promptly.
          </p>
        </Section>

        <Section title="8. Third-Party Services">
          <p>
            The App may integrate with third-party services (e.g., Apple Health, Google Health
            Connect, payment processors). Those services have their own privacy policies and we
            are not responsible for their practices. We encourage you to review them.
          </p>
        </Section>

        <Section title="9. International Data Transfers">
          <p>
            Your information may be transferred to and processed in countries other than your own.
            We ensure appropriate safeguards are in place (e.g., Standard Contractual Clauses)
            where required by applicable law.
          </p>
        </Section>

        <Section title="10. Changes to This Policy">
          <p>
            We may update this Privacy Policy from time to time. We will notify you of material
            changes by updating the effective date above and, where appropriate, by sending an
            in-app or email notification. Continued use of the App after changes take effect
            constitutes your acceptance of the updated policy.
          </p>
        </Section>

        <Section title="11. Contact Us">
          <p>
            If you have questions or requests regarding this Privacy Policy, please contact us at:
          </p>
          <address className="mt-3 not-italic">
            <strong>CALORAI</strong>
            <br />
            Email:{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-emerald-600 hover:underline">
              {CONTACT_EMAIL}
            </a>
          </address>
        </Section>
      </main>

      <footer className="border-t border-slate-200 px-6 py-6 text-center text-sm text-slate-500">
        © 2026 CALORAI. All rights reserved.{" "}
        <Link href="/" className="hover:text-slate-900 underline">
          Back to home
        </Link>
      </footer>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="mb-4 text-xl font-semibold text-slate-900">{title}</h2>
      <div className="leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-3">
      <h3 className="mb-2 font-medium text-slate-800">{title}</h3>
      {children}
    </div>
  );
}
