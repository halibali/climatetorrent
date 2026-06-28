import Link from "next/link";
import { Link2, Send, ShieldCheck, Sparkles, Trophy, Users } from "lucide-react";
import { CreatorVideoSkill } from "@/components/creator-video-skill";
import { getDictionary } from "@/i18n";

export default function NewIdeaPage() {
  const dict = getDictionary("en");

  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-black text-ink">{dict.ideas.newTitle}</h1>
      <p className="mt-2 leading-7 text-ink/65">
        Start with a human hook, then add the engineering. The best ideas help
        people understand the problem quickly and give them a concrete way to use
        their AI access.
      </p>
      <section className="mt-8 overflow-hidden rounded-lg border border-ink/10 bg-white shadow-sm">
        <div className="grid gap-0 lg:grid-cols-[1fr_0.9fr]">
          <div className="bg-ink p-6 text-white">
            <div className="flex items-center gap-2 text-sm font-bold text-sun">
              <Sparkles size={18} />
              {dict.ideas.authPromo.eyebrow}
            </div>
            <h2 className="mt-3 max-w-xl text-3xl font-black leading-tight">
              {dict.ideas.authPromo.title}
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-white/78">
              {dict.ideas.authPromo.body}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/auth/sign-up?callbackUrl=/ideas/new"
                className="rounded-lg bg-sun px-4 py-3 font-semibold text-ink transition hover:bg-white"
              >
                {dict.ideas.authPromo.signUp}
              </Link>
              <Link
                href="/auth/sign-in?callbackUrl=/ideas/new"
                className="rounded-lg border border-white/25 px-4 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                {dict.ideas.authPromo.signIn}
              </Link>
            </div>
          </div>
          <div className="grid gap-3 bg-mist p-5">
            {[
              {
                icon: Trophy,
                title: dict.ideas.authPromo.scoreTitle,
                body: dict.ideas.authPromo.scoreBody
              },
              {
                icon: Users,
                title: dict.ideas.authPromo.teamTitle,
                body: dict.ideas.authPromo.teamBody
              },
              {
                icon: ShieldCheck,
                title: dict.ideas.authPromo.trustTitle,
                body: dict.ideas.authPromo.trustBody
              }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-lg bg-white p-4">
                  <Icon size={18} className="text-reef" />
                  <h3 className="mt-2 font-bold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-ink/65">{item.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <div className="mt-8">
        <CreatorVideoSkill />
      </div>
      <form className="mt-8 grid gap-5 rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
        {[
          ["title", "Title"],
          ["shortSummary", "Short summary"],
          ["plainLanguagePitch", "Plain-language hook"],
          ["whyPeopleShouldCare", "Why people should care"],
          ["mechanismType", "Mechanism type"],
          ["whyItMightScale", "Why it might scale"],
          ["whatCouldGoWrong", "What could go wrong"],
          ["currentEvidenceLevel", "Current evidence level"],
          ["youtubeVideoUrl", "YouTube explainer link"],
          ["publicReferenceLinks", "Public reference links"],
          ["desiredNextTasks", "Desired next tasks"]
        ].map(([id, label]) => (
          <label key={id} className="grid gap-2 text-sm font-semibold text-ink">
            {label}
            {id === "title" || id === "mechanismType" || id === "youtubeVideoUrl" ? (
              <input
                name={id}
                type={id === "youtubeVideoUrl" ? "url" : "text"}
                placeholder={
                  id === "youtubeVideoUrl"
                    ? "https://www.youtube.com/watch?v=..."
                    : undefined
                }
                className="rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-reef focus:ring-2 focus:ring-reef/20"
              />
            ) : (
              <textarea
                name={id}
                rows={3}
                className="rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-reef focus:ring-2 focus:ring-reef/20"
              />
            )}
          </label>
        ))}
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Target gas
          <select
            name="targetGas"
            className="rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-reef focus:ring-2 focus:ring-reef/20"
            defaultValue="CO2"
          >
            <option value="CO2">CO2</option>
            <option value="CH4">CH4</option>
            <option value="N2O">N2O</option>
            <option value="MIXED">mixed</option>
          </select>
        </label>
        <div className="rounded-lg border border-sun/40 bg-sun/10 p-4 text-sm leading-6 text-ink/75">
          Links only in the MVP. Add HTTP/HTTPS references to public papers,
          datasets, repositories, patents, lab notes, YouTube explainers, or external
          documents.
        </div>
        <button
          type="button"
          className="w-fit rounded-lg bg-moss px-4 py-2 font-semibold text-white transition hover:bg-reef"
        >
          Create draft idea
        </button>
        <div className="rounded-lg border border-reef/20 bg-reef/10 p-4 text-sm leading-6 text-ink/75">
          {dict.ideas.authPromo.formHint}{" "}
          <Link
            href="/auth/sign-up?callbackUrl=/ideas/new"
            className="font-semibold text-reef"
          >
            {dict.ideas.authPromo.formHintAction}
          </Link>
        </div>
        <section className="rounded-lg border border-ink/10 bg-mist p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-reef">
            <Send size={18} />
            {dict.ideas.shareStep.eyebrow}
          </div>
          <h2 className="mt-2 text-2xl font-black text-ink">
            {dict.ideas.shareStep.title}
          </h2>
          <p className="mt-2 leading-7 text-ink/70">{dict.ideas.shareStep.body}</p>
          <div className="mt-4 rounded-lg bg-white p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Link2 size={16} className="text-reef" />
              {dict.ideas.shareStep.previewLabel}
            </div>
            <code className="mt-2 block overflow-x-auto rounded-lg bg-ink px-3 py-2 text-sm text-white">
              /ideas/your-idea-slug
            </code>
          </div>
          <p className="mt-3 text-sm leading-6 text-ink/65">
            {dict.ideas.shareStep.hint}
          </p>
        </section>
      </form>
    </section>
  );
}
