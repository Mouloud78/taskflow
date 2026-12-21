import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { z } from "zod";

// Locate the backend directory independently of the working directory.
const currentDirectory = dirname(fileURLToPath(import.meta.url));
const envFilePath = resolve(currentDirectory, "../../.env");

// Load the local environment file if it exists.
try {
  process.loadEnvFile(envFilePath);
} catch (error) {
  if (error instanceof Error && "code" in error && error.code === "ENOENT") {
    // The .env file is optional in production.
    // Environment variables can be provided by the deployment platform.
  } else {
    throw error;
  }
}

// Define and validate environment variables.
const envSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),

  HOST: z.string().min(1).default("127.0.0.1"),

  DATABASE_URL: z
    .url()
    .refine(
      (value) =>
        value.startsWith("postgresql://") || value.startsWith("postgres://"),
      {
        message: "DATABASE_URL must be a valid PostgreSQL connection URL",
      },
    ),
});

// Validate the environment.
export const env = envSchema.parse(process.env);
