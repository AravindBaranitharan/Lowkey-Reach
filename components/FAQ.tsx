const faqs = [
  {
    question: "How is Lowkey-Reach different from generic AI email tools?",
    answer:
      "Lowkey-Reach is signal-first. It maps prospect context, supports multichannel sequence planning, and captures team learnings from outcomes.",
  },
  {
    question: "Can I keep my own outreach tone?",
    answer:
      "Yes. You can lock a tone profile and approval rules so drafts stay aligned with your brand and writing style.",
  },
  {
    question: "Does it work for small teams?",
    answer:
      "Absolutely. Solo founders and small sales teams use Starter and Growth plans to send personalized outreach without heavy ops.",
  },
  {
    question: "What channels are supported?",
    answer:
      "You can design outreach across email, LinkedIn, and follow-up cadences with timeline control and response-aware branching.",
  },
];

export default function FAQ() {
  return (
    <section className="space-y-8" id="faq">
      <div className="text-center">
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-clay-accent">FAQ</p>
        <h2 className="clay-heading mt-3 text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
          Questions before you ship your first campaign.
        </h2>
      </div>

      <div className="space-y-4">
        {faqs.map((faq) => (
          <details key={faq.question} className="clay-card rounded-[24px] p-6">
            <summary className="cursor-pointer list-none pr-6 text-lg font-bold text-clay-foreground marker:content-none">
              {faq.question}
            </summary>
            <p className="mt-3 text-base font-medium leading-relaxed text-clay-muted">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

