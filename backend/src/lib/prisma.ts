import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";
import { env } from "../config/env.js";

// Configure the PostgreSQL adapter.
const adapter = new PrismaPg({
  connectionString: env.DATABASE_URL,
});

// Create one reusable Prisma Client instance.
export const prisma = new PrismaClient({
  adapter,
});
