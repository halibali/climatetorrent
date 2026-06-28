import Link from "next/link";
import { ArrowRight, ExternalLink, Film } from "lucide-react";
import { BadgePill } from "@/components/badge-pill";
import { MaturityBar } from "@/components/maturity-bar";
import type { IdeaRecord } from "@/lib/sample-data";

type IdeaCardProps = {
  idea: IdeaRecord;
};

export function IdeaCard({ idea }: IdeaCardProps) {
  return (
    <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="max-w-2xl">
          <div className="mb-3 flex flex-wrap gap-2">
            <BadgePill tone="reef">{idea.targetGas}</BadgePill>
            <BadgePill tone="moss">{idea.mechanismType}</BadgePill>
            <BadgePill tone="sun">{idea.impactScore} impact</BadgePill>
          </div>
          <h2 className="text-xl font-bold text-ink">{idea.title}</h2>
          <p className="mt-2 text-base leading-7 text-ink/80">
            {idea.plainLanguagePitch}
          </p>
          <p className="mt-2 text-sm leading-6 text-ink/60">{idea.shortSummary}</p>
        </div>
        <Link
          href={`/ideas/${idea.slug}`}
          className="inline-flex items-center gap-2 rounded-lg border border-ink/15 px-3 py-2 text-sm font-semibold text-ink transition hover:bg-mist"
        >
          Open
          <ArrowRight size={16} />
        </Link>
      </div>
      <div className="mt-5">
        <MaturityBar level={idea.maturityLevel} />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {idea.needs.map((need) => (
          <BadgePill key={need}>{need}</BadgePill>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 text-sm text-ink/60">
        <ExternalLink size={15} />
        {idea.references.length} public reference links
      </div>
      <div className="mt-2 flex items-center gap-2 text-sm text-ink/60">
        <Film size={15} />
        {idea.youtubeVideoUrl ? "YouTube explainer linked" : "Video brief ready"}
      </div>
    </article>
  );
}
