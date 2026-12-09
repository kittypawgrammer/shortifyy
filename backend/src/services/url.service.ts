
import { pool } from "../config/db";
import { generateShortCode } from "../utils/shortCode";

// Represents a URL record returned by PostgreSQL
export interface UrlRecord {
  id: string;
  original_url: string;
  short_code: string;
  created_at: Date;
  expires_at: Date | null;
  click_count: number;
}

// Postgres unique_violation
const UNIQUE_VIOLATION = "23505";
const MAX_CODE_ATTEMPTS = 5;

// Save a new URL under a freshly generated short code, retrying on collision
export const createUrl = async (
  originalUrl: string,
  expiresAt: Date | null = null
): Promise<UrlRecord> => {
  for (let attempt = 1; ; attempt++) {
    try {
      const result = await pool.query<UrlRecord>(
        `INSERT INTO urls (original_url, short_code, expires_at)
         VALUES ($1, $2, $3)
         RETURNING id, original_url, short_code, created_at, expires_at, click_count`,
        [originalUrl, generateShortCode(), expiresAt]
      );
      return result.rows[0];
    } catch (err) {
      const isCollision = (err as { code?: string }).code === UNIQUE_VIOLATION;
      if (!isCollision || attempt >= MAX_CODE_ATTEMPTS) throw err;
    }
  }
};

// Find an original URL using its short code
export const findUrlByShortCode = async (
  shortCode: string
): Promise<UrlRecord | null> => {
  const result = await pool.query<UrlRecord>(
    `SELECT id, original_url, short_code, created_at, expires_at, click_count
     FROM urls
     WHERE short_code = $1
     LIMIT 1`,
    [shortCode]
  );

  return result.rows[0] ?? null;
};

// Increment the click counter for a short code
export const incrementClickCount = async (shortCode: string): Promise<void> => {
  await pool.query(
    "UPDATE urls SET click_count = click_count + 1 WHERE short_code = $1",
    [shortCode]
  );
};
