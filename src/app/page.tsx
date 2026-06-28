import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Film,
  HandHeart,
  PlayCircle,
  Sparkles
} from "lucide-react";
import { BadgePill } from "@/components/badge-pill";
import { CreatorVideoSkill } from "@/components/creator-video-skill";
import { IdeaCard } from "@/components/idea-card";
import { IdeaVideoPanel } from "@/components/idea-video-panel";
import { QuestBoard } from "@/components/quest-board";
import { StatStrip } from "@/components/stat-strip";
import { getDictionary } from "@/i18n";
import { ideas } from "@/lib/sample-data";

export default function HomePage() {
  const dict = getDictionary("en");

  return (
    <div>
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <div className="mb-4 flex flex-wrap gap-2">
            <BadgePill tone="sun">Bring your AI access</BadgePill>
            <BadgePill tone="moss">Watch an idea</BadgePill>
            <BadgePill tone="reef">Pick a useful task</BadgePill>
          </div>
          <h1 className="max-w-3xl text-4xl font-black leading-tight text-ink sm:text-5xl">
            {dict.nav.home}
          </h1>
          <p className="mt-4 max-w-2xl text-xl leading-8 text-ink/75">
            {dict.landing.mission}
          </p>
          <p className="mt-3 max-w-2xl leading-7 text-ink/65">
            {dict.landing.localAi}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/ideas/new"
              className="inline-flex items-center gap-2 rounded-lg bg-moss px-4 py-3 font-semibold text-white transition hover:bg-reef"
            >
              {dict.common.submitIdea}
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/ideas"
              className="inline-flex items-center gap-2 rounded-lg border border-ink/15 bg-white px-4 py-3 font-semibold text-ink transition hover:bg-mist"
            >
              {dict.common.browseIdeas}
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/quests"
              className="inline-flex items-center gap-2 rounded-lg border border-ink/15 bg-white px-4 py-3 font-semibold text-ink transition hover:bg-mist"
            >
              {dict.common.pickTask}
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
        <div className="rounded-lg border border-ink/10 bg-white p-4 shadow-soft">
          <div className="flex aspect-video flex-col justify-between rounded-lg bg-ink p-5 text-white">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-semibold">
                <PlayCircle size={16} />
                60-sec idea pitch
              </span>
              <span className="text-sm text-white/70">CO2</span>
            </div>
            <div>
              <div className="mb-4 flex gap-2">
                <span className="h-2 w-12 rounded-full bg-sun" />
                <span className="h-2 w-8 rounded-full bg-clay" />
                <span className="h-2 w-14 rounded-full bg-reef" />
              </div>
              <p className="max-w-md text-3xl font-black leading-tight">
                Could leftover rock dust help lock carbon into stone?
              </p>
              <p className="mt-3 max-w-md text-sm leading-6 text-white/75">
                Watch the idea, run an AI task, and bring back a better question,
                critique, reference, or test plan.
              </p>
            </div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              ["Watch", "Understand the idea fast"],
              ["Ask AI", "Copy a focused task"],
              ["Return", "Paste back useful work"]
            ].map(([title, body]) => (
              <div key={title} className="rounded-lg bg-mist p-3">
                <CheckCircle2 size={17} className="text-moss" />
                <div className="mt-2 text-sm font-bold text-ink">{title}</div>
                <div className="mt-1 text-xs leading-5 text-ink/65">{body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-mist/75">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <StatStrip
            stats={[
              { label: "maturity levels", value: "11" },
              { label: "ways to help", value: "10" },
              { label: "mandatory paid APIs", value: "0" }
            ]}
          />
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Film,
                title: "Start with video",
                body:
                  "Creators can turn an idea into a short YouTube explainer so more people understand why it matters."
              },
              {
                icon: Bot,
                title: "Use your AI access",
                body:
                  "Copy task prompts, run them in your own tools, and paste back useful reviews, cost models, or test plans."
              },
              {
                icon: HandHeart,
                title: "Help without a lab",
                body:
                  "You can translate, critique, find references, improve context, or make the next task clearer."
              }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm"
                >
                  <Icon className="text-reef" size={22} />
                  <h2 className="mt-3 font-bold text-ink">{item.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-ink/70">{item.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-black text-ink">Make ideas approachable</h2>
            <p className="mt-1 max-w-2xl text-ink/65">
              Every idea can have a short explainer video and a copyable video brief.
              People should feel the problem before they help solve it.
            </p>
          </div>
          <Sparkles className="text-sun" size={28} />
        </div>
        <IdeaVideoPanel idea={ideas[0]} compact />
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-10">
        <CreatorVideoSkill />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-black text-ink">{dict.landing.questBoard}</h2>
            <p className="mt-1 text-ink/65">{dict.landing.reputation}</p>
          </div>
          <Link
            href="/quests"
            className="inline-flex items-center gap-2 text-sm font-semibold text-reef hover:text-moss"
          >
            View all quests
            <ArrowRight size={15} />
          </Link>
        </div>
        <QuestBoard />
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="mb-5 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-black text-ink">{dict.landing.topIdeas}</h2>
            <p className="mt-1 text-ink/65">{dict.landing.scope}</p>
          </div>
        </div>
        <div className="grid gap-4">
          {ideas.map((idea) => (
            <IdeaCard key={idea.id} idea={idea} />
          ))}
        </div>
      </section>
    </div>
  );
}
