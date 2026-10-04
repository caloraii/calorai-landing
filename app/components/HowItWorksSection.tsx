import Image from "next/image";

const steps = [
  {
    number: "01",
    title: "Set up your profile",
    description:
      "Tell CALORAI your goals, activity level, and dietary preferences. Get a personalized daily calorie and macro target in seconds.",
  },
  {
    number: "02",
    title: "Log food and workouts",
    description:
      "Scan barcodes, snap photos, or search our database of 2M+ foods. Log runs, lifting, yoga, and more with just a few taps.",
  },
  {
    number: "03",
    title: "Track progress and stay consistent",
    description:
      "Watch your streaks grow, earn badges, and review weekly analytics. Your AI coach keeps you on track every single day.",
  },
];

const screenshots = [
  { src: "/400x800bb.png", alt: "AI Nutrition Coach" },
  { src: "/400x800bb%20(1).png", alt: "AI Food Scan" },
  { src: "/400x800bb%20(2).png", alt: "Customize Your Workout" },
  { src: "/400x800bb%20(3).png", alt: "Log Food Smarter" },
  { src: "/400x800bb%20(4).png", alt: "Challenges" },
];

export default function HowItWorksSection() {
  return (
    <>
      {/* How it works */}
      <section id="how-it-works" className="py-20" style={{ background: "#FFF8F0" }}>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em]" style={{ color: "#FF9800" }}>
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Start seeing results in 3 simple steps
            </h2>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="rounded-3xl bg-white p-8 shadow-sm border border-orange-100">
                <div
                  className="text-4xl font-black"
                  style={{ color: "#FF9800", fontVariantNumeric: "tabular-nums" }}
                >
                  {step.number}
                </div>
                <h3 className="mt-4 text-xl font-bold text-slate-900">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Screenshots */}
      <section id="screenshots" className="overflow-hidden py-20 bg-slate-950">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em]" style={{ color: "#FF9800" }}>
              App Screenshots
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
              A beautiful experience on every screen
            </h2>
          </div>

          <div className="mt-14 flex justify-center gap-4 overflow-x-auto pb-4">
            {screenshots.map((screen, i) => (
              <div
                key={screen.alt}
                className="shrink-0 rounded-[2.5rem] border-[3px] border-slate-700 overflow-hidden shadow-2xl"
                style={{
                  width: 160,
                  
                }}
              >
                <Image
                  src={screen.src}
                  alt={screen.alt}
                  width={400}
                  height={800}
                  className="w-full h-auto"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
