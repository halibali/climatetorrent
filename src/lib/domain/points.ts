import { z } from "zod";

export const POINT_VALUES = {
  SUBMIT_BASIC_IDEA: 10,
  ADD_MECHANISM_DETAILS: 10,
  ADD_REFERENCE_LINK: 5,
  ADD_COST_ESTIMATE: 15,
  ADD_RISK_ANALYSIS: 15,
  ADD_PROTOTYPE_PLAN: 20,
  ADD_RED_TEAM_CRITIQUE: 20,
  ADD_TEST_PROTOCOL: 25,
  MARK_FAILED_ASSUMPTION: 20,
  IMPROVE_COMPACT_CONTEXT: 10,
  TRANSLATE_IDEA_SUMMARY: 10,
  ADMIN_VALIDATION_BONUS: 0
} as const;

export type ContributionKind = keyof typeof POINT_VALUES;

export type ContributionStatus =
  | "PENDING"
  | "ACCEPTED"
  | "REJECTED"
  | "REPORTED"
  | "REVOKED";

export type ContributionForPoints = {
  kind: ContributionKind;
  status: ContributionStatus;
  adminBonus?: number;
};

export type ReputationBreakdown = {
  accepted: number;
  pending: number;
  revoked: number;
  totalVisible: number;
};

export function pointsForContribution(contribution: ContributionForPoints) {
  if (contribution.kind === "ADMIN_VALIDATION_BONUS") {
    return Math.max(0, contribution.adminBonus ?? 0);
  }

  return POINT_VALUES[contribution.kind];
}

export function calculateReputation(
  contributions: ContributionForPoints[]
): ReputationBreakdown {
  return contributions.reduce<ReputationBreakdown>(
    (breakdown, contribution) => {
      const points = pointsForContribution(contribution);

      if (contribution.status === "ACCEPTED") {
        breakdown.accepted += points;
      }

      if (contribution.status === "PENDING") {
        breakdown.pending += points;
      }

      if (contribution.status === "REVOKED") {
        breakdown.revoked += points;
      }

      breakdown.totalVisible = breakdown.accepted + breakdown.pending;
      return breakdown;
    },
    { accepted: 0, pending: 0, revoked: 0, totalVisible: 0 }
  );
}

export const contributionReviewSchema = z.object({
  kind: z.enum(Object.keys(POINT_VALUES) as [ContributionKind, ...ContributionKind[]]),
  summary: z
    .string()
    .trim()
    .min(24, "Summaries should explain what changed and why it matters.")
    .max(1200),
  evidenceUrl: z
    .string()
    .url()
    .refine((value) => value.startsWith("http://") || value.startsWith("https://"), {
      message: "Evidence URLs must use HTTP or HTTPS."
    })
    .optional()
});

export function validateContributionForReview(input: unknown) {
  return contributionReviewSchema.safeParse(input);
}
