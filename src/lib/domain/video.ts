import { z } from "zod";

export const youtubeUrlSchema = z
  .string()
  .trim()
  .url()
  .refine((value) => {
    try {
      const url = new URL(value);
      return ["youtube.com", "www.youtube.com", "youtu.be", "m.youtube.com"].includes(
        url.hostname
      );
    } catch {
      return false;
    }
  }, "Use a public YouTube URL.");

export type VideoPromptInput = {
  title: string;
  targetGas: string;
  mechanismType: string;
  plainLanguagePitch: string;
  whyPeopleShouldCare: string;
  shortSummary: string;
  whatCouldGoWrong: string;
  desiredNextTasks: string[];
};

export function getYouTubeEmbedUrl(videoUrl?: string | null) {
  if (!videoUrl) {
    return null;
  }

  try {
    const url = new URL(videoUrl);
    let videoId: string | null = null;

    if (url.hostname === "youtu.be") {
      videoId = url.pathname.split("/").filter(Boolean)[0] ?? null;
    }

    if (url.hostname.endsWith("youtube.com")) {
      if (url.pathname === "/watch") {
        videoId = url.searchParams.get("v");
      } else if (url.pathname.startsWith("/shorts/")) {
        videoId = url.pathname.split("/").filter(Boolean)[1] ?? null;
      } else if (url.pathname.startsWith("/embed/")) {
        videoId = url.pathname.split("/").filter(Boolean)[1] ?? null;
      }
    }

    if (!videoId || !/^[a-zA-Z0-9_-]{6,}$/.test(videoId)) {
      return null;
    }

    return `https://www.youtube.com/embed/${videoId}`;
  } catch {
    return null;
  }
}

export function buildIdeaVideoPrompt(input: VideoPromptInput) {
  return [
    "ROLE",
    "You are a climate storyteller and careful science communicator helping an idea creator make a short public video.",
    "",
    "GOAL",
    "Create a 45-60 second YouTube explainer that makes this greenhouse-gas removal idea feel understandable, human, and worth helping with.",
    "",
    "IDEA",
    `Title: ${input.title}`,
    `Target greenhouse gas: ${input.targetGas}`,
    `Mechanism: ${input.mechanismType}`,
    `Plain-language hook: ${input.plainLanguagePitch}`,
    `Why people should care: ${input.whyPeopleShouldCare}`,
    `Short summary: ${input.shortSummary}`,
    `What could go wrong: ${input.whatCouldGoWrong}`,
    `Help wanted: ${input.desiredNextTasks.join(", ")}`,
    "",
    "STYLE",
    "- Warm, curious, energetic, and understandable to a motivated teenager.",
    "- Show the everyday problem first, then the idea, then how viewers can help with their own AI access.",
    "- Avoid doom, hype, politics, and unsupported claims.",
    "- Say clearly that the idea is unverified and needs review.",
    "",
    "OUTPUT",
    "Return: video title, thumbnail concept, 8-scene shot list, narration script, on-screen captions, suggested b-roll, and a final call to action inviting viewers to pick a task."
  ].join("\n");
}
