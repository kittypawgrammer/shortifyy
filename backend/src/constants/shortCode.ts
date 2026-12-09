// Single source of truth for short-code format
export const SHORT_CODE_LENGTH = 8; // generated codes (6 random bytes -> 8 base64url chars)
export const SHORT_CODE_MAX_LENGTH = 10; // DB column size and accepted lookup length
export const SHORT_CODE_PATTERN = /^[A-Za-z0-9_-]+$/;
