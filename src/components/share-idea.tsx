"use client";

import { Check, Copy, Share2 } from "lucide-react";
import { useEffect, useState } from "react";

type ShareIdeaProps = {
  path: string;
  title: string;
  summary: string;
  compact?: boolean;
};

export function ShareIdea({ path, title, summary, compact = false }: ShareIdeaProps) {
  const [shareUrl, setShareUrl] = useState(path);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setShareUrl(new URL(path, window.location.origin).toString());
  }, [path]);

  async function copyLink() {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  async function shareIdea() {
    if (navigator.share) {
      await navigator.share({
        title,
        text: summary,
        url: shareUrl
      });
      return;
    }

    await copyLink();
  }

  return (
    <section className="rounded-lg border border-reef/20 bg-reef/10 p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm font-bold text-reef">
            <Share2 size={18} />
            Share deep link
          </div>
          <h2 className="mt-2 text-xl font-black text-ink">
            Send people straight to this idea page
          </h2>
          {!compact ? (
            <p className="mt-2 text-sm leading-6 text-ink/70">
              This link opens the idea directly, so teammates, reviewers, and people
              with AI access can jump into the story, tasks, references, and context.
            </p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={shareIdea}
          className="inline-flex items-center gap-2 rounded-lg bg-moss px-4 py-3 text-sm font-semibold text-white transition hover:bg-reef"
        >
          <Share2 size={16} />
          Share idea
        </button>
      </div>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <input
          aria-label="Idea deep link"
          readOnly
          value={shareUrl}
          className="min-w-0 flex-1 rounded-lg border border-ink/10 bg-white px-3 py-2 text-sm text-ink/75"
        />
        <button
          type="button"
          onClick={copyLink}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-ink/15 bg-white px-3 py-2 text-sm font-semibold text-ink transition hover:bg-mist"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? "Copied" : "Copy link"}
        </button>
      </div>
    </section>
  );
}
