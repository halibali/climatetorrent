import { describe, expect, it } from "vitest";
import { buildAgentPrompt } from "../prompt";

describe("prompt builder", () => {
  it("includes role, goal, compact context, references, constraints, and output schema", () => {
    const prompt = buildAgentPrompt({
      role: "You are a skeptical cost modeler.",
      goal: "Estimate first-pass cost ranges.",
      compactContext: "Maturity: Level 4. Mechanism: mineral carbonation.",
      references: [
        {
          title: "Cost dataset",
          url: "https://example.org/costs",
          claimSupported: "Transport costs are a key variable."
        }
      ],
      constraints: ["Flag unsupported claims", "Do not invent citations"],
      outputSchema: {
        assumptions: ["string"],
        costDrivers: ["string"],
        uncertainty: "string",
        citations: ["url"]
      }
    });

    expect(prompt).toContain("ROLE");
    expect(prompt).toContain("GOAL");
    expect(prompt).toContain("COMPACT CONTEXT");
    expect(prompt).toContain("https://example.org/costs");
    expect(prompt).toContain("Flag unsupported claims");
    expect(prompt).toContain("unsupported claims");
    expect(prompt).toContain("citations");
  });
});
