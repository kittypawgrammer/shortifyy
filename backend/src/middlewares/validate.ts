import { NextFunction, Request, Response } from "express";
import { ZodType } from "zod";

type Source = "body" | "params";

// Validates req[source] against a Zod schema; replaces it with the parsed value
export const validate =
  (schema: ZodType, source: Source = "body") =>
  (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[source] ?? {});

    if (!result.success) {
      res.status(400).json({
        message: "Validation failed",
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message
        }))
      });
      return;
    }

    if (source === "body") {
      req.body = result.data;
    }
    next();
  };
