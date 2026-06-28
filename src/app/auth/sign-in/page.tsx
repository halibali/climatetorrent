import Link from "next/link";
import { SignInForm } from "@/components/sign-in-form";

type SignInPageProps = {
  searchParams: {
    callbackUrl?: string;
  };
};

export default function SignInPage({ searchParams }: SignInPageProps) {
  const callbackUrl = searchParams.callbackUrl?.startsWith("/")
    ? searchParams.callbackUrl
    : "/ideas";
  const googleEnabled = Boolean(
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
  );
  const emailEnabled = Boolean(
    process.env.EMAIL_SERVER_HOST &&
      process.env.EMAIL_SERVER_USER &&
      process.env.EMAIL_SERVER_PASSWORD &&
      process.env.EMAIL_FROM
  );

  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="text-sm font-bold uppercase tracking-wide text-reef">
          Welcome back
        </p>
        <h1 className="mt-3 text-4xl font-black leading-tight text-ink">
          Sign in and bring your AI work back to the idea.
        </h1>
        <p className="mt-4 max-w-xl leading-7 text-ink/70">
          Use Google OAuth when configured, or a self-hosted local account backed by
          PostgreSQL. Either way, contributions can earn points after review.
        </p>
        <div className="mt-6 rounded-lg border border-sun/40 bg-sun/10 p-4 text-sm leading-6 text-ink/75">
          Google setup only needs OAuth credentials and a callback URL:
          `/api/auth/callback/google`.
        </div>
        <p className="mt-5 text-sm text-ink/65">
          New here?{" "}
          <Link href="/auth/sign-up" className="font-semibold text-reef">
            Create an account
          </Link>
        </p>
      </div>
      <SignInForm
        googleEnabled={googleEnabled}
        emailEnabled={emailEnabled}
        callbackUrl={callbackUrl}
      />
    </section>
  );
}
