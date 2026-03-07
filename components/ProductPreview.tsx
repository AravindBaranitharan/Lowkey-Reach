import Image from "next/image";

const checks = [
  "Auto-generate angle options from your lead signals",
  "Approve drafts with one-click voice and compliance checks",
  "Send multichannel sequence with reply-aware branching",
  "Learn from campaign outcomes inside one analytics loop",
];

export default function ProductPreview() {
  return (
    <section className="clay-shell p-6 sm:p-10">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div className="space-y-5">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-clay-accent">Product preview</p>
          <h2 className="clay-heading text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
            Built for fast teams that still care about message quality.
          </h2>

          <div className="space-y-3">
            {checks.map((item) => (
              <div key={item} className="clay-card flex items-start gap-3 p-4">
                <div className="mt-1 h-6 w-6 rounded-full bg-gradient-to-br from-[#34D399] to-[#10B981] shadow-clayButton" />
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

