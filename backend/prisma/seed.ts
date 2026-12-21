import "dotenv/config";
import argon2 from "argon2";
import { prisma } from "../src/lib/prisma.js";

// Read a required environment variable.
const getRequiredEnv = (name: string): string => {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
};

// Seed the initial development data.
const seed = async (): Promise<void> => {
  const name = getRequiredEnv("SEED_USER_NAME");
  const email = getRequiredEnv("SEED_USER_EMAIL").toLowerCase();
  const password = getRequiredEnv("SEED_USER_PASSWORD");
  const projectName = getRequiredEnv("SEED_PROJECT_NAME");

  // Hash the password using Argon2id.
  const passwordHash = await argon2.hash(password, {
    type: argon2.argon2id,
  });

  // Find or create the development user.
  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      name,
      email,
      passwordHash,
    },
  });

  // Find or create the user's development project.
  const existingProject = await prisma.project.findFirst({
    where: {
      ownerId: user.id,
      name: projectName,
    },
  });

  const project =
    existingProject ??
    (await prisma.project.create({
      data: {
        name: projectName,
        ownerId: user.id,
      },
    }));

  console.log("Seed completed successfully.");
  console.log(`User: ${user.email}`);
  console.log(`Project: ${project.name}`);
  console.log(`Project ID: ${project.id}`);
};

// Execute the seed and release the database connection.
try {
  await seed();
} catch (error) {
  console.error("Seed failed:", error);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
