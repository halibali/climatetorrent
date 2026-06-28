import { describe, expect, it } from "vitest";
import {
  buildIdeaVideoPrompt,
  getYouTubeEmbedUrl,
  youtubeUrlSchema
} from "../video";

describe("video creator skill", () => {
  it("accepts YouTube links and rejects non-YouTube links", () => {
    expect(youtubeUrlSchema.safeParse("https://www.youtube.com/watch?v=abc123DEF_0").success).toBe(
      true
    );
    expect(youtubeUrlSchema.safeParse("https://example.org/video").success).toBe(false);
  });

  it("converts supported YouTube URLs into embed URLs", () => {
    expect(getYouTubeEmbedUrl("https://youtu.be/abc123DEF_0")).toBe(
      "https://www.youtube.com/embed/abc123DEF_0"
    );
    expect(getYouTubeEmbedUrl("https://www.youtube.com/watch?v=abc123DEF_0")).toBe(
      "https://www.youtube.com/embed/abc123DEF_0"
    );
  });

  it("builds a plain-language video brief that asks viewers to help", () => {
    const prompt = buildIdeaVideoPrompt({
      title: "Basalt fines",
      targetGas: "CO2",
      mechanismType: "Mineral carbonation",
      plainLanguagePitch: "Can leftover rock dust lock away carbon dioxide?",
      whyPeopleShouldCare:
        "The idea could turn an industrial waste stream into a testable climate tool.",
      shortSummary: "Test basalt fines near concrete recycling workflows.",
      whatCouldGoWrong: "Dust, leaching, and slow reaction rates.",
      desiredNextTasks: ["cost model", "test protocol"]
    });

    expect(prompt).toContain("motivated teenager");
    expect(prompt).toContain("AI access");
    expect(prompt).toContain("unverified");
    expect(prompt).toContain("pick a task");
  });
});
