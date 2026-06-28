import { notFound } from "next/navigation";
import { IdeaTabs } from "@/components/idea-tabs";
import { TaskCard } from "@/components/task-card";
import { getDictionary } from "@/i18n";
import { findIdea } from "@/lib/sample-data";

type IdeaTasksPageProps = {
  params: {
    id: string;
  };
};

export default function IdeaTasksPage({ params }: IdeaTasksPageProps) {
  const idea = findIdea(params.id);
  const dict = getDictionary("en");

  if (!idea) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <IdeaTabs idea={idea} />
      <div className="mt-8">
        <h1 className="text-3xl font-black text-ink">{dict.tasks.title}</h1>
        <p className="mt-2 max-w-3xl leading-7 text-ink/65">
          {dict.tasks.noCentralAi}. Copy a prompt, run it in your own AI tool, then
          paste structured results back for review.
        </p>
        <div className="mt-6 grid gap-5">
          {idea.tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </div>
    </section>
  );
}
