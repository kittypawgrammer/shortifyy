import assert from "node:assert/strict";
import { test } from "node:test";
import {
  SHORT_CODE_LENGTH,
  SHORT_CODE_PATTERN
} from "../src/constants/shortCode";
import { generateShortCode } from "../src/utils/shortCode";

test("generates codes of the expected length and alphabet", () => {
  for (let i = 0; i < 100; i++) {
    const code = generateShortCode();
    assert.equal(code.length, SHORT_CODE_LENGTH);
    assert.match(code, SHORT_CODE_PATTERN);
  }
});
