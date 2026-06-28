import { describe, expect, it } from "vitest";
import {
  calculateReputation,
  POINT_VALUES,
  validateContributionForReview
} from "../points";

describe("points", () => {
  it("separates accepted and pending reputation", () => {
    const result = calculateReputation([
      { kind: "SUBMIT_BASIC_IDEA", status: "ACCEPTED" },
      { kind: "ADD_REFERENCE_LINK", status: "PENDING" },
      { kind: "ADD_RED_TEAM_CRITIQUE", status: "REPORTED" },
      { kind: "ADD_COST_ESTIMATE", status: "REVOKED" }
    ]);

    expect(result.accepted).toBe(POINT_VALUES.SUBMIT_BASIC_IDEA);
    expect(result.pending).toBe(POINT_VALUES.ADD_REFERENCE_LINK);
    expect(result.revoked).toBe(POINT_VALUES.ADD_COST_ESTIMATE);
    expect(result.totalVisible).toBe(
      POINT_VALUES.SUBMIT_BASIC_IDEA + POINT_VALUES.ADD_REFERENCE_LINK
    );
  });

  it("allows configurable admin validation bonuses", () => {
    const result = calculateReputation([
      { kind: "ADMIN_VALIDATION_BONUS", status: "ACCEPTED", adminBonus: 33 }
    ]);

    expect(result.accepted).toBe(33);
  });

  it("requires reviewable contribution summaries", () => {
    expect(
      validateContributionForReview({
        kind: "ADD_PROTOTYPE_PLAN",
        summary: "Prototype plan with equipment list and measurable success criteria."
      }).success
    ).toBe(true);

    expect(
      validateContributionForReview({
        kind: "ADD_PROTOTYPE_PLAN",
        summary: "looks good"
      }).success
    ).toBe(false);
  });
});
