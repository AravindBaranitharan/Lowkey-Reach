export default function Footer() {
  return (
    <footer className="clay-shell px-6 py-8 sm:px-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="clay-heading text-2xl font-black tracking-tight">Lowkey-Reach</p>
          <p className="mt-1 text-sm font-bold text-clay-muted">
            Personal outreach infrastructure for modern teams.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm font-bold text-clay-muted">
          <a href="#" className="transition-colors hover:text-clay-accent">
            Privacy
          </a>
          <a href="#" className="transition-colors hover:text-clay-accent">
            Terms
          </a>
          <a href="#" className="transition-colors hover:text-clay-accent">
            Contact
          </a>
          <a href="#" className="transition-colors hover:text-clay-accent">
            X / Twitter
          </a>
        </div>
      </div>

      <p className="mt-6 text-xs font-bold uppercase tracking-[0.22em] text-clay-muted">
        (c) {new Date().getFullYear()} Lowkey-Reach. Built for meaningful outbound.
      </p>
    </footer>
  );
}
