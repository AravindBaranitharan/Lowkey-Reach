const navItems = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  return (
    <header className="sticky top-4 z-50 clay-shell px-4 py-4 sm:px-8 sm:py-5">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-[#A78BFA] to-[#7C3AED] shadow-clayButton" />
          <div>
            <p className="clay-heading text-lg font-black tracking-tight">Lowkey-Reach</p>
            <p className="text-xs font-bold uppercase tracking-widest text-clay-muted">Outlier-grade outreach</p>
          </div>
        </div>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              className="text-sm font-bold text-clay-muted transition-colors hover:text-clay-accent"
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#cta"
          className="clay-btn-primary inline-flex h-14 items-center justify-center px-7 text-sm font-bold tracking-wide"
        >
          Get Early Access
        </a>
      </div>
    </header>
  );
}
