export default function HeroSection() {
    return (
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div>
            <div className="inline-flex rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm">
              Build better habits with AI
            </div>
  
            <h2 className="mt-6 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Track food, workouts, and daily habits in one smart app.
            </h2>
  
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              CALORAI helps users monitor calories, nutrition, exercise, water intake,
              streaks, and goal progress with an easy and modern experience.
            </p>
  
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#download"
                className="rounded-2xl bg-slate-950 px-6 py-3 text-center text-sm font-semibold text-white shadow-lg"
              >
                Start Free
              </a>
  
              <a
                href="#features"
                className="rounded-2xl border border-slate-300 bg-white px-6 py-3 text-center text-sm font-semibold text-slate-800"
              >
                Explore Features
              </a>
            </div>
  
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-lg font-bold">Calories</p>
                <p className="text-xs text-slate-500">Easy daily tracking</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-lg font-bold">Workouts</p>
                <p className="text-xs text-slate-500">Activity logging</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-lg font-bold">Streaks</p>
                <p className="text-xs text-slate-500">Stay motivated</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-lg font-bold">Goals</p>
                <p className="text-xs text-slate-500">Healthy progress</p>
              </div>
            </div>
          </div>
  
          <div className="mx-auto w-full max-w-md rounded-[2rem] border border-slate-200 bg-white p-4 shadow-2xl">
            <div className="rounded-[1.5rem] bg-slate-950 p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-emerald-300">Today</p>
                  <h3 className="mt-1 text-3xl font-bold">1,842 kcal</h3>
                </div>
                <div className="rounded-2xl bg-emerald-500/20 px-3 py-2 text-sm font-semibold text-emerald-300">
                  Good Progress
                </div>
              </div>
  
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs text-slate-300">Protein</p>
                  <p className="mt-2 text-xl font-bold">112g</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs text-slate-300">Water</p>
                  <p className="mt-2 text-xl font-bold">2.4L</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs text-slate-300">Steps</p>
                  <p className="mt-2 text-xl font-bold">8,420</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs text-slate-300">Streak</p>
                  <p className="mt-2 text-xl font-bold">14 days 🔥</p>
                </div>
              </div>
  
              <div className="mt-6 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 p-4 text-slate-950">
                <p className="text-sm font-semibold">AI Insight</p>
                <p className="mt-1 text-sm leading-6">
                  You are close to your protein target. Add one healthy snack to finish strong today.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }