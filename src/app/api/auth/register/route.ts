import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { z } from "zod";
import { createUniqueUsername, usernameBase } from "@/lib/auth/usernames";
import { prisma } from "@/lib/db";

const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(160),
  username: z.string().trim().min(2).max(32).optional(),
  password: z.string().min(8).max(160)
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = registerSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { message: "Check the sign-up fields and try again." },
      { status: 400 }
    );
  }

  const email = parsed.data.email.toLowerCase();
  const existingUser = await prisma.user.findUnique({
    where: { email },
    select: { id: true }
  });

  if (existingUser) {
    return NextResponse.json(
      { message: "An account already exists for that email." },
      { status: 409 }
    );
  }

  const requestedUsername = parsed.data.username
    ? usernameBase(parsed.data.username)
    : undefined;
  const username = await createUniqueUsername(requestedUsername ?? email);
  const passwordHash = await bcrypt.hash(parsed.data.password, 12);

  await prisma.user.create({
    data: {
      email,
      name: parsed.data.name,
      passwordHash,
      emailVerified: new Date(),
      profile: {
        create: {
          username,
          bio: "New Climate Torrent contributor."
        }
      }
    }
  });

  return NextResponse.json({ ok: true, username }, { status: 201 });
}
