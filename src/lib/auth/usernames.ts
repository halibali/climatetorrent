import { prisma } from "@/lib/db";

export function usernameBase(input: string | null | undefined) {
  const base = (input ?? "climate-builder")
    .toLowerCase()
    .replace(/@.*$/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 24);

  return base || "climate-builder";
}

export async function createUniqueUsername(input: string | null | undefined) {
  const base = usernameBase(input);
  let candidate = base;
  let suffix = 1;

  while (
    await prisma.profile.findUnique({
      where: { username: candidate },
      select: { id: true }
    })
  ) {
    suffix += 1;
    candidate = `${base}-${suffix}`;
  }

  return candidate;
}
