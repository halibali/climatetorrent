import { z } from "zod";
import { youtubeUrlSchema } from "./video";

export const targetGasSchema = z.enum(["CO2", "CH4", "N2O", "MIXED"]);

export const referenceSourceTypeSchema = z.enum([
  "PAPER",
  "DATASET",
  "GITHUB",
  "PATENT",
  "LAB_NOTE",
  "VIDEO",
  "EXTERNAL_DOCUMENT",
  "OTHER"
]);

const httpUrl = z
  .string()
  .trim()
  .url()
  .refine((value) => value.startsWith("http://") || value.startsWith("https://"), {
    message: "Only HTTP and HTTPS links are supported in the MVP."
  });

export const referenceLinkSchema = z.object({
  url: httpUrl,
  title: z.string().trim().min(3).max(180),
  sourceType: referenceSourceTypeSchema,
  description: z.string().trim().max(1200).optional(),
  archiveUrl: httpUrl.optional(),
  contentHash: z.string().trim().max(160).optional(),
  claimSupported: z.string().trim().min(12).max(1200)
});

const offScopeTerms = [
  "activism",
  "deforestation",
  "overfishing",
  "lifestyle",
  "politics",
  "political",
  "campaign"
];

export const ideaSubmissionSchema = z
  .object({
    title: z.string().trim().min(8).max(140),
    shortSummary: z.string().trim().min(24).max(700),
    targetGas: targetGasSchema,
    mechanismType: z.string().trim().min(3).max(120),
    whyItMightScale: z.string().trim().min(24).max(1200),
    whatCouldGoWrong: z.string().trim().min(12).max(1200),
    currentEvidenceLevel: z.string().trim().min(3).max(500),
    plainLanguagePitch: z.string().trim().min(12).max(360).optional(),
    whyPeopleShouldCare: z.string().trim().min(12).max(700).optional(),
    youtubeVideoUrl: youtubeUrlSchema.optional(),
    publicReferenceLinks: z.array(referenceLinkSchema).max(20).default([]),
    desiredNextTasks: z.array(z.string().trim().min(3).max(120)).max(12)
  })
  .superRefine((value, context) => {
    const searchable = [
      value.title,
      value.shortSummary,
      value.mechanismType,
      value.whyItMightScale,
      value.whatCouldGoWrong,
      value.currentEvidenceLevel,
      value.desiredNextTasks.join(" ")
    ]
      .join(" ")
      .toLowerCase();

    const matchedTerm = offScopeTerms.find((term) => searchable.includes(term));
    if (matchedTerm) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Off-scope term detected: ${matchedTerm}. Climate Torrent is only for greenhouse-gas removal engineering ideas.`
      });
    }
  });

export type IdeaSubmission = z.infer<typeof ideaSubmissionSchema>;
export type ReferenceLinkInput = z.infer<typeof referenceLinkSchema>;
