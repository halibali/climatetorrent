import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { BadgePill } from "@/components/badge-pill";
import { quests } from "@/lib/sample-data";

export function QuestBoard() {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {quests.map((quest) => (
        <article
          key={quest.id}
          className="rounded-lg border border-ink/10 bg-white p-4 shadow-sm"
        >
          <div className="flex items-center justify-between gap-2">
            <BadgePill tone="sun">+{quest.reward}</BadgePill>
            <Sparkles size={18} className="text-sun" />
          </div>
          <h3 className="mt-3 font-bold text-ink">{quest.title}</h3>
          <p className="mt-2 text-sm text-ink/65">{quest.type}</p>
          <Link
            href={`/ideas/${quest.ideaSlug}/tasks`}
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-reef hover:text-moss"
          >
            Pick quest
            <ArrowRight size={15} />
          </Link>
        </article>
      ))}
    </div>
  );
}
