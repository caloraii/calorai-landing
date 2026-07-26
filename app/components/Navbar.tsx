import Image from "next/image";

export default function Navbar() {
    return (
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.jpg"
              alt="CALORAI logo"
              width={40}
              height={40}
              className="rounded-2xl object-cover"
            />
            <div>
              <h1 className="text-lg font-bold tracking-tight">CALORAI</h1>
              <p className="text-xs text-slate-500">AI Fitness & Nutrition</p>
            </div>
          </div>
  
          <nav className="hidden gap-8 md:flex">
            <a href="#features" className="text-sm font-medium text-slate-600 hover:text-slate-950">
              Features
            </a>
            <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-slate-950">
              How It Works
            </a>
            <a href="#download" className="text-sm font-medium text-slate-600 hover:text-slate-950">
              Download
            </a>
          </nav>
  
          <a
            href="#download"
            className="rounded-2xl bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white"
          >
            Get Started
          </a>
        </div>
      </header>
    );
  }