"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { setAdminSession, clearAdminSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { slugify } from "@/lib/slug";

export async function seedDatabase() {
  const count = await prisma.user.count();
  if (count > 0) return;

  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  if (!username || !password) {
    console.warn("Skipping seed: ADMIN_USERNAME and ADMIN_PASSWORD must be set.");
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.user.create({
    data: { username, password: passwordHash },
  });

  const rawSkills = [
    { name: "JavaScript", category: "Language" },
    { name: "TypeScript", category: "Language" },
    { name: "Python", category: "Language" },
    { name: "React.js", category: "Framework" },
    { name: "Next.js", category: "Framework" },
    { name: "Three.js", category: "Animation" },
    { name: "Tailwind", category: "Styling" },
    { name: "PostgreSQL", category: "Database" },
  ];

  await Promise.all(
    rawSkills.map((skill) =>
      prisma.skill.create({
        data: {
          name: skill.name,
          category: skill.category,
          level: 80 + Math.floor(Math.random() * 15),
          description: `Proficient in ${skill.name}.`,
          projects: "Portfolio, Various Projects",
        },
      })
    )
  );

  const PROJECTS = [
    {
      title: "MedZone",
      description: "Alzheimer and Brain Stroke Prediction using Flutter, Python, FastAPI, and ONNX.",
      techStack: "Flutter, Python, FastAPI, ONNX",
      problem: "Early detection of neurological conditions is difficult without accessible screening tools.",
      solution: "Built a cross-platform app with ML inference for risk prediction.",
      impact: "Demonstrated end-to-end mobile + ML pipeline delivery.",
    },
    {
      title: "Trust Nexus HRMS",
      description: "Frontend Developer intern project utilizing Next.js, Tailwind CSS, TypeScript, and Redux.",
      techStack: "Next.js, TypeScript, Tailwind CSS, Redux",
      problem: "HR teams needed a modern interface for employee management workflows.",
      solution: "Implemented modular UI components and Redux state management.",
      impact: "Delivered production-ready HRMS frontend during internship.",
    },
    {
      title: "Hotel Management",
      description: "Comprehensive management system powered by Django, React.js, and Tailwind CSS.",
      techStack: "Django, React, Tailwind CSS, PostgreSQL",
      problem: "Hotels needed unified booking and operations tooling.",
      solution: "Full-stack system with Django API and React dashboard.",
      impact: "End-to-end property management prototype.",
    },
  ];

  await Promise.all(
    PROJECTS.map((project) =>
      prisma.project.create({
        data: {
          slug: slugify(project.title),
          title: project.title,
          description: project.description,
          techStack: project.techStack,
          problem: project.problem,
          solution: project.solution,
          impact: project.impact,
          featured: true,
        },
      })
    )
  );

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

export async function login(formData: FormData) {
  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  if (!username || !password) {
    return { error: "Username and password are required." };
  }

  const user = await prisma.user.findUnique({ where: { username } });
  if (!user) {
    return { error: "Invalid credentials." };
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return { error: "Invalid credentials." };
  }

  await setAdminSession();
  redirect("/admin");
}

export async function logout() {
  await clearAdminSession();
  redirect("/");
}
