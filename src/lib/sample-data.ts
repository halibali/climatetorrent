import { BADGES } from "@/lib/domain/badges";
import { generateCompactContext } from "@/lib/domain/context";
import { MATURITY_LEVELS, maturityLabel } from "@/lib/domain/maturity";
import { buildAgentPrompt } from "@/lib/domain/prompt";
import { buildIdeaVideoPrompt } from "@/lib/domain/video";

export type ReferenceRecord = {
  id: string;
  url: string;
  title: string;
  sourceType: string;
  description: string;
  archiveUrl?: string;
  claimSupported: string;
  claimStatus: "Unverified" | "Supported" | "Challenged";
};

export type TaskRecord = {
  id: string;
  title: string;
  type: string;
  compactContext: string;
  selectedReferences: ReferenceRecord[];
  prompt: string;
  expectedOutputFormat: Record<string, unknown>;
};

export type IdeaRecord = {
  id: string;
  slug: string;
  title: string;
  shortSummary: string;
  plainLanguagePitch: string;
  whyPeopleShouldCare: string;
  youtubeVideoUrl?: string;
  videoPrompt: string;
  targetGas: "CO2" | "CH4" | "N2O" | "mixed";
  mechanismType: string;
  whyItMightScale: string;
  whatCouldGoWrong: string;
  currentEvidenceLevel: string;
  desiredNextTasks: string[];
  maturityLevel: number;
  impactScore: number;
  ownerUsername: string;
  references: ReferenceRecord[];
  compactContext: string;
  contextVersions: string[];
  tasks: TaskRecord[];
  needs: string[];
  tags: string[];
};

const basaltReferences: ReferenceRecord[] = [
  {
    id: "ref-basalt-1",
    url: "https://www.nature.com/articles/s41467-020-16510-3",
    title: "Mineral carbonation and enhanced weathering review",
    sourceType: "Paper",
    description: "Reference framing for mineral carbonation pathways.",
    claimSupported: "Carbonate formation can store CO2 durably.",
    claimStatus: "Unverified"
  },
  {
    id: "ref-basalt-2",
    url: "https://github.com/openclimatedata",
    title: "Open climate data repositories",
    sourceType: "GitHub",
    description: "Potential source for transparent lifecycle assumptions.",
    claimSupported: "Open datasets can support lifecycle carbon accounting.",
    claimStatus: "Unverified"
  }
];

const basaltContext = generateCompactContext(
  {
    title: "Alkaline basalt fines as concrete-adjacent CO2 mineralization",
    problemStatement:
      "Quarry fines may be an underused alkaline material stream for durable CO2 storage.",
    proposedMechanism:
      "Expose high-surface-area basalt fines to humid CO2-rich curing conditions near concrete recycling workflows.",
    keyAssumptions: [
      "Local fines are available without new mining",
      "Carbonation kinetics are measurable within weeks",
      "Leaching and dust controls are manageable"
    ],
    evidenceLinks: basaltReferences.map((reference) => ({
      title: reference.title,
      url: reference.url,
      claimSupported: reference.claimSupported
    })),
    openQuestions: [
      "Net CO2 after grinding and transport",
      "Standard leachate test selection",
      "Dust exposure controls"
    ],
    knownRisks: ["Slow kinetics", "Heavy metal leaching", "Operational dust"],
    lastMeaningfulUpdates: [
      "Added leaching protocol quest",
      "Added lifecycle carbon estimate task"
    ],
    maturityLevel: 4
  },
  1600
);

const basaltVideoPrompt = buildIdeaVideoPrompt({
  title: "Alkaline basalt fines as concrete-adjacent CO2 mineralization",
  targetGas: "CO2",
  mechanismType: "Mineral carbonation",
  plainLanguagePitch:
    "What if leftover rock dust from quarries could help lock carbon dioxide into stone?",
  whyPeopleShouldCare:
    "This idea starts with an ordinary industrial leftover and asks whether small labs, builders, and AI-assisted volunteers can make the test cheaper and clearer.",
  shortSummary:
    "Test whether alkaline basalt quarry fines can capture CO2 in humid curing environments near concrete recycling streams.",
  whatCouldGoWrong:
    "Slow kinetics, dust exposure, heavy metal leaching, and transport emissions could erase benefits.",
  desiredNextTasks: ["Cost model", "Leaching protocol", "Lifecycle carbon estimate"]
});

const basaltTasks: TaskRecord[] = [
  {
    id: "task-basalt-safety",
    title: "Draft a leaching and dust safety protocol",
    type: "Safety / Side Effects",
    compactContext: basaltContext,
    selectedReferences: basaltReferences,
    expectedOutputFormat: {
      assumptions: ["string"],
      protocolSteps: ["string"],
      redFlags: ["string"],
      measurements: ["string"],
      citations: ["url"],
      unsupportedClaims: ["string"]
    },
    prompt: buildAgentPrompt({
      role: "You are a skeptical environmental safety reviewer.",
      goal:
        "Design a first-pass leaching and dust safety protocol for basalt fines used in CO2 mineralization trials.",
      compactContext: basaltContext,
      references: basaltReferences.map((reference) => ({
        title: reference.title,
        url: reference.url,
        claimSupported: reference.claimSupported
      })),
      constraints: [
        "Use only public evidence or clearly labeled assumptions.",
        "Prefer low-cost measurements a small lab could run.",
        "Flag side effects that could make the idea unacceptable."
      ],
      outputSchema: {
        assumptions: ["string"],
        protocolSteps: ["string"],
        redFlags: ["string"],
        measurements: ["string"],
        citations: ["url"],
        unsupportedClaims: ["string"]
      }
    })
  },
  {
    id: "task-basalt-cost",
    title: "Build a first-pass cost model",
    type: "Cost Model",
    compactContext: basaltContext,
    selectedReferences: basaltReferences,
    expectedOutputFormat: {
      costDrivers: ["string"],
      lowHighEstimateUsdPerTonneCO2: "string",
      sensitivity: ["string"],
      citations: ["url"],
      unsupportedClaims: ["string"]
    },
    prompt: buildAgentPrompt({
      role: "You are a careful techno-economic analyst.",
      goal:
        "Estimate rough cost ranges and sensitivity drivers for basalt fines CO2 mineralization.",
      compactContext: basaltContext,
      references: basaltReferences.map((reference) => ({
        title: reference.title,
        url: reference.url,
        claimSupported: reference.claimSupported
      })),
      constraints: [
        "Separate material handling, transport, monitoring, and avoided disposal costs.",
        "Show uncertainty ranges.",
        "Do not assume free energy or free transport."
      ],
      outputSchema: {
        costDrivers: ["string"],
        lowHighEstimateUsdPerTonneCO2: "string",
        sensitivity: ["string"],
        citations: ["url"],
        unsupportedClaims: ["string"]
      }
    })
  }
];

const methaneReferences: ReferenceRecord[] = [
  {
    id: "ref-methane-1",
    url: "https://www.epa.gov/lmop",
    title: "Landfill methane outreach reference",
    sourceType: "External document",
    description: "Public background for landfill methane capture.",
    claimSupported: "Landfills are material methane emission sources.",
    claimStatus: "Unverified"
  }
];

const methaneContext = generateCompactContext(
  {
    title: "Biofilter retrofit cards for small landfill methane leaks",
    problemStatement:
      "Small methane leaks are often too distributed for expensive active capture systems.",
    proposedMechanism:
      "Low-cost compost or biochar-amended biofilter modules could oxidize dilute methane at vents or edges.",
    keyAssumptions: [
      "Methanotroph activity remains stable",
      "Backpressure stays within safe limits"
    ],
    evidenceLinks: methaneReferences.map((reference) => ({
      title: reference.title,
      url: reference.url,
      claimSupported: reference.claimSupported
    })),
    openQuestions: ["Winter performance", "Moisture management", "Monitoring"],
    knownRisks: ["False confidence", "Fire or gas routing hazards"],
    lastMeaningfulUpdates: ["Needs red-team critique before prototype"],
    maturityLevel: 2
  },
  1200
);

const methaneVideoPrompt = buildIdeaVideoPrompt({
  title: "Biofilter retrofit cards for small landfill methane leaks",
  targetGas: "CH4",
  mechanismType: "Methane bio-oxidation",
  plainLanguagePitch:
    "Can simple filter modules turn small landfill methane leaks into a problem communities can measure and reduce?",
  whyPeopleShouldCare:
    "Methane is powerful, local leaks are easy to ignore, and this idea asks whether volunteers can help design safer tests before anyone scales it.",
  shortSummary:
    "Explore modular biofilter retrofits for diffuse landfill methane points that are not economical for active capture.",
  whatCouldGoWrong:
    "Methane routing hazards, inconsistent oxidation, moisture failure, and monitoring gaps.",
  desiredNextTasks: ["Red-team critique", "Test protocol", "Safety review"]
});

export const ideas: IdeaRecord[] = [
  {
    id: "idea-basalt",
    slug: "alkaline-basalt-fines-in-concrete",
    title: "Alkaline basalt fines as concrete-adjacent CO2 mineralization",
    shortSummary:
      "Test whether alkaline basalt quarry fines can capture CO2 in humid curing environments near concrete recycling streams.",
    plainLanguagePitch:
      "What if leftover rock dust from quarries could help lock carbon dioxide into stone?",
    whyPeopleShouldCare:
      "It turns a familiar material stream into a practical question: can ordinary labs and AI-assisted volunteers design a cheap, safe test?",
    videoPrompt: basaltVideoPrompt,
    targetGas: "CO2",
    mechanismType: "Mineral carbonation",
    whyItMightScale:
      "The material stream may already exist near aggregate and concrete recycling infrastructure.",
    whatCouldGoWrong:
      "Slow kinetics, dust exposure, heavy metal leaching, and transport emissions could erase benefits.",
    currentEvidenceLevel: "Bench chemistry and analog mineralization literature",
    desiredNextTasks: [
      "Cost model",
      "Leaching protocol",
      "Lifecycle carbon estimate"
    ],
    maturityLevel: 4,
    impactScore: 82,
    ownerUsername: "maya",
    references: basaltReferences,
    compactContext: basaltContext,
    contextVersions: [
      basaltContext,
      "Previous context: basalt fines idea with evidence links and open questions, before leaching risks were made explicit."
    ],
    tasks: basaltTasks,
    needs: ["needs cost model", "needs red-team", "building-material ideas"],
    tags: ["building materials", "low-cost tests", "mineralization"]
  },
  {
    id: "idea-methane-biofilter",
    slug: "small-landfill-methane-biofilter-cards",
    title: "Biofilter retrofit cards for small landfill methane leaks",
    shortSummary:
      "Explore modular biofilter retrofits for diffuse landfill methane points that are not economical for active capture.",
    plainLanguagePitch:
      "Can small landfill methane leaks become something people can see, test, and help reduce?",
    whyPeopleShouldCare:
      "Methane has an outsized warming effect, and this idea gives non-specialists a concrete way to help critique safety and measurement before field tests.",
    videoPrompt: methaneVideoPrompt,
    targetGas: "CH4",
    mechanismType: "Methane bio-oxidation",
    whyItMightScale:
      "The modules could use low-cost media and inspection checklists for small facilities.",
    whatCouldGoWrong:
      "Methane routing hazards, inconsistent oxidation, moisture failure, and monitoring gaps.",
    currentEvidenceLevel: "Known biofilter literature, no prototype plan yet",
    desiredNextTasks: ["Red-team critique", "Test protocol", "Safety review"],
    maturityLevel: 2,
    impactScore: 63,
    ownerUsername: "ravi",
    references: methaneReferences,
    compactContext: methaneContext,
    contextVersions: [methaneContext],
    tasks: [
      {
        id: "task-methane-red-team",
        title: "Red-team the biofilter retrofit concept",
        type: "Red-Team Critique",
        compactContext: methaneContext,
        selectedReferences: methaneReferences,
        expectedOutputFormat: {
          criticalFailures: ["string"],
          missingEvidence: ["string"],
          saferAlternatives: ["string"],
          citations: ["url"]
        },
        prompt: buildAgentPrompt({
          role: "You are an adversarial reviewer for methane mitigation safety.",
          goal:
            "Find reasons this modular landfill methane biofilter idea could fail or create harm.",
          compactContext: methaneContext,
          references: methaneReferences.map((reference) => ({
            title: reference.title,
            url: reference.url,
            claimSupported: reference.claimSupported
          })),
          constraints: [
            "Prioritize safety and measurement failures.",
            "Flag unsupported claims.",
            "Suggest the smallest useful next test only if the idea survives critique."
          ],
          outputSchema: {
            criticalFailures: ["string"],
            missingEvidence: ["string"],
            saferAlternatives: ["string"],
            citations: ["url"]
          }
        })
      }
    ],
    needs: ["needs red-team", "low-risk ideas"],
    tags: ["methane", "biofilter", "monitoring"]
  }
];

export const quests = [
  {
    id: "quest-cost",
    title: "Add a transparent cost model",
    reward: 15,
    type: "Cost Model",
    ideaSlug: "alkaline-basalt-fines-in-concrete"
  },
  {
    id: "quest-red-team",
    title: "Red-team a weak assumption",
    reward: 20,
    type: "Red-Team Critique",
    ideaSlug: "small-landfill-methane-biofilter-cards"
  },
  {
    id: "quest-context",
    title: "Improve compact context under 4,000 characters",
    reward: 10,
    type: "Context Compaction",
    ideaSlug: "alkaline-basalt-fines-in-concrete"
  }
];

export const leaderboard = [
  {
    username: "maya",
    displayName: "Maya Chen",
    points: 125,
    pending: 15,
    badges: ["Idea Seeder", "Cost Modeler", "Safety Reviewer"]
  },
  {
    username: "ravi",
    displayName: "Ravi Shah",
    points: 90,
    pending: 20,
    badges: ["Red Team", "Evidence Hunter"]
  },
  {
    username: "admin",
    displayName: "Demo Admin",
    points: 180,
    pending: 0,
    badges: ["Carbon Cartographer", "Local Agent Runner"]
  }
];

export const profileByUsername = new Map(
  leaderboard.map((profile) => [profile.username, profile])
);

export const discoveryFilters = [
  "CO2",
  "CH4",
  "N2O",
  "mixed",
  "Mineral carbonation",
  "Methane bio-oxidation",
  "highest impact score",
  "most underdeveloped",
  "needs red-team",
  "needs cost model",
  "building-material ideas",
  "low-risk ideas"
];

export function findIdea(idOrSlug: string) {
  return ideas.find((idea) => idea.id === idOrSlug || idea.slug === idOrSlug);
}

export function maturitySummary(level: number) {
  return `${level}/10 - ${maturityLabel(level)}`;
}

export const maturityLevels = MATURITY_LEVELS;
export const badges = BADGES;
