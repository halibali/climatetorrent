import { describe, expect, it } from "vitest";
import { assignBadges } from "../badges";

describe("badges", () => {
  it("assigns contribution badges from user stats", () => {
    const badges = assignBadges({
      submittedIdeas: 1,
      mechanismDetails: 1,
      referenceLinks: 4,
      costEstimates: 1,
      riskAnalyses: 1,
      redTeamCritiques: 1,
      prototypePlans: 1,
      testProtocols: 1,
      agentOutputs: 1,
      contextImprovements: 3,
      translations: 1
    });

    expect(badges.map((badge) => badge.key)).toEqual(
      expect.arrayContaining([
        "idea-seeder",
        "mechanism-builder",
        "evidence-hunter",
        "cost-modeler",
        "safety-reviewer",
        "red-team",
        "prototype-planner",
        "reproducer",
        "local-agent-runner",
        "carbon-cartographer"
      ])
    );
  });
});
