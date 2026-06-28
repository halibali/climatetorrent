import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { BadgePill } from "@/components/badge-pill";
import { IdeaTabs } from "@/components/idea-tabs";
import { IdeaVideoPanel } from "@/components/idea-video-panel";
import { MaturityBar } from "@/components/maturity-bar";
import { ShareIdea } from "@/components/share-idea";
import { getDictionary } from "@/i18n";
import { findIdea } from "@/lib/sample-data";

type IdeaPageProps = {
  params: {
    id: string;
  };
};

export function generateMetadata({ params }: IdeaPageProps): Metadata {
  const idea = findIdea(params.id);

  if (!idea) {
    return {
      title: "Idea not found | Climate Torrent"
    };
  }

  return {
    title: `${idea.title} | Climate Torrent`,
    description: idea.plainLanguagePitch,
    openGraph: {
      title: idea.title,
      description: idea.plainLanguagePitch,
      type: "article",
      url: `/ideas/${idea.slug}`
    }
  };
}

export default function IdeaPage({ params }: IdeaPageProps) {
  const idea = findIdea(params.id);
  const dict = getDictionary("en");

  if (!idea) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <IdeaTabs idea={idea} />
      <div className="mt-8">
        <IdeaVideoPanel idea={idea} />
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
        <article>
          <div className="flex flex-wrap gap-2">
            <BadgePill tone="reef">{idea.targetGas}</BadgePill>
            <BadgePill tone="moss">{idea.mechanismType}</BadgePill>
            <BadgePill tone="clay">{dict.common.unverified}</BadgePill>
          </div>
          <h1 className="mt-4 text-3xl font-black text-ink">{idea.title}</h1>
          <p className="mt-3 text-xl leading-8 text-ink/80">
            {idea.plainLanguagePitch}
          </p>
          <p className="mt-3 text-base leading-7 text-ink/65">
            {idea.shortSummary}
          </p>
          <div className="mt-6">
            <MaturityBar level={idea.maturityLevel} />
          </div>
          <div className="mt-6">
            <ShareIdea
              path={`/ideas/${idea.slug}`}
              title={idea.title}
              summary={idea.plainLanguagePitch}
            />
          </div>
          <div className="mt-8 grid gap-5">
            <section>
              <h2 className="font-bold text-ink">Why this should feel close</h2>
              <p className="mt-2 leading-7 text-ink/70">
                {idea.whyPeopleShouldCare}
              </p>
            </section>
            <section>
              <h2 className="font-bold text-ink">{dict.ideas.whyScale}</h2>
              <p className="mt-2 leading-7 text-ink/70">{idea.whyItMightScale}</p>
            </section>
            <section>
              <h2 className="font-bold text-ink">{dict.ideas.whatCouldGoWrong}</h2>
              <p className="mt-2 leading-7 text-ink/70">{idea.whatCouldGoWrong}</p>
            </section>
            <section>
              <h2 className="font-bold text-ink">{dict.ideas.currentEvidence}</h2>
              <p className="mt-2 leading-7 text-ink/70">
                {idea.currentEvidenceLevel}
              </p>
            </section>
          </div>
        </article>
        <aside className="space-y-4">
          <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
            <div className="text-sm font-semibold uppercase tracking-wide text-ink/55">
              Open tasks
            </div>
            <div className="mt-3 grid gap-2">
              {idea.desiredNextTasks.map((task) => (
                <BadgePill key={task} tone="sun">
                  {task}
                </BadgePill>
              ))}
            </div>
            <Link
              href={`/ideas/${idea.slug}/tasks`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-reef hover:text-moss"
            >
              Pick a task
              <ArrowRight size={15} />
            </Link>
          </div>
          <div className="rounded-lg border border-clay/20 bg-clay/10 p-5 text-sm leading-6 text-ink/75">
            <div className="flex items-center gap-2 font-bold text-ink">
              <AlertTriangle size={17} />
              Claim status
            </div>
            <p className="mt-2">
              Claims are unverified by default. Add evidence, critique, or test
              protocols before treating this as reliable.
            </p>
            <button className="mt-4 rounded-lg border border-clay/30 bg-white px-3 py-2 text-sm font-semibold text-clay">
              Report
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
