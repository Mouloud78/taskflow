import Fastify from "fastify";
import { healthRoutes } from "./routes/health.js";

export const buildApp = () => {
  const app = Fastify({
    logger: true,
  });

  // Centralize error handling.
  app.setErrorHandler((error, request, reply) => {
    request.log.error(error);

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

    reply.status(statusCode).send({
      status: "error",
      message,
    });
  });

  // Register route plugins.
  app.register(healthRoutes);

  return app;
};
