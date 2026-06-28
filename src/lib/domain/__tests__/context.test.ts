import { describe, expect, it } from "vitest";
import { generateCompactContext } from "../context";

describe("compact context", () => {
  it("generates bounded context without full discussion history", () => {
    const context = generateCompactContext(
      {
        title: "Basalt fines",
        problemStatement: "Evaluate basalt fines for CO2 mineralization.",
        proposedMechanism: "Expose fines to humid CO2-rich curing streams.",
        keyAssumptions: ["Fines are locally available", "Kinetics are measurable"],
        evidenceLinks: [
          {
            title: "Mineral carbonation paper",
            url: "https://example.org/paper",
            claimSupported: "Carbonates can store CO2 permanently."
          }
        ],
        openQuestions: ["Net CO2 after transport?"],
        knownRisks: ["Dust exposure"],
        lastMeaningfulUpdates: ["Added leaching concern"],
        maturityLevel: 4,
        discussionHistory: "This should never be copied into the compact context."
      },
      360
    );

    expect(context.length).toBeLessThanOrEqual(360);
    expect(context).toContain("Basalt fines");
    expect(context).toContain("Maturity: Level 4");
    expect(context).not.toContain("discussion");
  });
});
