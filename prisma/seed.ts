import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { POINT_VALUES } from "../src/lib/domain/points";
import { BADGES } from "../src/lib/domain/badges";
import { buildIdeaVideoPrompt } from "../src/lib/domain/video";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("climate-torrent-demo", 10);

  const admin = await prisma.user.upsert({
    where: { email: "admin@climatetorrent.local" },
    update: {},
    create: {
      email: "admin@climatetorrent.local",
      emailVerified: new Date(),
      name: "Demo Admin",
      role: "ADMIN",
      passwordHash,
      profile: {
        create: {
          username: "admin",
          bio: "Maintains the demo Climate Torrent instance.",
          points: 180
        }
      }
    }
  });

  const contributor = await prisma.user.upsert({
    where: { email: "maya@example.org" },
    update: {},
    create: {
      email: "maya@example.org",
      emailVerified: new Date(),
      name: "Maya Chen",
      passwordHash,
      profile: {
        create: {
          username: "maya",
          bio: "Materials engineer exploring durable mineralization routes.",
          points: 125
        }
      }
    }
  });

  for (const badge of BADGES) {
    await prisma.badge.upsert({
      where: { key: badge.key },
      update: {
        name: badge.name,
        description: badge.description
      },
      create: badge
    });
  }

  const basalt = await prisma.idea.upsert({
    where: { slug: "alkaline-basalt-fines-in-concrete" },
    update: {},
    create: {
      slug: "alkaline-basalt-fines-in-concrete",
      title: "Alkaline basalt fines as concrete-adjacent CO2 mineralization",
      shortSummary:
        "Test whether alkaline basalt quarry fines can capture CO2 in humid curing environments near concrete recycling streams.",
      plainLanguagePitch:
        "What if leftover rock dust from quarries could help lock carbon dioxide into stone?",
      whyPeopleShouldCare:
        "It turns a familiar industrial leftover into a practical question people can help test with research, cost models, and safety critique.",
      videoPrompt: buildIdeaVideoPrompt({
        title: "Alkaline basalt fines as concrete-adjacent CO2 mineralization",
        targetGas: "CO2",
        mechanismType: "Mineral carbonation",
        plainLanguagePitch:
          "What if leftover rock dust from quarries could help lock carbon dioxide into stone?",
        whyPeopleShouldCare:
          "It turns a familiar industrial leftover into a practical question people can help test with research, cost models, and safety critique.",
        shortSummary:
          "Test whether alkaline basalt quarry fines can capture CO2 in humid curing environments near concrete recycling streams.",
        whatCouldGoWrong:
          "Slow kinetics, dust exposure, heavy metal leaching, and transport emissions could erase benefits.",
        desiredNextTasks: [
          "Cost model",
          "Leaching protocol",
          "Lifecycle carbon estimate"
        ]
      }),
      targetGas: "CO2",
      mechanismType: "Mineral carbonation",
      whyItMightScale:
        "Basalt fines are geographically widespread and may piggyback on existing aggregate handling infrastructure.",
      whatCouldGoWrong:
        "Slow kinetics, dust exposure, heavy metal leaching, and transport emissions could erase benefits.",
      currentEvidenceLevel: "Bench chemistry and analog mineralization literature",
      desiredNextTasks: ["Cost model", "Leaching protocol", "Lifecycle carbon estimate"],
      maturityLevel: 4,
      impactScore: 82,
      ownerId: contributor.id,
      references: {
        create: [
          {
            url: "https://www.nature.com/articles/s41467-020-16510-3",
            title: "CO2 mineralization and enhanced weathering reference",
            sourceType: "PAPER",
            description: "Open reference for mineralization framing.",
            claimSupported: "Carbonation can permanently store CO2 in carbonate minerals."
          },
          {
            url: "https://github.com/openclimatedata",
            title: "Open climate data repositories",
            sourceType: "GITHUB",
            description: "Potential source for lifecycle assumptions.",
            claimSupported: "Public datasets can support transparent carbon accounting."
          }
        ]
      },
      compactContexts: {
        create: {
          version: 1,
          characterLimit: 4000,
          content:
            "Problem: evaluate whether alkaline basalt fines can mineralize CO2 near concrete recycling workflows. Mechanism: expose high-surface-area basalt fines to CO2-rich humid curing conditions. Assumptions: local fines are available, carbonation kinetics are measurable within weeks, leaching is manageable. Evidence: mineral carbonation literature and open lifecycle datasets. Open questions: net CO2 after grinding and transport, dust controls, standardized leachate test. Risks: slow kinetics, heavy metals, operational dust. Maturity: Level 4."
        }
      }
    }
  });

  await prisma.contribution.createMany({
    data: [
      {
        userId: contributor.id,
        ideaId: basalt.id,
        kind: "SUBMIT_BASIC_IDEA",
        summary: "Submitted the initial basalt fines idea.",
        points: POINT_VALUES.SUBMIT_BASIC_IDEA,
        status: "ACCEPTED"
      },
      {
        userId: contributor.id,
        ideaId: basalt.id,
        kind: "ADD_COST_ESTIMATE",
        summary: "Added first-pass transport and handling cost assumptions.",
        points: POINT_VALUES.ADD_COST_ESTIMATE,
        status: "PENDING"
      }
    ],
    skipDuplicates: true
  });

  await prisma.agentTask.create({
    data: {
      ideaId: basalt.id,
      title: "Draft a leaching and dust safety protocol",
      type: "SAFETY_SIDE_EFFECTS",
      compactContextSnapshot:
        "Basalt fines may mineralize CO2 near concrete recycling, but safety risks include dust exposure and heavy metal leaching.",
      selectedReferenceIds: [],
      copyablePrompt:
        "You are a safety reviewer. Identify plausible leaching and dust risks for alkaline basalt fines used in CO2 mineralization trials. Return assumptions, test protocol, red flags, and cited references.",
      expectedOutputFormat: {
        assumptions: ["string"],
        protocol: ["string"],
        redFlags: ["string"],
        citations: ["url"]
      }
    }
  });

  await prisma.ideaVersion.create({
    data: {
      ideaId: basalt.id,
      version: 1,
      summary: "Initial seeded idea.",
      snapshot: {
        title: basalt.title,
        maturityLevel: 4
      }
    }
  });

  console.log(`Seeded Climate Torrent with admin ${admin.email}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
