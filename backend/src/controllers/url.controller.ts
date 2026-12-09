import { Request, Response } from "express";
import {
  createUrl,
  findUrlByShortCode,
  incrementClickCount
} from "../services/url.service";
import { CreateUrlInput } from "../validators/url.validator";
import { asyncHandler } from "../utils/asyncHandler";

// Short code is validated by the validate() middleware before reaching here
const getShortCode = (req: Request): string => req.params.shortCode as string;

// Look up a URL by the request's short code; sends 404 and returns null if missing
const findOr404 = async (req: Request, res: Response) => {
  const url = await findUrlByShortCode(getShortCode(req));
  if (!url) {
    res.status(404).json({ message: "Short URL not found" });
    return null;
  }
  return url;
};

// Create a shortened URL
export const createShortUrl = asyncHandler(async (req, res) => {
  // Body already validated by the validate() middleware
  const { originalUrl, expiresAt } = req.body as CreateUrlInput;

  const url = await createUrl(originalUrl, expiresAt ?? null);

  res.status(201).json({
    message: "Short URL created successfully",
    data: {
      originalUrl: url.original_url,
      shortCode: url.short_code,
      shortUrl: `${req.protocol}://${req.get("host")}/${url.short_code}`
    }
  });
});

// Get URL details using short code
export const getUrlByShortCode = asyncHandler(async (req, res) => {
  const url = await findOr404(req, res);
  if (!url) return;

  res.status(200).json({ data: url });
});

// Redirect to the original URL
export const redirectUrl = asyncHandler(async (req, res) => {
  const url = await findOr404(req, res);
  if (!url) return;

  if (url.expires_at && new Date(url.expires_at) <= new Date()) {
    res.status(410).json({ message: "Short URL has expired" });
    return;
  }

  incrementClickCount(getShortCode(req)).catch((e) =>
    console.error("Click count error:", e)
  );

  res.redirect(302, url.original_url);
});
