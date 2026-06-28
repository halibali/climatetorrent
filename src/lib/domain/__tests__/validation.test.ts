import { describe, expect, it } from "vitest";
import { ideaSubmissionSchema, referenceLinkSchema } from "../validation";

describe("validation", () => {
  it("accepts only HTTP and HTTPS reference links", () => {
    expect(
      referenceLinkSchema.safeParse({
        url: "https://example.org/paper",
        title: "Example paper",
        sourceType: "PAPER",
        description: "A useful public reference.",
        claimSupported: "The mechanism has published bench evidence."
      }).success
    ).toBe(true);

    expect(
      referenceLinkSchema.safeParse({
        url: "ipfs://example",
        title: "IPFS-only",
        sourceType: "OTHER",
        claimSupported: "A future content hash field should not replace HTTP links."
      }).success
    ).toBe(false);
  });

  it("rejects out-of-scope ideas", () => {
    const parsed = ideaSubmissionSchema.safeParse({
      title: "Plant more trees",
      shortSummary: "A lifestyle and activism campaign.",
      targetGas: "CO2",
      mechanismType: "Activism",
      whyItMightScale: "Lots of people can share it.",
      whatCouldGoWrong: "It might be ignored.",
      currentEvidenceLevel: "Popular article",
      publicReferenceLinks: [],
      desiredNextTasks: ["Make a campaign"]
    });

    expect(parsed.success).toBe(false);
  });
});
