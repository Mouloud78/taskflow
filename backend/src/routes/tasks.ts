import type { FastifyPluginAsync } from "fastify";
import { createTaskSchema } from "../schemas/task.schema.js";
import { validate } from "../utils/validate.js";

// Define the task routes plugin.
export const taskRoutes: FastifyPluginAsync = async (app) => {
  // Create a task.
  app.post("/tasks", async (request, reply) => {
    const taskData = validate(createTaskSchema, request.body);

    return reply.code(201).send({
      status: "success",
      data: taskData,
    });
  });
};
