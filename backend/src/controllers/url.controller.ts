import { Request, Response } from "express";
import {
  createUrl,
  findUrlByShortCode,
  incrementClickCount
} from "../services/url.service";
import { CreateUrlInput } from "../validators/url.validator";
import { asyncHandler } from "../utils/asyncHandler";
import { getCachedUrl, cacheUrl } from "../services/cache.service";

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

// Count a click in the background so it never delays or fails a redirect
const recordClick = (shortCode: string): void => {
  incrementClickCount(shortCode).catch((error) => {
    console.error("Click count update failed:", error);
  });
};

// Public base for short links; set BASE_URL when behind a proxy or custom domain
const getBaseUrl = (req: Request): string =>
  process.env.BASE_URL?.replace(/\/+$/, "") ||
  `${req.protocol}://${req.get("host")}`;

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
      shortUrl: `${getBaseUrl(req)}/${url.short_code}`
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

export const redirectUrl = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const shortCode = getShortCode(req);

    // 1. Check Redis cache first
    const cachedUrl = await getCachedUrl(shortCode);

    if (cachedUrl) {
      console.log("Cache HIT:", shortCode);
      recordClick(shortCode);
      res.redirect(302, cachedUrl);
      return;
    }

    console.log("Cache MISS:", shortCode);

    // 2. If not in Redis, fetch from PostgreSQL
    const url = await findUrlByShortCode(shortCode);

    if (!url) {
      res.status(404).json({ message: "Short URL not found" });
      return;
    }

    // 3. Check whether the URL has expired
    const now = Date.now();
    const expiresAt = url.expires_at
      ? new Date(url.expires_at).getTime()
      : null;

    if (expiresAt !== null && expiresAt <= now) {
      res.status(410).json({ message: "Short URL has expired" });
      return;
    }

    // 4. Calculate Redis TTL (maximum 1 hour)
    const oneHour = 60 * 60;

    const ttlSeconds = expiresAt
      ? Math.min(oneHour, Math.floor((expiresAt - now) / 1000))
      : oneHour;

    // 5. Cache only if there is time remaining
    if (ttlSeconds > 0) {
      await cacheUrl(shortCode, url.original_url, ttlSeconds);
    }

    // 6. Redirect to original URL
    recordClick(shortCode);
    res.redirect(302, url.original_url);

  } catch (error) {
    console.error("URL redirection error:", error);
    res.status(500).json({ message: "Failed to redirect URL" });
  }
};
