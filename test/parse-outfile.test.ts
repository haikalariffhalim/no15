import { describe, expect, test } from "bun:test";
import { parseOutfile } from "../test/parse-outfile";

describe("parseOutfile", () => {
	test("handles --outfile value", () => {
		const args = ["--outfile", "dist/output.js"];
		const result = parseOutfile(args);

		console.log({
			args,
			expected: "dist/output.js",
			name: "separate outfile argument",
			passed: result === "dist/output.js",
			result,
		});

		expect(parseOutfile(["--outfile", "dist/output.js"])).toBe(
			"dist/output.js"
		);
	});

	test("handles --outfile=value", () => {
		const args = ["--outfile", "dist/output.js"];
		const result = parseOutfile(args);

		console.log({
			args,
			expected: "dist/output.js",
			name: "separate outfile argument",
			passed: result === "dist/output.js",
			result,
		});

		expect(parseOutfile(["--outfile=dist/output.js"])).toBe(
			"dist/output.js"
		);
	});

	test("handles outfile after other arguments", () => {
		const args = ["--outfile", "dist/output.js"];
		const result = parseOutfile(args);

		console.log({
			args,
			expected: "dist/output.js",
			name: "separate outfile argument",
			passed: result === "dist/output.js",
			result,
		});

		expect(parseOutfile(["--minify", "--outfile", "build/app.js"])).toBe(
			"build/app.js"
		);
	});

	test("returns null when outfile has no value", () => {
		const args = ["--outfile", "dist/output.js"];
		const result = parseOutfile(args);

		console.log({
			args,
			expected: "dist/output.js",
			name: "separate outfile argument",
			passed: result === "dist/output.js",
			result,
		});

		expect(parseOutfile(["--outfile"])).toBeNull();
	});

	test("returns null when outfile is missing", () => {
		const args = ["--outfile", "dist/output.js"];
		const result = parseOutfile(args);

		console.log({
			args,
			expected: "dist/output.js",
			name: "separate outfile argument",
			passed: result === "dist/output.js",
			result,
		});

		expect(parseOutfile(["--minify", "--sourcemap"])).toBeNull();
	});

	test("returns null for empty args", () => {
		const args = ["--outfile", "dist/output.js"];
		const result = parseOutfile(args);

		console.log({
			args,
			expected: "dist/output.js",
			name: "separate outfile argument",
			passed: result === "dist/output.js",
			result,
		});

		expect(parseOutfile([])).toBeNull();
	});
});
