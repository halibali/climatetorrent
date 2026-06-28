export type UserLike = {
  id: string;
  role: "USER" | "MODERATOR" | "ADMIN";
};

export function canModerate(user: UserLike | null | undefined) {
  return user?.role === "ADMIN" || user?.role === "MODERATOR";
}

export function canEditIdea(user: UserLike | null | undefined, ownerId: string) {
  if (!user) {
    return false;
  }

  return user.id === ownerId || canModerate(user);
}

export function canReviewContribution(
  user: UserLike | null | undefined,
  contributionAuthorId: string
) {
  if (!user || user.id === contributionAuthorId) {
    return false;
  }

  return canModerate(user);
}
