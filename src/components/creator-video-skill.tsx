import { Film, Link2, WandSparkles } from "lucide-react";
import { CopyPromptButton } from "@/components/copy-prompt-button";

const creatorVideoPromptTemplate = [
  "ROLE",
  "You are a climate storyteller and careful science communicator.",
  "",
  "GOAL",
  "Create a 45-60 second YouTube explainer for this greenhouse-gas removal idea. Make it understandable to people who are curious and have AI access, but are not climate scientists.",
  "",
  "FILL IN",
  "Idea title: <title>",
  "Target gas: <CO2, CH4, N2O, or mixed>",
  "Plain-language hook: <one sentence>",
  "Mechanism: <how the idea might work>",
  "Why people should care: <human reason>",
  "What could go wrong: <risks and uncertainty>",
  "Help wanted: <tasks viewers can do with their AI tools>",
  "",
  "STYLE",
  "- Warm, visual, honest, and useful.",
  "- No doom, no hype, no politics, no unsupported claims.",
  "- Say the idea is unverified and needs evidence.",
  "",
  "OUTPUT",
  "Return: title, thumbnail concept, 8-scene shot list, narration, captions, b-roll ideas, and a final call to action."
].join("\n");

export function CreatorVideoSkill() {
  return (
    <section className="rounded-lg border border-sun/40 bg-sun/10 p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm font-bold text-ink">
            <Film size={18} className="text-clay" />
            Creator video skill
          </div>
          <h2 className="mt-2 text-xl font-black text-ink">
            Make the idea easy to feel, then easy to help
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-ink/70">
            Use this with your own AI or video tool to generate a short explainer.
            Upload the finished video to YouTube and add the link to your idea.
          </p>
        </div>
        <CopyPromptButton
          prompt={creatorVideoPromptTemplate}
          label="Copy video skill"
        />
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {[
          {
            icon: WandSparkles,
            title: "Generate",
            body: "Turn the idea into a short script, scene list, captions, and thumbnail concept."
          },
          {
            icon: Film,
            title: "Create",
            body: "Use your own AI/video workflow. Keep claims honest and uncertainty visible."
          },
          {
            icon: Link2,
            title: "Link",
            body: "Upload to YouTube and paste the public URL. Climate Torrent stores the link only."
          }
        ].map((step) => {
          const Icon = step.icon;
          return (
            <div key={step.title} className="rounded-lg bg-white/80 p-4">
              <Icon size={18} className="text-reef" />
              <h3 className="mt-2 font-bold text-ink">{step.title}</h3>
              <p className="mt-1 text-sm leading-6 text-ink/65">{step.body}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
