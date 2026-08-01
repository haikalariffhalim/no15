import { test, expect } from "bun:test";
import { SITE_NAME, DEFAULT_PORT } from "../src/index.ts";

test("site constants", () => {
	expect(DEFAULT_PORT).toBe(3008);
	expect(SITE_NAME).toContain("OpenClaw");
});
