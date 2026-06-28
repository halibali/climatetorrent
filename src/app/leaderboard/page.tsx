import { Award } from "lucide-react";
import { BadgePill } from "@/components/badge-pill";
import { getDictionary } from "@/i18n";
import { leaderboard } from "@/lib/sample-data";

export default function LeaderboardPage() {
  const dict = getDictionary("en");

  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-black text-ink">{dict.leaderboard.title}</h1>
      <p className="mt-2 text-ink/65">{dict.leaderboard.subtitle}</p>
      <div className="mt-6 overflow-hidden rounded-lg border border-ink/10 bg-white shadow-sm">
        {leaderboard
          .slice()
          .sort((a, b) => b.points - a.points)
          .map((profile, index) => (
            <div
              key={profile.username}
              className="grid gap-3 border-b border-ink/10 p-4 last:border-0 md:grid-cols-[60px_1fr_180px]"
            >
              <div className="flex items-center gap-2 font-black text-ink">
                <Award size={18} className="text-sun" />
                #{index + 1}
              </div>
              <div>
                <div className="font-bold text-ink">{profile.displayName}</div>
                <div className="text-sm text-ink/60">@{profile.username}</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {profile.badges.map((badge) => (
                    <BadgePill key={badge} tone="moss">
                      {badge}
                    </BadgePill>
                  ))}
                </div>
              </div>
              <div className="text-right md:text-left">
                <div className="text-2xl font-black text-ink">{profile.points}</div>
                <div className="text-sm text-ink/60">
                  +{profile.pending} {dict.common.pending}
                </div>
              </div>
            </div>
          ))}
      </div>
    </section>
  );
}
