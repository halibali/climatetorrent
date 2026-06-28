import { PlayCircle, Upload, WandSparkles, Youtube } from "lucide-react";
import { CopyPromptButton } from "@/components/copy-prompt-button";
import { getYouTubeEmbedUrl } from "@/lib/domain/video";
import type { IdeaRecord } from "@/lib/sample-data";

type IdeaVideoPanelProps = {
  idea: IdeaRecord;
  compact?: boolean;
};

export function IdeaVideoPanel({ idea, compact = false }: IdeaVideoPanelProps) {
  const embedUrl = getYouTubeEmbedUrl(idea.youtubeVideoUrl);

  return (
    <section className="overflow-hidden rounded-lg border border-ink/10 bg-white shadow-sm">
      <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative min-h-[240px] bg-ink">
          {embedUrl ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={embedUrl}
              title={`${idea.title} explainer video`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <div className="flex h-full min-h-[240px] flex-col justify-between bg-ink p-6 text-white">
              <div className="flex items-center gap-2 text-sm font-semibold text-white/80">
                <PlayCircle size={18} />
                Video pitch not uploaded yet
              </div>
              <div>
                <div className="mb-5 flex gap-2">
                  <span className="h-2 w-14 rounded-full bg-sun" />
                  <span className="h-2 w-10 rounded-full bg-clay" />
                  <span className="h-2 w-16 rounded-full bg-reef" />
                </div>
                <p className="max-w-md text-2xl font-black leading-tight">
                  {idea.plainLanguagePitch}
                </p>
                <p className="mt-3 max-w-md text-sm leading-6 text-white/80">
                  Copy the video brief, make a short explainer with your own AI
                  tools, upload it to YouTube, then paste the link back.
                </p>
              </div>
            </div>
          )}
        </div>
        <div className="p-5">
          <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-reef">
            <Youtube size={18} />
            Idea video
          </div>
          <h2 className="mt-3 text-2xl font-black leading-tight text-ink">
            Start with the story
          </h2>
          <p className="mt-3 leading-7 text-ink/75">{idea.whyPeopleShouldCare}</p>
          {!compact ? (
            <div className="mt-4 grid gap-3 text-sm leading-6 text-ink/70">
              <div className="flex gap-3">
                <WandSparkles size={18} className="mt-0.5 shrink-0 text-sun" />
                <span>
                  The video brief asks AI to create a warm, honest, 45-60 second
                  explainer for people who are not climate specialists.
                </span>
              </div>
              <div className="flex gap-3">
                <Upload size={18} className="mt-0.5 shrink-0 text-clay" />
                <span>
                  The MVP keeps costs low: creators upload to YouTube and store only
                  the public link here.
                </span>
              </div>
            </div>
          ) : null}
          <div className="mt-5">
            <CopyPromptButton prompt={idea.videoPrompt} label="Copy video brief" />
          </div>
        </div>
      </div>
    </section>
  );
}
