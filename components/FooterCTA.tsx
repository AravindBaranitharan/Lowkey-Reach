export default function FooterCTA() {
  return (
    <section className="clay-anchor-offset clay-shell px-6 py-10 text-center sm:px-10 sm:py-14" id="cta">
      <p className="clay-kicker">Ready to launch</p>
      <h2 className="clay-heading mx-auto mt-3 max-w-4xl text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
        Build outreach that sounds like your best rep, every single time.
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-base font-medium leading-relaxed text-clay-muted sm:text-lg">
        Start with a free trial, import your first lead list, and ship a fully personalized sequence in minutes.
      </p>

      <div className="mx-auto mt-8 max-w-2xl rounded-[28px] bg-white/70 p-3 shadow-clayCard">
        <div className="flex flex-col gap-3 sm:flex-row">
          <input aria-label="Work email" type="email" className="clay-input h-14 w-full px-5 text-base font-medium" placeholder="Enter work email" />
          <button className="clay-btn-primary h-14 px-8 text-base font-bold">Join Early Access</button>
        </div>
      </div>

      <div className="mx-auto mt-6 flex max-w-xl flex-col gap-4 sm:flex-row sm:justify-center">
        <button className="clay-btn-secondary h-14 w-full px-8 text-base font-bold sm:w-auto">
          Book Live Demo
        </button>
      </div>
    </section>
  );
}

