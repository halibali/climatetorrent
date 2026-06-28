import { describe, expect, it } from "vitest";
import { canEditIdea, canModerate, canReviewContribution } from "../permissions";

describe("permissions", () => {
  it("allows admins and moderators to moderate", () => {
    expect(canModerate({ id: "1", role: "ADMIN" })).toBe(true);
    expect(canModerate({ id: "2", role: "MODERATOR" })).toBe(true);
    expect(canModerate({ id: "3", role: "USER" })).toBe(false);
  });

  it("lets owners or moderators edit ideas", () => {
    expect(canEditIdea({ id: "owner", role: "USER" }, "owner")).toBe(true);
    expect(canEditIdea({ id: "mod", role: "MODERATOR" }, "owner")).toBe(true);
    expect(canEditIdea({ id: "other", role: "USER" }, "owner")).toBe(false);
  });

  it("prevents users from reviewing their own contribution", () => {
    expect(
      canReviewContribution({ id: "reviewer", role: "MODERATOR" }, "author")
    ).toBe(true);
    expect(canReviewContribution({ id: "author", role: "ADMIN" }, "author")).toBe(
      false
    );
  });
});
