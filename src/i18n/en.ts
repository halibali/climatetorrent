export const en = {
  nav: {
    home: "Climate Torrent",
    ideas: "Ideas",
    quests: "Quests",
    leaderboard: "Leaderboard",
    about: "About",
    admin: "Admin",
    submit: "Submit idea"
  },
  common: {
    browseIdeas: "Browse ideas",
    submitIdea: "Submit idea",
    pickTask: "Pick a task",
    targetGas: "Target gas",
    mechanism: "Mechanism",
    maturity: "Maturity",
    impact: "Impact",
    references: "References",
    tasks: "Tasks",
    context: "Context",
    report: "Report",
    copyPrompt: "Copy prompt",
    pasteBack: "Paste back result",
    points: "points",
    pending: "pending",
    accepted: "accepted",
    unverified: "Unverified by default"
  },
  landing: {
    mission:
      "A public quest board where anyone can use AI to make greenhouse-gas removal ideas easier to understand, test, and improve.",
    localAi:
      "Watch an idea, copy a task prompt, run it in your own AI tool, and bring back something useful.",
    scope:
      "Engineering stays under the hood: greenhouse-gas extraction, removal, storage, testing, safety, and reproducibility.",
    questBoard: "Quest board",
    topIdeas: "High-signal ideas",
    reputation: "Reputation turns careful work into visible progress."
  },
  ideas: {
    title: "Ideas people can help with",
    newTitle: "Submit an idea people can feel",
    filters: "Discovery filters",
    searchLabel: "Search ideas",
    searchPlaceholder: "Search gases, mechanisms, tasks, risks, or references",
    clearFilters: "Clear search",
    resultSingular: "idea",
    resultPlural: "ideas",
    noResultsTitle: "No matching ideas",
    noResultsBody:
      "Try a different gas, mechanism, task type, risk, reference, or discovery filter.",
    referenceWarning:
      "Climate Torrent stores public links only and does not guarantee external links remain available.",
    desiredNextTasks: "Desired next tasks",
    whatCouldGoWrong: "What could go wrong",
    whyScale: "Why it might scale",
    currentEvidence: "Current evidence level",
    authPromo: {
      eyebrow: "The first step is done",
      title:
        "Be a hero for the living world. Sign in, gather your team, and bring this idea to life.",
      body:
        "You can write the first draft without friction. To save it, earn points, join quests, invite collaborators, and keep ownership of the work, sign in or create an account. The world needs you.",
      signUp: "Sign up to save the idea",
      signIn: "Sign in to continue",
      scoreTitle: "Track your score",
      scoreBody:
        "Ideas, references, critiques, video briefs, and test plans can become points and badges.",
      teamTitle: "Bring your team",
      teamBody:
        "Turn one spark into shared work: creators, reviewers, video makers, and AI runners.",
      trustTitle: "Build trust",
      trustBody:
        "Accounts help moderation, reports, attribution, and review history stay connected.",
      formHint:
        "Drafting is the first step. Saving, scoring, quests, and team-building need an account.",
      formHintAction: "Create one now."
    },
    shareStep: {
      eyebrow: "Final step",
      title: "Share the idea page and bring people straight into the work.",
      body:
        "After the idea is saved, Climate Torrent gives it a direct page link. Share that deep link with your team, community, reviewers, and anyone ready to use their AI access for a concrete task.",
      previewLabel: "Your share link will look like this",
      hint:
        "The link opens the idea page directly, including the video, tasks, references, compact context, and share controls."
    }
  },
  tasks: {
    title: "Local agent task cards",
    expectedOutput: "Expected output",
    selectedReferences: "Selected references",
    compactContext: "Compact context",
    noCentralAi: "No central AI execution in the MVP"
  },
  context: {
    title: "Compact context",
    refresh: "Refresh compact context",
    history: "Previous versions",
    limit: "Configurable character limit"
  },
  leaderboard: {
    title: "Leaderboard",
    subtitle: "Accepted and pending contributions from the demo dataset."
  },
  admin: {
    title: "Admin review",
    queue: "Contribution queue",
    reports: "Reports",
    revoke: "Revoke points",
    validateBonus: "Validation bonus"
  },
  about: {
    title: "About Climate Torrent",
    body:
      "Climate Torrent is a small, self-hostable coordination tool for making climate engineering ideas more testable, reviewable, and reproducible."
  }
} as const;
