import Fastify from "fastify";
import { ZodError } from "zod";
import { healthRoutes } from "./routes/health.js";
import { taskRoutes } from "./routes/tasks.js";
import { prisma } from "./lib/prisma.js";

export const buildApp = () => {
  const app = Fastify({
    logger: true,
  });

  // Disconnect Prisma when the Fastify application closes.
  app.addHook("onClose", async () => {
    await prisma.$disconnect();
  });

  // Centralize error handling.
  app.setErrorHandler((error, request, reply) => {
    request.log.error(error);

    // Handle Zod validation errors.
    if (error instanceof ZodError) {
      return reply.status(400).send({
        status: "error",
        message: "Validation failed",
        errors: error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    const isClientError =
      error instanceof Error &&
      "statusCode" in error &&
      typeof error.statusCode === "number" &&
      error.statusCode >= 400 &&
      error.statusCode < 500;

    const statusCode = isClientError
      ? (error as Error & { statusCode: number }).statusCode
      : 500;

    const message =
      isClientError && error instanceof Error
        ? error.message
        : "Internal server error";

    return reply.status(statusCode).send({
      status: "error",
      message,
    });
  });

  // Register route plugins.
  app.register(healthRoutes);
  app.register(taskRoutes);

  return app;
};
