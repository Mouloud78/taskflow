import { describe, expect, it } from "vitest";
import { createTaskSchema } from "../src/schemas/task.schema.js";

const validProjectId = "5198f395-b14b-472f-813f-cbf3444e71f0";

describe("Create task schema", () => {
  it("should accept valid task data", () => {
    const result = createTaskSchema.safeParse({
      title: "Prepare project documentation",
      description: "Write the initial documentation.",
      priority: "high",
      projectId: validProjectId,
    });

    expect(result.success).toBe(true);
  });

  it("should accept task data without an optional description", () => {
    const result = createTaskSchema.safeParse({
      title: "Prepare project documentation",
      priority: "medium",
      projectId: validProjectId,
    });

    expect(result.success).toBe(true);
  });

  it("should trim whitespace from the title", () => {
    const result = createTaskSchema.safeParse({
      title: "  Prepare documentation  ",
      priority: "low",
      projectId: validProjectId,
    });

    expect(result.success).toBe(true);

    if (result.success) {
      expect(result.data.title).toBe("Prepare documentation");
    }
  });

  it("should reject a title shorter than 3 characters", () => {
    const result = createTaskSchema.safeParse({
      title: "AB",
      priority: "low",
      projectId: validProjectId,
    });

    expect(result.success).toBe(false);
  });

  it("should reject a title longer than 120 characters", () => {
    const result = createTaskSchema.safeParse({
      title: "A".repeat(121),
      priority: "low",
      projectId: validProjectId,
    });

    expect(result.success).toBe(false);
  });

  it("should reject an invalid priority", () => {
    const result = createTaskSchema.safeParse({
      title: "Prepare documentation",
      priority: "urgent",
      projectId: validProjectId,
    });

    expect(result.success).toBe(false);
  });

  it("should reject a missing title", () => {
    const result = createTaskSchema.safeParse({
      priority: "medium",
      projectId: validProjectId,
    });

    expect(result.success).toBe(false);
  });

  it("should reject an invalid project ID", () => {
    const result = createTaskSchema.safeParse({
      title: "Prepare documentation",
      priority: "medium",
      projectId: "not-a-valid-uuid",
    });

    expect(result.success).toBe(false);
  });

  it("should reject a missing project ID", () => {
    const result = createTaskSchema.safeParse({
      title: "Prepare documentation",
      priority: "medium",
    });

    expect(result.success).toBe(false);
  });
});
