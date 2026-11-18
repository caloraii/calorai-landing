/* eslint-disable @next/next/no-img-element */
import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import Link from "next/link";
import Gallery from "./_landing/Gallery";
import Mascot from "./_landing/Mascot";
import Reveal from "./_landing/Reveal";
import "./_landing/v2.css";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });

const APP_STORE_URL = "https://apps.apple.com/us/app/calorai/id6761137719";
const TITLE = "Calor AI — Your AI-powered nutrition coach";
const DESCRIPTION = "Scan meals, plan what to eat, and track your nutrition and fitness with Calor AI for iOS.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: "Calor AI",
    images: [{ url: "/og-image.png", alt: TITLE }],
    type: "website",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.png"] },
};

export const viewport: Viewport = { themeColor: "#faf9ee" };

function AppleLogo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M17.05 12.54c.03 3.27 2.87 4.36 2.9 4.37-.02.08-.45 1.55-1.49 3.07-.9 1.31-1.84 2.61-3.31 2.64-1.44.04-1.9-.85-3.55-.85-1.64 0-2.16.82-3.52.89-1.41.05-2.48-1.42-3.38-2.73-1.84-2.67-3.24-7.54-1.35-10.83.94-1.63 2.62-2.66 4.45-2.69 1.39-.03 2.7.94 3.55.94.84 0 2.43-1.16 4.11-.99.71.03 2.67.29 3.93 2.14-.1.06-2.35 1.37-2.32 4.04zM14.34 4.7c.75-.91 1.26-2.17 1.12-3.42-1.08.04-2.39.72-3.17 1.63-.7.8-1.31 2.1-1.15 3.33 1.21.09 2.45-.62 3.2-1.54z"
      />
    </svg>
  );
}

function StoreBadge() {
  return (
    <a className="badge" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
      <AppleLogo />
      <span>
        <small>Download on the</small>App Store
      </span>
    </a>
  );
}

const FEATURES = [
  ["AI Food Tracking", "Log meals in seconds with AI-powered food recognition. Get instant calorie counts and macro breakdowns."],
  ["Workout Logging", "Track every workout, activity, and movement. Log custom exercises or choose from hundreds of presets."],
  ["Hydration Tracking", "Never forget to drink enough water. Set daily goals and get reminders throughout the day."],
  ["Streaks & Badges", "Stay motivated with daily streaks, achievement badges, and milestone rewards for consistency."],
  ["Personalized Goals", "Set calorie, protein, water, and fitness targets tailored to your body, lifestyle, and goals."],
  ["Progress Analytics", "See your trends over days, weeks, and months. Visual charts make your progress easy to understand."],
  ["AI Insights", "Get personalized coaching tips from your AI nutritionist based on your daily patterns and goals."],
];

const STEPS = [
  ["01", "Set up your profile", "Tell CALORAI your goals, activity level, and dietary preferences. Get a personalized daily calorie and macro target in seconds."],
  ["02", "Log food and workouts", "Scan barcodes, snap photos, or search our database of 2M+ foods. Log runs, lifting, yoga, and more with just a few taps."],
  ["03", "Track progress and stay consistent", "Watch your streaks grow, earn badges, and review weekly analytics. Your AI coach keeps you on track every single day."],
];

