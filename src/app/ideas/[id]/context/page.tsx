import { notFound } from "next/navigation";
import { RefreshCw } from "lucide-react";
import { IdeaTabs } from "@/components/idea-tabs";
import { getDictionary } from "@/i18n";
import { findIdea } from "@/lib/sample-data";

type IdeaContextPageProps = {
  params: {
    id: string;
  };
};

export default function IdeaContextPage({ params }: IdeaContextPageProps) {
  const idea = findIdea(params.id);
  const dict = getDictionary("en");

  if (!idea) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <IdeaTabs idea={idea} />
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
        <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-3xl font-black text-ink">{dict.context.title}</h1>
              <p className="mt-2 text-sm text-ink/60">{dict.context.limit}: 4,000</p>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg bg-moss px-3 py-2 text-sm font-semibold text-white transition hover:bg-reef"
            >
              <RefreshCw size={16} />
              {dict.context.refresh}
            </button>
          </div>
          <pre className="mt-5 whitespace-pre-wrap rounded-lg bg-mist p-4 text-sm leading-6 text-ink/75">
            {idea.compactContext}
          </pre>
        </article>
        <aside className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
          <h2 className="font-bold text-ink">{dict.context.history}</h2>
          <div className="mt-4 grid gap-3">
            {idea.contextVersions.map((version, index) => (
              <div
                key={version}
                className="rounded-lg border border-ink/10 bg-paper p-3 text-sm text-ink/70"
              >
                Version {idea.contextVersions.length - index}: {version.slice(0, 120)}
                {version.length > 120 ? "..." : ""}
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
