import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createUrlSchema,
  shortCodeParamSchema
} from "../src/validators/url.validator";

const accepts = (originalUrl: string) =>
  createUrlSchema.safeParse({ originalUrl }).success;

test("accepts http and https URLs", () => {
  assert.ok(accepts("http://example.com"));
  assert.ok(accepts("https://example.com/a?b=1"));
});

test("rejects non-web, malformed and oversized URLs", () => {
  assert.ok(!accepts("javascript:alert(1)"));
  assert.ok(!accepts("ftp://example.com"));
  assert.ok(!accepts("not a url"));
  assert.ok(!accepts(`https://example.com/${"a".repeat(2048)}`));
});

test("rejects an expiry in the past", () => {
  const result = createUrlSchema.safeParse({
    originalUrl: "https://example.com",
    expiresAt: "2000-01-01T00:00:00Z"
  });
  assert.ok(!result.success);
});

test("rejects short codes with bad characters or length", () => {
  const ok = (shortCode: string) =>
    shortCodeParamSchema.safeParse({ shortCode }).success;

  assert.ok(ok("Ab3_-xyZ"));
  assert.ok(!ok("bad.code"));
  assert.ok(!ok("a".repeat(11)));
});
