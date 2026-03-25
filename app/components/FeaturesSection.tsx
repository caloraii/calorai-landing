const features = [
    {
      title: "AI Food Tracking",
      description:
        "Log meals faster with smart nutrition support and calorie insights.",
      icon: "🍽️",
    },
    {
      title: "Workout Logging",
      description:
        "Track workouts, activity, movement, and calories burned in one place.",
      icon: "🏃",
    },
    {
      title: "Streaks & Badges",
      description:
        "Keep users motivated with daily streaks and achievement rewards.",
      icon: "🔥",
    },
    {
      title: "Daily Goals",
      description:
        "Set calorie, protein, water, and fitness targets based on your routine.",
      icon: "🎯",
    },
  ];
  
  export default function FeaturesSection() {
    return (
      <section id="features" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">
            Features
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Everything needed for daily fitness consistency
          </h2>
          <p className="mt-4 text-slate-600">
            CALORAI combines fitness, food, hydration, progress, and habit building
            into a simple app experience.
          </p>
        </div>
  
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="text-3xl">{feature.icon}</div>
              <h3 className="mt-4 text-xl font-bold">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    );
  }