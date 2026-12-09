import { z } from "zod";
import {
  SHORT_CODE_MAX_LENGTH,
  SHORT_CODE_PATTERN
} from "../constants/shortCode";

const MAX_URL_LENGTH = 2048;

export const createUrlSchema = z.object({
  originalUrl: z
    .string({ error: "Original URL is required" })
    .trim()
    .min(1, "Original URL is required")
    .max(MAX_URL_LENGTH, `URL must be at most ${MAX_URL_LENGTH} characters`)
    .refine((value) => {
      try {
        const { protocol } = new URL(value);
        return protocol === "http:" || protocol === "https:";
      } catch {
        return false;
      }
    }, "Must be a valid http or https URL"),

  expiresAt: z
    .coerce.date({ error: "expiresAt must be a valid date" })
    .refine((d) => d.getTime() > Date.now(), "expiresAt must be in the future")
    .nullish()
});

export const shortCodeParamSchema = z.object({
  shortCode: z
    .string()
    .max(SHORT_CODE_MAX_LENGTH, "Invalid short code")
    .regex(SHORT_CODE_PATTERN, "Invalid short code")
});

export type CreateUrlInput = z.infer<typeof createUrlSchema>;
