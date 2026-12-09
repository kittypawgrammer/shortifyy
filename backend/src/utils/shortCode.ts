import { randomBytes } from "crypto";
import { SHORT_CODE_LENGTH } from "../constants/shortCode";

// Random URL-safe base64 characters (A-Z, a-z, 0-9, -, _)
export const generateShortCode = (): string =>
  randomBytes(Math.ceil((SHORT_CODE_LENGTH * 3) / 4))
    .toString("base64url")
    .slice(0, SHORT_CODE_LENGTH);
