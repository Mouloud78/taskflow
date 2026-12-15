import { describe, expect, it } from "vitest";
import { createTaskSchema } from "../src/schemas/task.schema.js";

describe("Create task schema", () => {
  it("should accept valid task data", () => {
    const result = createTaskSchema.safeParse({
      title: "Prepare project documentation",
      description: "Write the initial documentation.",
      priority: "high",
    });

    expect(result.success).toBe(true);
  });

  it("should accept task data without an optional description", () => {
    const result = createTaskSchema.safeParse({
      title: "Prepare project documentation",
      priority: "medium",
    });

    expect(result.success).toBe(true);
  });

  it("should trim whitespace from the title", () => {
    const result = createTaskSchema.safeParse({
      title: "  Prepare documentation  ",
      priority: "low",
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
    });

    expect(result.success).toBe(false);
  });

  it("should reject a title longer than 120 characters", () => {
    const result = createTaskSchema.safeParse({
      title: "A".repeat(121),
      priority: "low",
    });

    expect(result.success).toBe(false);
  });

  it("should reject an invalid priority", () => {
    const result = createTaskSchema.safeParse({
      title: "Prepare documentation",
      priority: "urgent",
    });

    expect(result.success).toBe(false);
  });

  it("should reject a missing title", () => {
    const result = createTaskSchema.safeParse({
      priority: "medium",
    });

    expect(result.success).toBe(false);
  });
});
