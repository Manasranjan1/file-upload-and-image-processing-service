import { z } from "zod";

export const createFileSchema = z.object({
  filename: z.string().trim().min(1, "Filename is required"),

  contentType: z.enum([
    "image/jpeg",
    "image/png",
    "image/webp",
  ]),

  size: z.number().positive("File size must be positive").max(
    5 * 1024 * 1024,
    "File size cannot exceed 5 MB"
  ),
});

export const updateFileStatusSchema = z.object({
  status: z.enum([
    "pending",
    "processing",
    "completed",
    "failed",
  ]),
});