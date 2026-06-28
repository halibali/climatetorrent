export type MaturityLevel = {
  level: number;
  label: string;
  description: string;
};

export const MATURITY_LEVELS = [
  {
    level: 0,
    label: "Seed idea",
    description: "A scoped idea exists, but mechanism details are still thin."
  },
  {
    level: 1,
    label: "Mechanism described",
    description: "The proposed physical, chemical, or biological mechanism is stated."
  },
  {
    level: 2,
    label: "Evidence linked",
    description: "Public references support or challenge key claims."
  },
  {
    level: 3,
    label: "Risks identified",
    description: "Safety, side effects, and failure modes are named."
  },
  {
    level: 4,
    label: "Cost and scale estimated",
    description: "First-pass cost and scale assumptions are available."
  },
  {
    level: 5,
    label: "Prototype plan written",
    description: "A practical prototype plan exists."
  },
  {
    level: 6,
    label: "Test protocol available",
    description: "A reproduction or measurement protocol is available."
  },
  {
    level: 7,
    label: "Independently reviewed",
    description: "Someone other than the author has reviewed the idea."
  },
  {
    level: 8,
    label: "Lab tested",
    description: "A lab test has produced structured results."
  },
  {
    level: 9,
    label: "Field tested",
    description: "A field or operational environment test has produced results."
  },
  {
    level: 10,
    label: "Deployment candidate",
    description: "The idea has enough evidence and review to be considered for deployment."
  }
] satisfies MaturityLevel[];

export type MaturitySignals = {
  mechanismDescribed: boolean;
  evidenceLinked: boolean;
  risksIdentified: boolean;
  costAndScaleEstimated: boolean;
  prototypePlanWritten: boolean;
  testProtocolAvailable: boolean;
  independentlyReviewed: boolean;
  labTested: boolean;
  fieldTested: boolean;
  deploymentCandidate: boolean;
};

export function calculateMaturityLevel(signals: MaturitySignals): number {
  const orderedSignals = [
    signals.mechanismDescribed,
    signals.evidenceLinked,
    signals.risksIdentified,
    signals.costAndScaleEstimated,
    signals.prototypePlanWritten,
    signals.testProtocolAvailable,
    signals.independentlyReviewed,
    signals.labTested,
    signals.fieldTested,
    signals.deploymentCandidate
  ];

  let level = 0;
  for (const signal of orderedSignals) {
    if (!signal) {
      return level;
    }
    level += 1;
  }

  return level;
}

export function maturityLabel(level: number) {
  return MATURITY_LEVELS[Math.max(0, Math.min(10, level))].label;
}
