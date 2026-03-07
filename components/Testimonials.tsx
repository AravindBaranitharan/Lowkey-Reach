const testimonials = [
  {
    quote:
      "We moved from bland cold emails to message threads that actually start conversations. Pipeline quality jumped in two weeks.",
    name: "Riya Nair",
    role: "Founder, Threadline AI",
  },
  {
    quote:
      "Lowkey-Reach gives our SDRs structure without killing their personality. It is now part of our daily outbound system.",
    name: "Marcus Lee",
    role: "Head of Growth, Orbitworks",
  },
  {
    quote:
      "The sequence analytics made it obvious which narratives resonate by persona. We now iterate with real confidence.",
    name: "Aarav Menon",
    role: "RevOps Lead, Peaklane",
  },
];

export default function Testimonials() {
  return (
    <section className="clay-anchor-offset space-y-8" id="testimonials">
      <div className="max-w-3xl space-y-3">
        <p className="clay-kicker">Testimonials</p>
        <h2 className="clay-heading text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
          Teams trust Lowkey-Reach to keep outreach human.
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <article key={testimonial.name} className="clay-card clay-card-hover p-7">
            <div className="mb-4 text-sm font-black uppercase tracking-wider text-clay-warning">Rated 5/5</div>
            <p className="text-base font-medium leading-relaxed text-clay-muted">{testimonial.quote}</p>
            <div className="mt-6">
              <p className="clay-heading text-xl font-black">{testimonial.name}</p>
              <p className="text-sm font-bold text-clay-muted">{testimonial.role}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
