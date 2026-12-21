import { buildApp } from "./app.js";
import { env } from "./config/env.js";
import { prisma } from "./lib/prisma.js";

// Build the application.
const app = buildApp();

// Start the server.
const start = async (): Promise<void> => {
  try {
    // Connect to PostgreSQL before starting the server.
    await prisma.$connect();

    await app.listen({
      port: env.PORT,
      host: env.HOST,
    });
  } catch (error) {
    app.log.error(error);

    // Close the application and release resources.
    await app.close();

    process.exit(1);
  }
};

// Start the application.
await start();