export default function Home() {
  return (
    <div className={`cv2 ${dmSans.variable}`} id="top">
      <Reveal />

      <header>
        <a href="#top" className="brand">
          <img src="/v2-assets/icon.webp" alt="" width={42} height={42} />
          Calor AI
        </a>
        <nav aria-label="Main">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <a href="#screens">App screens</a>
        </nav>
        <a className="get" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
          <AppleLogo /> Get the app <b>↗</b>
        </a>
      </header>

      <main>
        <section className="hero">
          <div className="copy">
            <div className="eyebrow">
              <i /> AI FITNESS &amp; NUTRITION
            </div>
            <h1>
              <span>Your AI-powered</span>
              <em>nutrition coach</em>
              <span>in your pocket.</span>
            </h1>
            <p>Track calories, meals, workouts, water intake, streaks, and daily goals with Calor AI.</p>
            <StoreBadge />
            <div className="meta">
              <strong>
                4.8 <b>★</b>
              </strong>{" "}
              App Store rating <i /> Free to start
            </div>
          </div>
          <div className="stage">
            <div className="disc" />
            <div className="orbit" />
            <div className="shadow" />
            <Mascot name="Running" alt="Calor AI’s avocado mascot mid-stride" imgClassName="runner" lazy={false} />
            <i className="garnish citrus one" aria-hidden="true" />
            <i className="garnish leaf two" aria-hidden="true" />
            <i className="garnish berry three" aria-hidden="true" />
            <i className="garnish leaf four" aria-hidden="true" />
            <span className="annotation a1">Fiber</span>
            <span className="annotation a2">Vitamin C</span>
          </div>
        </section>

        <div className="ribbon" tabIndex={0} role="region" aria-label="Food, fitness, hydration and progress">
          <span>Food tracking</span>
          <span>Meal planning</span>
          <span>Fitness</span>
          <span>Hydration</span>
          <span>Daily progress</span>
        </div>

        <section className="story" id="features">
          <div className="scene scan">
            <div className="halo" />
            <Mascot name="Capture" alt="Calor AI mascot photographing a meal" />
            <i className="garnish leaf four" aria-hidden="true" />
          </div>
          <div className="words">
            <div className="eyebrow">SMART FOOD SCAN</div>
            <h2>
              Snap your meal.
              <br />
              <em>Know your macros.</em>
            </h2>
            <p>
              Snap a photo of your meal and let CALORAI identify it automatically — no manual searching needed. Get
              instant calorie counts and macro breakdowns.
            </p>
            <a className="inline" href="#screens">
              Explore the app screens <b>↓</b>
            </a>
          </div>
        </section>

        <section className="story meal">
          <div className="words">
            <div className="eyebrow">AI MEAL PLANNING</div>
            <h2>
              Your week,
              <br />
              <em>on the menu.</em>
            </h2>
            <p>
              Build a meal plan around your goals and food preferences. Swap a meal, save a favorite, and turn your plan
              into a grocery list.
            </p>
          </div>
          <div className="scene mix">
            <div className="halo" />
            <Mascot name="Mixing" alt="Calor AI mascot mixing a bowl" />
            <i className="garnish citrus three" aria-hidden="true" />
          </div>
        </section>

        <section className="index">
          <div>
            <div className="eyebrow">FEATURES</div>
            <h2>
              Small habits.
              <br />
              <em>Daily progress.</em>
            </h2>
            <p>Food, fitness, hydration, and habit-building in one place.</p>
          </div>
          <div className="featurelist">
            {FEATURES.map(([title, text]) => (
              <details key={title}>
                <summary>{title}</summary>
                <p>{text}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="how" className="how">
          <div className="eyebrow">HOW IT WORKS</div>
          <h2>
            Start in <em>three steps.</em>
          </h2>
          <div className="steps">
            {STEPS.map(([num, title, text]) => (
              <article key={num}>
                <small>{num}</small>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <Gallery />

        <section className="download" id="download">
          <i className="garnish citrus one" aria-hidden="true" />
          <i className="garnish leaf three" aria-hidden="true" />
          <h2>
            Start your health
            <br />
            <em>journey today.</em>
          </h2>
          <StoreBadge />
          <p>Free download · Premium $9.99/month · Cancel anytime</p>
        </section>
      </main>

      <footer>
        <a href="#top" className="brand">
          <img src="/v2-assets/icon.webp" alt="" width={42} height={42} />
          Calor AI
        </a>
        <nav aria-label="Footer">
          <div>
            <strong>Support</strong>
            <Link href="/support">Help &amp; FAQ</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <strong>Legal</strong>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
            <Link href="/delete-account">Delete Account</Link>
          </div>
        </nav>
        <small>© 2026 CALORAI. All rights reserved.</small>
      </footer>
    </div>
  );
}
