"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { FormEvent, useState } from "react";

type SignInFormProps = {
  googleEnabled: boolean;
  emailEnabled: boolean;
  callbackUrl: string;
};

export function SignInForm({
  googleEnabled,
  emailEnabled,
  callbackUrl
}: SignInFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [magicEmail, setMagicEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submitCredentials(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus(null);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl
    });

    setLoading(false);

    if (result?.error) {
      setStatus("That email and password did not match a local account.");
      return;
    }

    router.push(result?.url ?? callbackUrl);
    router.refresh();
  }

  async function submitMagicLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus(null);

    const result = await signIn("email", {
      email: magicEmail,
      redirect: false,
      callbackUrl
    });

    setLoading(false);
    setStatus(
      result?.error
        ? "Could not send a magic link with the current email settings."
        : "Check your email for the sign-in link."
    );
  }

  return (
    <div className="grid gap-5">
      {googleEnabled ? (
        <button
          type="button"
          onClick={() => signIn("google", { callbackUrl })}
          className="rounded-lg bg-ink px-4 py-3 font-semibold text-white transition hover:bg-moss"
        >
          Continue with Google
        </button>
      ) : (
        <div className="rounded-lg border border-ink/10 bg-mist p-4 text-sm leading-6 text-ink/70">
          Google OAuth is ready in the code. Add `GOOGLE_CLIENT_ID` and
          `GOOGLE_CLIENT_SECRET` to enable the button.
        </div>
      )}

      <form
        onSubmit={submitCredentials}
        className="grid gap-4 rounded-lg border border-ink/10 bg-white p-5 shadow-sm"
      >
        <div>
          <h2 className="text-xl font-black text-ink">Local account</h2>
          <p className="mt-1 text-sm text-ink/65">
            Use the self-hosted database fallback when OAuth is not configured.
          </p>
        </div>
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
            autoComplete="current-password"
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
          {loading ? "Signing in..." : "Sign in"}
        </button>
        <p className="text-sm text-ink/65">
          No local account yet?{" "}
          <Link href="/auth/sign-up" className="font-semibold text-reef">
            Sign up
          </Link>
        </p>
      </form>

      {emailEnabled ? (
        <form
          onSubmit={submitMagicLink}
          className="grid gap-3 rounded-lg border border-ink/10 bg-white p-5 shadow-sm"
        >
          <h2 className="text-lg font-black text-ink">Magic link</h2>
          <label className="grid gap-2 text-sm font-semibold text-ink">
            Email
            <input
              type="email"
              autoComplete="email"
              required
              value={magicEmail}
              onChange={(event) => setMagicEmail(event.target.value)}
              className="rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-reef focus:ring-2 focus:ring-reef/20"
            />
          </label>
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg border border-ink/15 bg-white px-4 py-3 font-semibold text-ink transition hover:bg-mist disabled:cursor-not-allowed disabled:opacity-60"
          >
            Send magic link
          </button>
        </form>
      ) : null}

      {status ? (
        <div className="rounded-lg border border-sun/40 bg-sun/10 p-4 text-sm text-ink">
          {status}
        </div>
      ) : null}
    </div>
  );
}
