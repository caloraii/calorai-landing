import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-amber-50">
      {/* Background blob */}
      <div
        className="pointer-events-none absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full opacity-20 blur-3xl"
        style={{ background: "#FF9800" }}
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
        {/* Left: Text */}
        <div>
          <div
            className="inline-flex rounded-full border px-4 py-2 text-sm font-medium shadow-sm"
            style={{ borderColor: "#FFE0B2", background: "#FFF8F0", color: "#E65100" }}
          >
            🤖 Powered by AI — track smarter, not harder
          </div>

          <h2 className="mt-6 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Your AI-powered<br />
            <span style={{ color: "#FF9800" }}>nutrition coach</span>{" "}
            in your pocket.
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            CALORAI tracks calories, meals, workouts, water intake, streaks, and daily
            goals — all in one beautifully simple app.
          </p>

          {/* App Store button */}
          <div className="mt-8">
            <a
              href="https://apps.apple.com/us/app/calorai/id6761137719"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block transition-opacity hover:opacity-85"
            >
              {/* Official Apple App Store Badge */}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 119.66 40" width="180" height="60" role="img" aria-label="Download on the App Store">
                <rect width="119.66" height="40" rx="5" ry="5" fill="#000"/>
                <path d="M24.77 20.1a4.87 4.87 0 0 1 2.32-4.09 5 5 0 0 0-3.93-2.12c-1.65-.17-3.26 1-4.1 1s-2.16-1-3.56-1a5.24 5.24 0 0 0-4.41 2.69c-1.9 3.29-.49 8.12 1.34 10.78.91 1.3 1.97 2.75 3.36 2.7s1.88-.87 3.53-.87 2.11.87 3.54.84 2.38-1.31 3.26-2.62a10.76 10.76 0 0 0 1.49-3 4.71 4.71 0 0 1-2.84-4.31z" fill="#fff"/>
                <path d="M22.03 12.21a4.8 4.8 0 0 0 1.1-3.44 4.88 4.88 0 0 0-3.16 1.64 4.56 4.56 0 0 0-1.13 3.31 4.04 4.04 0 0 0 3.19-1.51z" fill="#fff"/>
                <path d="M42.3 27.14h-4.73l-1.14 3.36h-2l4.48-12.41h2.08l4.48 12.41h-2.06zm-4.23-1.55h3.73l-1.84-5.42h-.05zM55.16 25.97c0 2.81-1.5 4.61-3.77 4.61a3.06 3.06 0 0 1-2.84-1.58h-.04v4.48H46.6V21.44h1.84v1.5h.03a3.2 3.2 0 0 1 2.87-1.59c2.3 0 3.82 1.81 3.82 4.62zm-1.94 0c0-1.83-.95-3.03-2.38-3.03s-2.36 1.23-2.36 3.03.95 3.04 2.36 3.04 2.38-1.19 2.38-3.04zM65.1 25.97c0 2.81-1.5 4.61-3.77 4.61a3.06 3.06 0 0 1-2.84-1.58h-.04v4.48h-1.91V21.44h1.84v1.5h.03a3.2 3.2 0 0 1 2.87-1.59c2.3 0 3.82 1.81 3.82 4.62zm-1.94 0c0-1.83-.95-3.03-2.38-3.03s-2.36 1.23-2.36 3.03.95 3.04 2.36 3.04 2.38-1.19 2.38-3.04zM71.71 27.03c.14 1.23 1.34 2.04 2.97 2.04 1.57 0 2.7-.81 2.7-1.92 0-.96-.68-1.54-2.28-1.93l-1.6-.39c-2.28-.55-3.33-1.61-3.33-3.33 0-2.13 1.86-3.6 4.5-3.6 2.61 0 4.41 1.47 4.47 3.6h-1.93c-.12-1.24-1.14-1.99-2.57-1.99s-2.45.76-2.45 1.86c0 .88.65 1.4 2.24 1.79l1.36.34c2.55.6 3.6 1.62 3.6 3.43 0 2.31-1.84 3.77-4.77 3.77-2.74 0-4.59-1.41-4.71-3.65zM83.68 19.3v2.14h1.76v1.51h-1.76v4.98c0 .79.35 1.16 1.12 1.16a5.9 5.9 0 0 0 .63-.05v1.5a5.27 5.27 0 0 1-1.06.09c-1.88 0-2.62-.71-2.62-2.5V22.95h-1.35v-1.51h1.35V19.3zM86.4 25.97c0-2.85 1.68-4.64 4.3-4.64s4.3 1.79 4.3 4.64-1.66 4.64-4.3 4.64-4.3-1.78-4.3-4.64zm6.68 0c0-1.96-.9-3.11-2.38-3.11s-2.38 1.16-2.38 3.11.89 3.12 2.38 3.12 2.38-1.15 2.38-3.12zM96.38 21.44h1.82v1.54h.04a2.21 2.21 0 0 1 2.23-1.63 2.9 2.9 0 0 1 .64.07v1.79a2.63 2.63 0 0 0-.84-.11 1.92 1.92 0 0 0-1.98 2.13v5.27h-1.91zM109.73 27.86c-.26 1.69-1.91 2.85-4.02 2.85-2.72 0-4.4-1.82-4.4-4.65s1.7-4.72 4.33-4.72c2.59 0 4.22 1.77 4.22 4.52v.64h-6.62v.11a2.44 2.44 0 0 0 2.52 2.65 2.12 2.12 0 0 0 2.16-1.4zm-6.48-2.74h4.7a2.26 2.26 0 0 0-2.31-2.39 2.38 2.38 0 0 0-2.39 2.39z" fill="#fff"/>
                <path d="M37.83 8.73a2.65 2.65 0 0 1 2.82 2.97c0 1.91-1.03 3.01-2.82 3.01h-2.17V8.73zm-1.24 5.12h1.13a1.88 1.88 0 0 0 1.98-2.14 1.87 1.87 0 0 0-1.98-2.12h-1.13zM41.6 12.44a2.13 2.13 0 1 1 4.25 0 2.13 2.13 0 1 1-4.25 0zm3.33 0c0-.98-.44-1.55-1.21-1.55s-1.2.57-1.2 1.55.43 1.55 1.2 1.55 1.21-.56 1.21-1.55zM51.54 14.71h-.93l-.94-3.35h-.07l-.93 3.35h-.92l-1.26-4.55h.91l.82 3.48h.07l.93-3.48h.86l.93 3.48h.07l.81-3.48h.9zM53.73 10.16h.87v.72h.07a1.37 1.37 0 0 1 1.37-.81 1.49 1.49 0 0 1 1.58 1.7v2.94h-.91v-2.71c0-.74-.32-1.1-.99-1.1a1.05 1.05 0 0 0-1.08 1.16v2.65h-.91zM59.09 8.44h.91v6.27h-.91zM61.22 12.44a2.13 2.13 0 1 1 4.25 0 2.13 2.13 0 1 1-4.25 0zm3.33 0c0-.98-.44-1.55-1.21-1.55s-1.2.57-1.2 1.55.43 1.55 1.2 1.55 1.21-.56 1.21-1.55zM66.4 13.43c0-.83.62-1.31 1.72-1.37l1.25-.07v-.4c0-.49-.32-.76-.94-.76-.51 0-.86.19-.96.52h-.88c.09-.79.83-1.3 1.88-1.3 1.16 0 1.81.58 1.81 1.54v3.12h-.88v-.64h-.07a1.56 1.56 0 0 1-1.39.72 1.4 1.4 0 0 1-1.54-1.36zm2.97-.4v-.38l-1.13.07c-.63.04-.92.26-.92.67s.36.65.85.65a1.08 1.08 0 0 0 1.2-.99zM71.3 12.44c0-1.44.74-2.35 1.89-2.35a1.5 1.5 0 0 1 1.4.8h.07V8.44h.91v6.27h-.87v-.72h-.07a1.58 1.58 0 0 1-1.44.8c-1.16 0-1.89-.91-1.89-2.35zm.94 0c0 .96.45 1.54 1.2 1.54s1.22-.59 1.22-1.54-.46-1.54-1.22-1.54-1.2.59-1.2 1.54zM79.23 12.44a2.13 2.13 0 1 1 4.25 0 2.13 2.13 0 1 1-4.25 0zm3.33 0c0-.98-.44-1.55-1.21-1.55s-1.2.57-1.2 1.55.43 1.55 1.2 1.55 1.21-.56 1.21-1.55zM84.6 10.16h.87v.72h.07a1.37 1.37 0 0 1 1.37-.81 1.49 1.49 0 0 1 1.58 1.7v2.94h-.91v-2.71c0-.74-.32-1.1-.99-1.1a1.05 1.05 0 0 0-1.08 1.16v2.65h-.91z" fill="#fff"/>
              </svg>
            </a>
          </div>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-3 gap-4">
            {[
              { num: "1K+", label: "Active users" },
              { num: "4.8★", label: "App Store rating" },
              { num: "Free", label: "to start" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm">
                <p className="text-xl font-black" style={{ color: "#FF9800" }}>{stat.num}</p>
                <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Phone screenshots */}
        <div className="relative mx-auto flex justify-center gap-4">
          <div className="flex gap-4 items-center">
            <div className="hidden sm:block rounded-[2.5rem] border-[3px] border-slate-800 bg-slate-900 shadow-2xl overflow-hidden w-[170px]" style={{ transform: "rotate(-6deg) translateY(16px)" }}>
              <Image src="/400x800bb%20(1).png" alt="AI Food Scan" width={400} height={800} className="w-full h-auto" />
            </div>
            <div className="rounded-[2.5rem] border-[3px] border-slate-800 bg-slate-900 shadow-2xl overflow-hidden w-[200px] z-20">
              <Image src="/400x800bb.png" alt="AI Nutrition Coach" width={400} height={800} className="w-full h-auto" />
            </div>
            <div className="hidden sm:block rounded-[2.5rem] border-[3px] border-slate-800 bg-slate-900 shadow-2xl overflow-hidden w-[170px]" style={{ transform: "rotate(6deg) translateY(16px)" }}>
              <Image src="/400x800bb%20(2).png" alt="Workout Tracking" width={400} height={800} className="w-full h-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
