import { RotateCcw, ShieldCheck } from "lucide-react";
import { BadgePill } from "@/components/badge-pill";
import { getDictionary } from "@/i18n";

const queue = [
  {
    id: "contrib-1",
    summary: "Added a first-pass basalt transport cost estimate.",
    points: 15,
    status: "Pending"
  },
  {
    id: "contrib-2",
    summary: "Reported unsupported methane biofilter winter performance claim.",
    points: 20,
    status: "Pending"
  }
];

export default function AdminPage() {
  const dict = getDictionary("en");

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-black text-ink">{dict.admin.title}</h1>
      <p className="mt-2 max-w-3xl leading-7 text-ink/65">
        Review pending contributions, validate bonuses, triage reports, and revoke
        points when evidence does not hold up.
      </p>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
          <h2 className="font-bold text-ink">{dict.admin.queue}</h2>
          <div className="mt-4 grid gap-3">
            {queue.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-ink/10 bg-paper p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <BadgePill tone="sun">+{item.points}</BadgePill>
                  <BadgePill>{item.status}</BadgePill>
                </div>
                <p className="mt-3 text-sm leading-6 text-ink/70">{item.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button className="inline-flex items-center gap-2 rounded-lg bg-moss px-3 py-2 text-sm font-semibold text-white">
                    <ShieldCheck size={15} />
                    Accept
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-lg border border-clay/30 bg-white px-3 py-2 text-sm font-semibold text-clay">
                    <RotateCcw size={15} />
                    {dict.admin.revoke}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </article>
        <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
          <h2 className="font-bold text-ink">{dict.admin.reports}</h2>
          <div className="mt-4 rounded-lg border border-clay/20 bg-clay/10 p-4 text-sm leading-6 text-ink/75">
            Reports can target ideas, references, contributions, or pasted agent
            outputs. Moderators can mark claims challenged, supported, or refuted.
          </div>
          <div className="mt-5">
            <h3 className="text-sm font-bold uppercase tracking-wide text-ink/60">
              {dict.admin.validateBonus}
            </h3>
            <p className="mt-2 text-sm leading-6 text-ink/70">
              The validation bonus is configurable with `ADMIN_VALIDATION_BONUS`.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
