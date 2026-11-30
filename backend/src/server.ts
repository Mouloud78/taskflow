import { buildApp } from "./app.js";
import { env } from "./config/env.js";

// Build the application.
const app = buildApp();

// Start the server.
const start = async (): Promise<void> => {
  try {
    await app.listen({
      port: env.PORT,
      host: env.HOST,
    });
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
};

// Start the application.
await start();
