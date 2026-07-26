export default function Footer() {
    return (
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-center text-sm text-slate-500 lg:flex-row lg:px-8">
          <p>© 2026 CALORAI. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="/privacy" className="hover:text-slate-900">
              Privacy
            </a>
            <a href="/terms" className="hover:text-slate-900">
              Terms
            </a>
            <a href="/support" className="hover:text-slate-900">
              Support
            </a>
            <a href="/contact" className="hover:text-slate-900">
              Contact
            </a>
          </div>
        </div>
      </footer>
    );
  }