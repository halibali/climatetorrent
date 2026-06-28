import { BadgePill } from "@/components/badge-pill";
import { getDictionary } from "@/i18n";

export default function AboutPage() {
  const dict = getDictionary("en");

  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-black text-ink">{dict.about.title}</h1>
      <p className="mt-3 text-lg leading-8 text-ink/70">{dict.about.body}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        <BadgePill tone="moss">Open source</BadgePill>
        <BadgePill tone="reef">PostgreSQL</BadgePill>
        <BadgePill tone="sun">Docker Compose</BadgePill>
        <BadgePill tone="clay">No uploads in MVP</BadgePill>
      </div>
      <div className="mt-8 grid gap-5">
        <section className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
          <h2 className="font-bold text-ink">What belongs here</h2>
          <p className="mt-2 leading-7 text-ink/70">
            Greenhouse-gas extraction, removal, storage, cost models, safety
            analysis, prototype plans, test protocols, red-team critique, and
            reproducibility work.
          </p>
        </section>
        <section className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
          <h2 className="font-bold text-ink">What does not belong here</h2>
          <p className="mt-2 leading-7 text-ink/70">
            General activism, deforestation campaigns, overfishing campaigns,
            lifestyle-change campaigns, and politics.
          </p>
        </section>
      </div>
    </section>
  );
}
