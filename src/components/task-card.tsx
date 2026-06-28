import { CopyPromptButton } from "@/components/copy-prompt-button";
import { BadgePill } from "@/components/badge-pill";
import type { TaskRecord } from "@/lib/sample-data";

type TaskCardProps = {
  task: TaskRecord;
};

export function TaskCard({ task }: TaskCardProps) {
  return (
    <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <BadgePill tone="moss">{task.type}</BadgePill>
          <h2 className="mt-3 text-lg font-bold text-ink">{task.title}</h2>
        </div>
        <CopyPromptButton prompt={task.prompt} label="Copy prompt" />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-ink/60">
            Compact context
          </h3>
          <p className="mt-2 whitespace-pre-line text-sm leading-6 text-ink/75">
            {task.compactContext}
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-ink/60">
            Expected output
          </h3>
          <pre className="mt-2 max-h-80 overflow-auto rounded-lg bg-ink p-4 text-xs leading-5 text-mist">
            {JSON.stringify(task.expectedOutputFormat, null, 2)}
          </pre>
        </div>
      </div>
      <details className="mt-4 rounded-lg border border-ink/10 bg-mist p-3">
        <summary className="cursor-pointer text-sm font-semibold text-ink">
          Prompt preview
        </summary>
        <pre className="mt-3 max-h-96 overflow-auto whitespace-pre-wrap text-xs leading-5 text-ink/75">
          {task.prompt}
        </pre>
      </details>
      <form className="mt-4 grid gap-3">
        <label className="text-sm font-semibold text-ink" htmlFor={`${task.id}-result`}>
          Paste-back result
        </label>
        <textarea
          id={`${task.id}-result`}
          rows={5}
          className="w-full rounded-lg border border-ink/15 bg-white p-3 text-sm outline-none focus:border-reef focus:ring-2 focus:ring-reef/20"
          placeholder="Paste structured output from your local or external AI tool."
        />
        <button
          type="button"
          className="w-fit rounded-lg bg-reef px-4 py-2 text-sm font-semibold text-white transition hover:bg-moss"
        >
          Save draft result
        </button>
      </form>
    </article>
  );
}
