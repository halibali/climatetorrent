"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { FormEvent, useState } from "react";

type SignUpFormProps = {
  googleEnabled: boolean;
  callbackUrl: string;
};

export function SignUpForm({ googleEnabled, callbackUrl }: SignUpFormProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submitLocalAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus(null);

    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, username, email, password })
    });

    if (!response.ok) {
      const data = (await response.json().catch(() => null)) as {
        message?: string;
      } | null;
      setLoading(false);
      setStatus(data?.message ?? "Could not create the local account.");
      return;
    }

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl
    });

    setLoading(false);

    if (result?.error) {
      setStatus("Account created, but automatic sign-in failed. Try signing in.");
      return;
    }

    router.push(result?.url ?? callbackUrl);
    router.refresh();
  }

  return (
    <div className="grid gap-5">
      {googleEnabled ? (
        <button
          type="button"
          onClick={() => signIn("google", { callbackUrl })}
          className="rounded-lg bg-ink px-4 py-3 font-semibold text-white transition hover:bg-moss"
        >
          Sign up with Google
        </button>
      ) : (
        <div className="rounded-lg border border-ink/10 bg-mist p-4 text-sm leading-6 text-ink/70">
          Google sign-up is enabled automatically when `GOOGLE_CLIENT_ID` and
          `GOOGLE_CLIENT_SECRET` are set.
        </div>
      )}

      <form
        onSubmit={submitLocalAccount}
        className="grid gap-4 rounded-lg border border-ink/10 bg-white p-5 shadow-sm"
      >
        <div>
          <h2 className="text-xl font-black text-ink">Create local account</h2>
          <p className="mt-1 text-sm text-ink/65">
            This stores your account in the self-hosted PostgreSQL database.
          </p>
        </div>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Name
          <input
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-reef focus:ring-2 focus:ring-reef/20"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Username
          <input
            type="text"
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="Optional"
            className="rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-reef focus:ring-2 focus:ring-reef/20"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Email
          <input
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-reef focus:ring-2 focus:ring-reef/20"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Password
          <input
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-reef focus:ring-2 focus:ring-reef/20"
          />
        </label>
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-moss px-4 py-3 font-semibold text-white transition hover:bg-reef disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Creating account..." : "Create account"}
        </button>
        <p className="text-sm text-ink/65">
          Already have an account?{" "}
          <Link href="/auth/sign-in" className="font-semibold text-reef">
            Sign in
          </Link>
        </p>
      </form>

      {status ? (
        <div className="rounded-lg border border-sun/40 bg-sun/10 p-4 text-sm text-ink">
          {status}
        </div>
      ) : null}
    </div>
  );
}
