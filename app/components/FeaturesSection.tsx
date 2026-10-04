const features = [
  {
    icon: "🍽️",
    title: "AI Food Tracking",
    description: "Log meals in seconds with AI-powered food recognition. Get instant calorie counts and macro breakdowns.",
    bg: "#FFF3E0",
    accent: "#E65100",
  },
  {
    icon: "📷",
    title: "Smart Food Scan",
    description: "Snap a photo of your meal and let CALORAI identify it automatically — no manual searching needed.",
    bg: "#FFF8E1",
    accent: "#F57F17",
  },
  {
    icon: "🏃",
    title: "Workout Logging",
    description: "Track every workout, activity, and movement. Log custom exercises or choose from hundreds of presets.",
    bg: "#FBE9E7",
    accent: "#BF360C",
  },
  {
    icon: "💧",
    title: "Hydration Tracking",
    description: "Never forget to drink enough water. Set daily goals and get reminders throughout the day.",
    bg: "#E3F2FD",
    accent: "#1565C0",
  },
  {
    icon: "🔥",
    title: "Streaks & Badges",
    description: "Stay motivated with daily streaks, achievement badges, and milestone rewards for consistency.",
    bg: "#FFF3E0",
    accent: "#E65100",
  },
  {
    icon: "🎯",
    title: "Personalized Goals",
    description: "Set calorie, protein, water, and fitness targets tailored to your body, lifestyle, and goals.",
    bg: "#F3E5F5",
    accent: "#6A1B9A",
  },
  {
    icon: "📊",
    title: "Progress Analytics",
    description: "See your trends over days, weeks, and months. Visual charts make your progress easy to understand.",
    bg: "#E8F5E9",
    accent: "#1B5E20",
  },
  {
    icon: "🤖",
    title: "AI Insights",
    description: "Get personalized coaching tips from your AI nutritionist based on your daily patterns and goals.",
    bg: "#E0F7FA",
    accent: "#006064",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em]" style={{ color: "#FF9800" }}>
            Features
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Everything you need to reach your goals
          </h2>
          <p className="mt-4 text-base text-slate-600">
            CALORAI combines food, fitness, hydration, progress, and habit-building
            into one beautifully simple experience.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-3xl border border-slate-100 p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              style={{ background: feature.bg }}
            >
              <div className="text-4xl">{feature.icon}</div>
              <h3 className="mt-4 text-base font-bold text-slate-900">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
