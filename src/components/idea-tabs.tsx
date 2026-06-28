import Link from "next/link";
import { BookOpen, ClipboardList, FileText, Link2 } from "lucide-react";
import type { IdeaRecord } from "@/lib/sample-data";

type IdeaTabsProps = {
  idea: IdeaRecord;
};

export function IdeaTabs({ idea }: IdeaTabsProps) {
  const tabs = [
    { href: `/ideas/${idea.slug}`, label: "Overview", icon: FileText },
    { href: `/ideas/${idea.slug}/tasks`, label: "Tasks", icon: ClipboardList },
    { href: `/ideas/${idea.slug}/context`, label: "Context", icon: BookOpen },
    { href: `/ideas/${idea.slug}/references`, label: "References", icon: Link2 }
  ];

  return (
    <div className="flex flex-wrap gap-2 border-b border-ink/10 pb-4">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className="inline-flex items-center gap-2 rounded-lg border border-ink/10 bg-white px-3 py-2 text-sm font-semibold text-ink/75 transition hover:bg-mist hover:text-ink"
          >
            <Icon size={16} />
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
