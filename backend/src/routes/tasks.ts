import type { FastifyPluginAsync } from "fastify";
import { prisma } from "../lib/prisma.js";
import { createTaskSchema } from "../schemas/task.schema.js";
import { validate } from "../utils/validate.js";

// Define the task routes plugin.
export const taskRoutes: FastifyPluginAsync = async (app) => {
  // Create a task.
  app.post("/tasks", async (request, reply) => {
    // Validate the request body.
    const taskData = validate(createTaskSchema, request.body);

    // Check whether the project exists.
    const project = await prisma.project.findUnique({
      where: {
        id: taskData.projectId,
      },
    });

    // Return 404 if the project does not exist.
    if (!project) {
      return reply.code(404).send({
        status: "error",
        message: "Project not found",
      });
    }

    // Save the task in the database.
    const task = await prisma.task.create({
      data: {
        title: taskData.title,
        priority: taskData.priority,
        projectId: taskData.projectId,

        ...(taskData.description !== undefined && {
          description: taskData.description,
        }),
      },
    });

    // Return the created task.
    return reply.code(201).send({
      status: "success",
      data: task,
    });
  });
};
