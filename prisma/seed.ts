import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { slugify } from "../src/lib/slug";

const prisma = new PrismaClient();

async function main() {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;

  if (!username || !password) {
    throw new Error("ADMIN_USERNAME and ADMIN_PASSWORD must be set in .env");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  await prisma.user.upsert({
    where: { username },
    update: {},
    create: { username, password: passwordHash },
  });

  const skillCount = await prisma.skill.count();
  if (skillCount === 0) {
    await prisma.skill.create({
      data: {
        name: "JavaScript",
        category: "Language",
        level: 90,
        description: "Primary scripting language for web development.",
        projects: "Portfolio, YOTA Website",
      },
    });
  }

  const projectCount = await prisma.project.count();
  if (projectCount === 0) {
    await prisma.project.create({
      data: {
        slug: slugify("MedZone"),
        title: "MedZone",
        description:
          "Alzheimer and Brain Stroke Prediction using Flutter, Python, FastAPI, and ONNX.",
        techStack: "Flutter, Python, FastAPI, ONNX",
        problem: "Early neurological screening tools are often inaccessible.",
        solution: "Built a cross-platform app with on-device ML inference.",
        impact: "Demonstrated full mobile + ML pipeline delivery.",
        featured: true,
      },
    });
  }

  const heroCount = await prisma.hero.count();
  if (heroCount === 0) {
    await prisma.hero.create({
      data: {
        name: "Abdullah Bin Zubair Hashmi",
        title: "Full Stack Developer",
        intro:
          "I build high-performance, dynamic digital experiences bridging elegant design and complex backend engineering.",
        openToWork: true,
      },
    });
  }

  console.log("Database seeded successfully.");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
