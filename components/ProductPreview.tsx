import Image from "next/image";

const checks = [
  "Auto-generate angle options from your lead signals",
  "Approve drafts with one-click voice and compliance checks",
  "Send multichannel sequence with reply-aware branching",
  "Learn from campaign outcomes inside one analytics loop",
];

export default function ProductPreview() {
  return (
    <section className="clay-anchor-offset clay-shell p-6 sm:p-10" id="product-preview">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div className="space-y-5">
          <p className="clay-kicker">Product preview</p>
          <h2 className="clay-heading text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
            Built for fast teams that still care about message quality.
          </h2>

          <div className="space-y-3">
            {checks.map((item, index) => (
              <div key={item} className="clay-card flex items-start gap-3 p-4">
                <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#34D399] to-[#10B981] text-xs font-black text-white shadow-clayButton">
                  {index + 1}
                </div>
                <p className="text-base font-medium leading-relaxed text-clay-muted">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="clay-card p-4 sm:p-6">
          <Image
            src="/images/insight-flow.svg"
            alt="Sequence analytics and signal flow"
            width={860}
            height={620}
            className="h-auto w-full rounded-[24px]"
          />
        </div>
      </div>
    </section>
  );
}
