export default function CTASection() {
    return (
      <section id="download" className="py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="rounded-[2rem] bg-slate-950 px-8 py-14 text-center text-white shadow-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
              Start your journey
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to build better food and fitness habits?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-300">
              Join CALORAI and make nutrition, exercise, and healthy routines easier
              to manage every day.
            </p>
  
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href="#"
                className="rounded-2xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-white"
              >
                Download App
              </a>
              <a
                href="#"
                className="rounded-2xl border border-white/20 px-6 py-3 text-sm font-semibold text-white"
              >
                Join Waitlist
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }