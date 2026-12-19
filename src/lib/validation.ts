import { z } from "zod";
export const CATEGORIES = ["WORK", "PERSONAL", "EDUCATION", "SHOPPING", "HEALTH", "OTHER"] as const;
export const STATUSES = ["PENDING", "IN_PROGRESS", "COMPLETED"] as const;
export const PRIORITIES = ["LOW", "MEDIUM", "HIGH"] as const;
export const label = (v: string) => v.charAt(0) + v.slice(1).toLowerCase().replace("_", " ");

export const taskSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(120),
  description: z.string().trim().max(1000).optional().transform((v) => v || null),
  status: z.enum(STATUSES),
  priority: z.enum(PRIORITIES),
  category: z.enum(CATEGORIES),
  dueDate: z.string().optional().transform((v) => (v ? new Date(v) : null)),
});
export const authSchema = z.object({
  name: z.string().trim().min(1, "Name is required").optional(),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});
