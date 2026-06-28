import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BadgePill } from "@/components/badge-pill";
import { QuestBoard } from "@/components/quest-board";
import { getDictionary } from "@/i18n";
import { ideas } from "@/lib/sample-data";

export default function QuestsPage() {
  const dict = getDictionary("en");

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-black text-ink">{dict.landing.questBoard}</h1>
      <p className="mt-2 max-w-3xl leading-7 text-ink/65">
        Pick concrete work that moves an idea toward evidence, risk review, cost,
        prototype planning, or reproducibility.
      </p>
      <div className="mt-6">
        <QuestBoard />
      </div>
      <div className="mt-10">
        <h2 className="text-xl font-black text-ink">Ideas needing help</h2>
        <div className="mt-4 grid gap-3">
          {ideas.map((idea) => (
            <article
              key={idea.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-ink/10 bg-white p-4 shadow-sm"
            >
              <div>
                <h3 className="font-bold text-ink">{idea.title}</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {idea.needs.map((need) => (
                    <BadgePill key={need}>{need}</BadgePill>
                  ))}
                </div>
              </div>
              <Link
                href={`/ideas/${idea.slug}/tasks`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-reef hover:text-moss"
              >
                Open tasks
                <ArrowRight size={15} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
