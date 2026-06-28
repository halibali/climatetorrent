export type PromptReference = {
  title: string;
  url: string;
  claimSupported: string;
};

export type AgentPromptInput = {
  role: string;
  goal: string;
  compactContext: string;
  references: PromptReference[];
  constraints: string[];
  outputSchema: Record<string, unknown>;
};

export function buildAgentPrompt(input: AgentPromptInput) {
  const references =
    input.references.length === 0
      ? "No selected references. Say when a claim needs evidence."
      : input.references
          .map(
            (reference, index) =>
              `${index + 1}. ${reference.title}\n   URL: ${reference.url}\n   Claim: ${reference.claimSupported}`
          )
          .join("\n");

  return [
    "ROLE",
    input.role,
    "",
    "GOAL",
    input.goal,
    "",
    "COMPACT CONTEXT",
    input.compactContext,
    "",
    "REFERENCES",
    references,
    "",
    "CONSTRAINTS",
    ...input.constraints.map((constraint) => `- ${constraint}`),
    "- Include uncertainty ranges where useful.",
    "- Cite public references for factual claims.",
    "- Flag unsupported claims instead of filling gaps with invention.",
    "",
    "OUTPUT SCHEMA",
    JSON.stringify(input.outputSchema, null, 2)
  ].join("\n");
}
