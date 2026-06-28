import { ExternalLink } from "lucide-react";
import { BadgePill } from "@/components/badge-pill";
import type { ReferenceRecord } from "@/lib/sample-data";

type ReferenceListProps = {
  references: ReferenceRecord[];
};

export function ReferenceList({ references }: ReferenceListProps) {
  return (
    <div className="grid gap-3">
      {references.map((reference) => (
        <article
          key={reference.id}
          className="rounded-lg border border-ink/10 bg-white p-4 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <BadgePill tone="reef">{reference.sourceType}</BadgePill>
            <BadgePill tone="clay">{reference.claimStatus}</BadgePill>
          </div>
          <h3 className="mt-3 font-bold text-ink">{reference.title}</h3>
          <p className="mt-2 text-sm leading-6 text-ink/70">{reference.description}</p>
          <p className="mt-2 text-sm text-ink/70">
            <span className="font-semibold text-ink">Claim:</span>{" "}
            {reference.claimSupported}
          </p>
          <a
            href={reference.url}
            className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-reef hover:text-moss"
            target="_blank"
            rel="noreferrer"
          >
            Open public link
            <ExternalLink size={15} />
          </a>
        </article>
      ))}
    </div>
  );
}
