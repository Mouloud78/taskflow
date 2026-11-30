import type { FastifyPluginAsync } from "fastify";

// Define the health route plugin.
export const healthRoutes: FastifyPluginAsync = async (app) => {
  app.get("/health", async () => {
    return {
      status: "ok",
      application: "TaskFlow",
    };
  });
};
