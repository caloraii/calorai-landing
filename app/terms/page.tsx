import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service – CALORAI",
  description: "Terms of Service for the CALORAI AI Fitness & Nutrition App.",
};

const EFFECTIVE_DATE = "July 26, 2026";
const CONTACT_EMAIL = "support@calorai.app";

export default function TermsPage() {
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
        <h1 className="mb-2 text-4xl font-bold text-slate-900">Terms of Service</h1>
        <p className="mb-10 text-sm text-slate-500">Effective Date: {EFFECTIVE_DATE}</p>

        <p className="mb-8 leading-relaxed">
          These Terms of Service ("Terms") govern your access to and use of the CALORAI mobile
          application and related services (collectively, the "App") provided by CALORAI ("we,"
          "us," or "our"). By downloading, installing, or using the App you agree to be bound by
          these Terms. If you do not agree, do not use the App.
        </p>

        <Section title="1. Eligibility">
          <p>
            You must be at least 13 years old (or 16 in the EEA) to use the App. By using the
            App you represent that you meet this requirement and that you have the legal capacity
            to enter into these Terms.
          </p>
        </Section>

        <Section title="2. Account Registration">
          <p>
            You may need to create an account to access certain features. You are responsible for
            maintaining the confidentiality of your credentials and for all activity that occurs
            under your account. Notify us immediately at{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-emerald-600 hover:underline">
              {CONTACT_EMAIL}
            </a>{" "}
            if you suspect unauthorised access.
          </p>
        </Section>

        <Section title="3. License to Use the App">
          <p>
            Subject to these Terms, we grant you a limited, non-exclusive, non-transferable,
            revocable licence to install and use the App on devices you own or control, solely
            for your personal, non-commercial purposes. You may not copy, modify, distribute,
            sell, or reverse-engineer any part of the App.
          </p>
        </Section>

        <Section title="4. Subscriptions and Payments">
          <ul className="ml-6 list-disc space-y-2">
            <li>
              The App may offer free and paid (subscription) tiers. Subscription fees are charged
              through the Apple App Store or Google Play Store in accordance with their billing
              policies.
            </li>
            <li>
              Subscriptions automatically renew unless cancelled at least 24 hours before the end
              of the current period. Manage or cancel your subscription in your App Store or
              Google Play account settings.
            </li>
            <li>
              We do not offer refunds except where required by applicable law or the relevant
              platform's refund policy.
            </li>
          </ul>
        </Section>

        <Section title="5. Health Disclaimer">
          <p>
            CALORAI provides general wellness and nutrition information for informational purposes
            only. The App is <strong>not</strong> a medical device and does not provide medical
            advice, diagnosis, or treatment. Always consult a qualified healthcare professional
            before starting a new diet, exercise programme, or making changes to your health
            routine. Do not disregard professional medical advice based on information provided
            by the App.
          </p>
        </Section>

        <Section title="6. User Content">
          <p>
            You retain ownership of content you input into the App (e.g., food logs, notes). By
            submitting content, you grant us a limited licence to use that content solely to
            provide and improve the App's features. You are responsible for ensuring your content
            does not violate any third-party rights or applicable law.
          </p>
        </Section>

        <Section title="7. Prohibited Conduct">
          <p className="mb-3">You agree not to:</p>
          <ul className="ml-6 list-disc space-y-1">
            <li>Use the App for any unlawful purpose or in violation of these Terms.</li>
            <li>Attempt to gain unauthorised access to any part of the App or its servers.</li>
            <li>Interfere with or disrupt the integrity or performance of the App.</li>
            <li>Scrape, harvest, or collect data from the App without our written consent.</li>
            <li>Impersonate any person or entity or misrepresent your affiliation with any person or entity.</li>
          </ul>
        </Section>

        <Section title="8. Intellectual Property">
          <p>
            All content, features, and functionality of the App — including but not limited to
            text, graphics, logos, icons, and software — are owned by CALORAI or its licensors
            and are protected by intellectual property laws. Nothing in these Terms grants you
            rights in our intellectual property other than the limited licence in Section 3.
          </p>
        </Section>

        <Section title="9. Third-Party Services">
          <p>
            The App may integrate with or link to third-party services (e.g., Apple Health,
            Google Health Connect). Those services are governed by their own terms and privacy
            policies. We are not responsible for the content or practices of third-party services.
          </p>
        </Section>

        <Section title="10. Disclaimer of Warranties">
          <p>
            The App is provided "as is" and "as available" without warranties of any kind, express
            or implied, including but not limited to warranties of merchantability, fitness for a
            particular purpose, and non-infringement. We do not warrant that the App will be
            uninterrupted, error-free, or free of viruses or other harmful components.
          </p>
        </Section>

        <Section title="11. Limitation of Liability">
          <p>
            To the fullest extent permitted by applicable law, CALORAI and its officers,
            directors, employees, and agents will not be liable for any indirect, incidental,
            special, consequential, or punitive damages arising out of or relating to your use of
            the App, even if we have been advised of the possibility of such damages. Our total
            liability to you for any claim arising from these Terms or the App will not exceed the
            amount you paid us in the 12 months preceding the claim, or USD $10, whichever is
            greater.
          </p>
        </Section>

        <Section title="12. Indemnification">
          <p>
            You agree to indemnify and hold harmless CALORAI and its affiliates from any claims,
            losses, liabilities, damages, and expenses (including reasonable legal fees) arising
            out of your use of the App, your User Content, or your violation of these Terms.
          </p>
        </Section>

        <Section title="13. Termination">
          <p>
            We reserve the right to suspend or terminate your account at any time for violation of
            these Terms or for any other reason at our sole discretion, with or without notice.
            You may stop using the App and delete your account at any time. Sections 5, 8, 10,
            11, 12, and 14 survive termination.
          </p>
        </Section>

        <Section title="14. Governing Law and Disputes">
          <p>
            These Terms are governed by the laws of the United Arab Emirates (UAE), without regard
            to conflict of law principles. Any dispute arising from these Terms will be resolved by
            binding arbitration in Dubai, UAE, except that either party may seek injunctive relief
            in a court of competent jurisdiction. If you are a consumer in a jurisdiction that does
            not permit mandatory arbitration, local consumer protection laws may apply.
          </p>
        </Section>

        <Section title="15. Changes to These Terms">
          <p>
            We may update these Terms from time to time. We will notify you of material changes
            by updating the effective date above and, where appropriate, by in-app or email
            notification. Continued use of the App after changes take effect constitutes your
            acceptance of the updated Terms.
          </p>
        </Section>

        <Section title="16. Contact Us">
          <p>
            Questions about these Terms? Reach us at:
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
