import Link from "next/link";
import { SignUpForm } from "@/components/sign-up-form";

type SignUpPageProps = {
  searchParams: {
    callbackUrl?: string;
  };
};

export default function SignUpPage({ searchParams }: SignUpPageProps) {
  const callbackUrl = searchParams.callbackUrl?.startsWith("/")
    ? searchParams.callbackUrl
    : "/ideas";
  const googleEnabled = Boolean(
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
  );

  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="text-sm font-bold uppercase tracking-wide text-reef">
          Join the work
        </p>
        <h1 className="mt-3 text-4xl font-black leading-tight text-ink">
          Create an account to submit ideas, run tasks, and earn reputation.
        </h1>
        <p className="mt-4 max-w-xl leading-7 text-ink/70">
          Google OAuth is the easiest path when configured. The local database path
          keeps the platform self-hostable and works without a third-party identity
          provider.
        </p>
        <div className="mt-6 rounded-lg border border-ink/10 bg-white p-4 text-sm leading-6 text-ink/70 shadow-sm">
          Accounts are for attribution, moderation, pending points, badges, and
          rate-limiting. Claims still start unverified by default.
        </div>
        <p className="mt-5 text-sm text-ink/65">
          Already registered?{" "}
          <Link href="/auth/sign-in" className="font-semibold text-reef">
            Sign in
          </Link>
        </p>
      </div>
      <SignUpForm googleEnabled={googleEnabled} callbackUrl={callbackUrl} />
    </section>
  );
}
