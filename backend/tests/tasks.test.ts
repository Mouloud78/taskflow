import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { buildApp } from "../src/app.js";
import { prisma } from "../src/lib/prisma.js";

const app = buildApp();

const projectId = "5198f395-b14b-472f-813f-cbf3444e71f0";

const createdTaskIds: string[] = [];

describe("POST /tasks", () => {
  beforeAll(async () => {
    await app.ready();

    const project = await prisma.project.findUnique({
      where: { id: projectId },
    });

    if (!project) {
      throw new Error("Test project not found. Run the database seed first.");
    }
  });

  afterAll(async () => {
    if (createdTaskIds.length > 0) {
      await prisma.task.deleteMany({
        where: {
          id: { in: createdTaskIds },
        },
      });
    }

    await app.close();
  });

  it("should create a task and return HTTP 201", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/tasks",
      payload: {
        title: "Prepare project documentation",
        description: "Write the initial documentation.",
        priority: "high",
        projectId,
      },
    });

    expect(response.statusCode).toBe(201);

    const body = response.json();

    expect(body.status).toBe("success");
    expect(body.data).toMatchObject({
      title: "Prepare project documentation",
      description: "Write the initial documentation.",
      priority: "high",
      status: "todo",
      projectId,
    });

    expect(body.data.id).toBeDefined();

    createdTaskIds.push(body.data.id);
  });

  it("should create a task without description", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/tasks",
      payload: {
        title: "Prepare project documentation 2",
        priority: "low",
        projectId,
      },
    });

    expect(response.statusCode).toBe(201);

    const body = response.json();

    expect(body.status).toBe("success");
    expect(body.data).toMatchObject({
      title: "Prepare project documentation 2",
      priority: "low",
      status: "todo",
      projectId,
    });

    expect(body.data.description).toBeNull();

    createdTaskIds.push(body.data.id);
  });

  it("should reject a task with an invalid title", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/tasks",
      payload: {
        title: "AB",
        priority: "high",
        projectId,
      },
    });

    expect(response.statusCode).toBe(400);
    expect(response.json()).toEqual({
      status: "error",
      message: "Validation failed",
      errors: [
        {
          path: "title",
          message: "Too small: expected string to have >=3 characters",
        },
      ],
    });
  });

  it("should reject a task with an invalid priority", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/tasks",
      payload: {
        title: "Prepare documentation",
        priority: "urgent",
        projectId,
      },
    });

    expect(response.statusCode).toBe(400);
    expect(response.json()).toEqual({
      status: "error",
      message: "Validation failed",
      errors: [
        {
          path: "priority",
          message: 'Invalid option: expected one of "low"|"medium"|"high"',
        },
      ],
    });
  });

  it("should return HTTP 404 when the project does not exist", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/tasks",
      payload: {
        title: "Prepare project documentation",
        priority: "high",
        projectId: "00000000-0000-4000-8000-000000000000",
      },
    });

    expect(response.statusCode).toBe(404);

    expect(response.json()).toEqual({
      status: "error",
      message: "Project not found",
    });
  });
});
