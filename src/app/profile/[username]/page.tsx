import { notFound } from "next/navigation";
import { BadgePill } from "@/components/badge-pill";
import { ideas, profileByUsername } from "@/lib/sample-data";

type ProfilePageProps = {
  params: {
    username: string;
  };
};

export default function ProfilePage({ params }: ProfilePageProps) {
  const profile = profileByUsername.get(params.username);

  if (!profile) {
    notFound();
  }

  const authoredIdeas = ideas.filter(
    (idea) => idea.ownerUsername === profile.username
  );

  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <div className="rounded-lg border border-ink/10 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-ink">{profile.displayName}</h1>
            <p className="mt-1 text-ink/60">@{profile.username}</p>
          </div>
          <div className="text-left sm:text-right">
            <div className="text-3xl font-black text-ink">{profile.points}</div>
            <div className="text-sm text-ink/60">accepted points</div>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {profile.badges.map((badge) => (
            <BadgePill key={badge} tone="moss">
              {badge}
            </BadgePill>
          ))}
        </div>
      </div>
      <div className="mt-8">
        <h2 className="text-xl font-black text-ink">Ideas</h2>
        <div className="mt-3 grid gap-3">
          {authoredIdeas.length === 0 ? (
            <p className="text-ink/65">No authored demo ideas yet.</p>
          ) : (
            authoredIdeas.map((idea) => (
              <article
                key={idea.id}
                className="rounded-lg border border-ink/10 bg-white p-4 shadow-sm"
              >
                <h3 className="font-bold text-ink">{idea.title}</h3>
                <p className="mt-2 text-sm text-ink/65">{idea.shortSummary}</p>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
