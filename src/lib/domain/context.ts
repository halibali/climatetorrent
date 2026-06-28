export type CompactContextReference = {
  title: string;
  url: string;
  claimSupported: string;
};

export type CompactContextInput = {
  title: string;
  problemStatement: string;
  proposedMechanism: string;
  keyAssumptions: string[];
  evidenceLinks: CompactContextReference[];
  openQuestions: string[];
  knownRisks: string[];
  lastMeaningfulUpdates: string[];
  maturityLevel: number;
  discussionHistory?: string;
};

function list(label: string, values: string[]) {
  if (values.length === 0) {
    return `${label}: none recorded.`;
  }

  return `${label}: ${values.join("; ")}.`;
}

function trimToLimit(value: string, limit: number) {
  if (value.length <= limit) {
    return value;
  }

  if (limit <= 3) {
    return value.slice(0, limit);
  }

  return `${value.slice(0, limit - 3).trimEnd()}...`;
}

export function generateCompactContext(
  input: CompactContextInput,
  characterLimit: number
) {
  const referenceSummary =
    input.evidenceLinks.length === 0
      ? "Evidence links: none recorded."
      : `Evidence links: ${input.evidenceLinks
          .map(
            (reference) =>
              `${reference.title} (${reference.url}) supports: ${reference.claimSupported}`
          )
          .join("; ")}.`;

  const compact = [
    `Idea: ${input.title}.`,
    `Maturity: Level ${input.maturityLevel}.`,
    `Problem: ${input.problemStatement}`,
    `Current proposed mechanism: ${input.proposedMechanism}`,
    list("Key assumptions", input.keyAssumptions),
    referenceSummary,
    list("Open questions", input.openQuestions),
    list("Known risks", input.knownRisks),
    list("Last meaningful updates", input.lastMeaningfulUpdates)
  ].join("\n");

  return trimToLimit(compact, characterLimit);
}
