import { z } from "zod";

// Define the schema for creating a task.
export const createTaskSchema = z.object({
  title: z.string().trim().min(3).max(120),

  description: z.string().trim().max(1000).optional(),

  priority: z.enum(["low", "medium", "high"]),

  projectId: z.uuid(),
});

// Infer the TypeScript type from the validation schema.
export type CreateTaskInput = z.infer<typeof createTaskSchema>;
