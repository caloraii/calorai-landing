import Image from "next/image";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-orange-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="CALORAI logo"
            width={42}
            height={42}
            className="rounded-2xl object-cover"
          />
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900">CALORAI</h1>
            <p className="text-xs text-slate-500">AI Fitness &amp; Nutrition</p>
          </div>
        </div>

        <nav className="hidden gap-8 md:flex">
          <a href="#features" className="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors">
            How It Works
          </a>
          <a href="#screenshots" className="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors">
            Screenshots
          </a>
          <a href="https://apps.apple.com/us/app/calorai/id6761137719" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors">
            Download
          </a>
        </nav>

        <a
          href="https://apps.apple.com/us/app/calorai/id6761137719" target="_blank" rel="noopener noreferrer"
          className="rounded-2xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
          style={{ background: "#FF9800" }}
        >
          Get the App
        </a>
      </div>
    </header>
  );
}
