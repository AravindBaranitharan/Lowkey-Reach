const brands = ["Acme Labs", "Northlane", "SignalOps", "Flowmark", "Senda", "Orbitly"];

export default function TrustStrip() {
  return (
    <section className="clay-shell px-6 py-8 sm:px-10 sm:py-10">
      <p className="text-center text-xs font-bold uppercase tracking-[0.22em] text-clay-muted">
        Trusted by high-velocity teams
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {brands.map((brand) => (
          <div
            key={brand}
            className="clay-card clay-card-hover flex items-center justify-center rounded-[24px] px-4 py-5"
          >
            <span className="clay-heading text-base font-extrabold text-clay-muted">{brand}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

