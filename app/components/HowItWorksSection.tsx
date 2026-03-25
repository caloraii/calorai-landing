export default function HowItWorksSection() {
    const steps = [
      "Create your profile and set your nutrition and fitness goals.",
      "Log meals, workouts, and daily progress with a simple mobile-first flow.",
      "Stay consistent with AI insights, streaks, and milestone badges.",
    ];
  
    return (
      <section id="how-it-works" className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Simple flow. Real daily progress.
            </h2>
  
            <div className="mt-8 space-y-5">
              {steps.map((step, index) => (
                <div key={step} className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-950 text-sm font-bold text-white">
                    {index + 1}
                  </div>
                  <p className="pt-2 text-slate-700">{step}</p>
                </div>
              ))}
            </div>
          </div>
  
          <div className="rounded-[2rem] bg-white p-8 shadow-xl">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-3xl bg-emerald-50 p-5">
                <p className="text-sm font-semibold text-emerald-700">Meal Logging</p>
                <p className="mt-2 text-sm text-slate-600">
                  Breakfast, lunch, dinner, and snacks with macro tracking.
                </p>
              </div>
  
              <div className="rounded-3xl bg-cyan-50 p-5">
                <p className="text-sm font-semibold text-cyan-700">Exercise Tracking</p>
                <p className="mt-2 text-sm text-slate-600">
                  Running, walking, weights, yoga, and custom activities.
                </p>
              </div>
  
              <div className="rounded-3xl bg-amber-50 p-5">
                <p className="text-sm font-semibold text-amber-700">Daily Metrics</p>
                <p className="mt-2 text-sm text-slate-600">
                  Calories, steps, hydration, and progress over time.
                </p>
              </div>
  
              <div className="rounded-3xl bg-rose-50 p-5">
                <p className="text-sm font-semibold text-rose-700">Motivation Layer</p>
                <p className="mt-2 text-sm text-slate-600">
                  Streaks, reminders, rewards, and milestone celebrations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }