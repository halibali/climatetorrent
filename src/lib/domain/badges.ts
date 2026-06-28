export type BadgeDefinition = {
  key: string;
  name: string;
  description: string;
};

export const BADGES = [
  {
    key: "idea-seeder",
    name: "Idea Seeder",
    description: "Submitted at least one scoped greenhouse-gas removal idea."
  },
  {
    key: "mechanism-builder",
    name: "Mechanism Builder",
    description: "Added mechanism details that make an idea easier to test."
  },
  {
    key: "evidence-hunter",
    name: "Evidence Hunter",
    description: "Linked multiple public references to support or challenge claims."
  },
  {
    key: "cost-modeler",
    name: "Cost Modeler",
    description: "Added cost or scale estimates."
  },
  {
    key: "safety-reviewer",
    name: "Safety Reviewer",
    description: "Added risk or side-effect analysis."
  },
  {
    key: "red-team",
    name: "Red Team",
    description: "Contributed a red-team critique."
  },
  {
    key: "prototype-planner",
    name: "Prototype Planner",
    description: "Wrote a concrete prototype plan."
  },
  {
    key: "reproducer",
    name: "Reproducer",
    description: "Added or ran a reproduction or test protocol."
  },
  {
    key: "local-agent-runner",
    name: "Local Agent Runner",
    description: "Ran an agent task outside the site and pasted back results."
  },
  {
    key: "carbon-cartographer",
    name: "Carbon Cartographer",
    description: "Improved context, summaries, or translations for discovery."
  }
] satisfies BadgeDefinition[];

export type BadgeStats = {
  submittedIdeas: number;
  mechanismDetails: number;
  referenceLinks: number;
  costEstimates: number;
  riskAnalyses: number;
  redTeamCritiques: number;
  prototypePlans: number;
  testProtocols: number;
  agentOutputs: number;
  contextImprovements: number;
  translations: number;
};

const badgeByKey = new Map(BADGES.map((badge) => [badge.key, badge]));

function badge(key: string) {
  const found = badgeByKey.get(key);
  if (!found) {
    throw new Error(`Unknown badge key: ${key}`);
  }
  return found;
}

export function assignBadges(stats: BadgeStats): BadgeDefinition[] {
  const earned: BadgeDefinition[] = [];

  if (stats.submittedIdeas >= 1) earned.push(badge("idea-seeder"));
  if (stats.mechanismDetails >= 1) earned.push(badge("mechanism-builder"));
  if (stats.referenceLinks >= 3) earned.push(badge("evidence-hunter"));
  if (stats.costEstimates >= 1) earned.push(badge("cost-modeler"));
  if (stats.riskAnalyses >= 1) earned.push(badge("safety-reviewer"));
  if (stats.redTeamCritiques >= 1) earned.push(badge("red-team"));
  if (stats.prototypePlans >= 1) earned.push(badge("prototype-planner"));
  if (stats.testProtocols >= 1) earned.push(badge("reproducer"));
  if (stats.agentOutputs >= 1) earned.push(badge("local-agent-runner"));
  if (stats.contextImprovements >= 3 || stats.translations >= 1) {
    earned.push(badge("carbon-cartographer"));
  }

  return earned;
}
