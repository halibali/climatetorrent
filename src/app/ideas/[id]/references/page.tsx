import { notFound } from "next/navigation";
import { IdeaTabs } from "@/components/idea-tabs";
import { ReferenceList } from "@/components/reference-list";
import { getDictionary } from "@/i18n";
import { findIdea } from "@/lib/sample-data";

type IdeaReferencesPageProps = {
  params: {
    id: string;
  };
};

export default function IdeaReferencesPage({ params }: IdeaReferencesPageProps) {
  const idea = findIdea(params.id);
  const dict = getDictionary("en");

  if (!idea) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <IdeaTabs idea={idea} />
      <div className="mt-8">
        <h1 className="text-3xl font-black text-ink">{dict.common.references}</h1>
        <p className="mt-2 max-w-3xl rounded-lg border border-sun/40 bg-sun/10 p-4 text-sm leading-6 text-ink/75">
          {dict.ideas.referenceWarning}
        </p>
        <div className="mt-6">
          <ReferenceList references={idea.references} />
        </div>
      </div>
    </section>
  );
}
