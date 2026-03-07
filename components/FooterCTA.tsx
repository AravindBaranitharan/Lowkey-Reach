export default function FooterCTA() {
  return (
    <section className="clay-shell px-6 py-10 text-center sm:px-10 sm:py-14">
      <p className="text-sm font-bold uppercase tracking-[0.24em] text-clay-accent">Ready to launch</p>
      <h2 className="clay-heading mx-auto mt-3 max-w-4xl text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
        Build outreach that sounds like your best rep, every single time.
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-base font-medium leading-relaxed text-clay-muted sm:text-lg">
        Start with a free trial, import your first lead list, and ship a fully personalized sequence in minutes.
      </p>

      <div className="mx-auto mt-8 flex max-w-xl flex-col gap-4 sm:flex-row sm:justify-center">
        <button className="clay-btn-primary h-14 w-full px-8 text-base font-bold sm:w-auto">
          Start Free Trial
        </button>
        <button className="clay-btn-secondary h-14 w-full px-8 text-base font-bold sm:w-auto">
          Book Live Demo
        </button>
      </div>
    </section>
  );
}

