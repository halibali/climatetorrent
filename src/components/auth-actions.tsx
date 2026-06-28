"use client";

import Link from "next/link";
import { LogOut, UserCircle } from "lucide-react";
import { signOut } from "next-auth/react";
import { useEffect, useState } from "react";

type SessionResponse = {
  user?: {
    email?: string | null;
    name?: string | null;
    username?: string;
  };
};

export function AuthActions() {
  const [session, setSession] = useState<SessionResponse | null>(null);

  useEffect(() => {
    let mounted = true;

    fetch("/api/auth/session")
      .then((response) => response.json())
      .then((data: SessionResponse) => {
        if (mounted) {
          setSession(data.user ? data : {});
        }
      })
      .catch(() => {
        if (mounted) {
          setSession({});
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  if (session === null) {
    return <div className="h-9 w-28 rounded-lg bg-ink/5" aria-hidden="true" />;
  }

  if (session.user) {
    const username =
      session.user.username ?? session.user.email?.split("@")[0] ?? "profile";

    return (
      <div className="flex items-center gap-2">
        <Link
          href={`/profile/${username}`}
          className="inline-flex items-center gap-2 rounded-lg border border-ink/10 bg-white px-3 py-2 text-sm font-semibold text-ink transition hover:bg-mist"
        >
          <UserCircle size={16} />
          Profile
        </Link>
        <button
          type="button"
          onClick={() => signOut({ callbackUrl: "/" })}
          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-ink/70 transition hover:bg-mist hover:text-ink"
        >
          <LogOut size={16} />
          Sign out
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Link
        href="/auth/sign-in"
        className="rounded-lg px-3 py-2 text-sm font-semibold text-ink/75 transition hover:bg-mist hover:text-ink"
      >
        Sign in
      </Link>
      <Link
        href="/auth/sign-up"
        className="rounded-lg border border-ink/15 bg-white px-3 py-2 text-sm font-semibold text-ink transition hover:bg-mist"
      >
        Sign up
      </Link>
    </div>
  );
}
