
import { pool } from "../config/db";
import { SHORT_CODE_MAX_LENGTH } from "../constants/shortCode";

export const initializeDatabase = async (): Promise<void> => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS urls (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

                original_url TEXT NOT NULL,

                short_code VARCHAR(${SHORT_CODE_MAX_LENGTH}) NOT NULL UNIQUE,

                created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

                expires_at TIMESTAMPTZ,

                click_count INTEGER NOT NULL DEFAULT 0,

                CONSTRAINT check_expiry_date
                    CHECK (
                        expires_at IS NULL
                        OR expires_at > created_at
                    ),

                CONSTRAINT check_click_count
                    CHECK (click_count >= 0)
            );
        `);

        await pool.query(`
            CREATE INDEX IF NOT EXISTS idx_urls_expires_at
            ON urls (expires_at)
            WHERE expires_at IS NOT NULL;
        `);

        console.log("Database tables initialized successfully!");

    } catch (error) {
        console.error("Database initialization failed:", error);
        throw error;
    }
};
