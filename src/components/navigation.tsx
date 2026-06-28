import Link from "next/link";
import { FlaskConical, Gauge, LayoutDashboard, Plus, Trophy } from "lucide-react";
import { AuthActions } from "@/components/auth-actions";
import { getDictionary } from "@/i18n";

export function Navigation() {
  const dict = getDictionary("en");

  const links = [
    { href: "/ideas", label: dict.nav.ideas, icon: FlaskConical },
    { href: "/quests", label: dict.nav.quests, icon: LayoutDashboard },
    { href: "/leaderboard", label: dict.nav.leaderboard, icon: Trophy },
    { href: "/admin", label: dict.nav.admin, icon: Gauge }
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-ink">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink text-white">
            CT
          </span>
          <span>{dict.nav.home}</span>
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-ink/75 transition hover:bg-mist hover:text-ink"
              >
                <Icon size={16} />
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/ideas/new"
            className="inline-flex items-center gap-2 rounded-lg bg-moss px-3 py-2 text-sm font-semibold text-white transition hover:bg-reef"
          >
            <Plus size={16} />
            {dict.nav.submit}
          </Link>
          <AuthActions />
        </div>
      </nav>
    </header>
  );
}
