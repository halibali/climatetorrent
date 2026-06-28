import { describe, expect, it } from "vitest";
import { calculateMaturityLevel, MATURITY_LEVELS } from "../maturity";

describe("maturity", () => {
  it("calculates the highest contiguous maturity level", () => {
    expect(
      calculateMaturityLevel({
        mechanismDescribed: true,
        evidenceLinked: true,
        risksIdentified: true,
        costAndScaleEstimated: true,
        prototypePlanWritten: false,
        testProtocolAvailable: true,
        independentlyReviewed: true,
        labTested: true,
        fieldTested: false,
        deploymentCandidate: false
      })
    ).toBe(4);
  });

  it("names all levels from seed to deployment candidate", () => {
    expect(MATURITY_LEVELS[0].label).toBe("Seed idea");
    expect(MATURITY_LEVELS[10].label).toBe("Deployment candidate");
  });
});
