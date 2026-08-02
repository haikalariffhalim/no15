## increment i++ for loop

```ts
for (let i = 0; i < args.length; i++) {
		if (args[i] === "--outfile" && args[i + 1]) {
			return args[i + 1];
		if (args[i].startsWith("--outfile=")) {
				return args[i].substring("--outfile=".length);
		}
	}
	return null;
}
```

## issue: noIncrementDecrement

 Use of [i++] inside for(...) omit noIncrementDecrement
 (refer biome: [noIncrementDecrement](https://biomejs.dev/linter/rules/no-increment-decrement/))

```ts

function parseOutfile(args: string[]): string | null {
	for (let i = 0; i < args.length; i += 1) {
		const arg = args[i];

		if (arg === "--outfile") {
			return args[i + 1] ?? null;
		}

		if (arg.startsWith("--outfile=")) {
			return arg.slice("--outfile=".length);
		}
	}

	return null;
}

````

## method 1 (idiomatic)

 - this function has two separate issues:
	[1] - args[i] may be undefined when noUncheckedIndexedAccess is enabled.
	[2] - return null is inside the loop, so the function exits after checking only the first argument.
	[3] - The loop has no increment expression, so [i] never changes.

```ts
function parseOutfile(args: string[]): string | null {
	for (let i = 0; i < args.length; i += 1) {
		const arg = args[i];

		if (arg === undefined) {
			continue;
		}

		if (arg === "--outfile") {
			return args[i + 1] ?? null;
		}

		if (arg.startsWith("--outfile=")) {
			return arg.slice("--outfile=".length);
		}
	}

	return null;
}
```

	This satisfies noUncheckedIndexedAccess because arg is explicitly checked:
	

```ts

const arg = args[i];

if (arg === undefined) {
	continue;
}

 /** 
 *
 * This check break/continue , TypeScript narrows arg from:
 * 
 * @return strings | undefined
 *  to 
 * @return string
 * 
 */
````

  ## Method 2 (verbose)
  
- If we specifically requires the increment to be inside the loop body,
	we can write it like this, but it is more verbose:

```ts
function parseOutfile(args: string[]): string | null {
	let i = 0;

	while (i < args.length) {
		const arg = args[i];

		if (arg === undefined) {
			i += 1;
			continue;
		}

		if (arg === "--outfile") {
			return args[i + 1] ?? null;
		}

		if (arg.startsWith("--outfile=")) {
			return arg.slice("--outfile=".length);
		}

		i += 1;
	}

	return null;
}

```sh

{
  name: "separate outfile argument",
  args: ["--outfile", "dist/output.js"],
  result: "dist/output.js",
  expected: "dist/output.js",
  passed: true
}

{
  name: "equals outfile argument",
  args: ["--outfile=dist/output.js"],
  result: "dist/output.js",
  expected: "dist/output.js",
  passed: true
}

{
  name: "outfile after other arguments",
  args: ["--minify", "--outfile", "build/app.js"],
  result: "build/app.js",
  expected: "build/app.js",
  passed: true
}

{
  name: "outfile with a missing value",
  args: ["--outfile"],
  result: null,
  expected: null,
  passed: true
}

{
  name: "no outfile argument",
  args: ["--minify", "--sourcemap"],
  result: null,
  expected: null,
  passed: true
}

{
  name: "empty arguments",
  args: [],
  result: null,
  expected: null,
  passed: true
}
	
````

````

 ## Test 
 
 [1] - Create **parse-outfile.test.ts** file in test directory
 [2] - add test cases 
 
 ```ts parse-outfile.test.ts
 
 
 const testCases = [
	{
		name: "separate outfile argument",
		args: ["--outfile", "dist/output.js"],
		expected: "dist/output.js",
	},
	{
		name: "equals outfile argument",
		args: ["--outfile=dist/output.js"],
		expected: "dist/output.js",
	},
	{
		name: "outfile after other arguments",
		args: ["--minify", "--outfile", "build/app.js"],
		expected: "build/app.js",
	},
	{
		name: "outfile with a missing value",
		args: ["--outfile"],
		expected: null,
	},
	{
		name: "no outfile argument",
		args: ["--minify", "--sourcemap"],
		expected: null,
	},
	{
		name: "empty arguments",
		args: [],
		expected: null,
	},
 ];
 
 for (const testCase of testCases) {
	const result = parseOutfile(testCase.args);
 
	console.log({
		name: testCase.name,
		args: testCase.args,
		result,
		expected: testCase.expected,
		passed: result === testCase.expected,
	});
 }
 
  // or using vitest
  // 

import { describe, expect, it } from "vitest";

describe("parseOutfile", () => {
	it("returns the outfile from a separate argument", () => {
		expect(
			parseOutfile(["--outfile", "dist/output.js"]),
		).toBe("dist/output.js");
	});

	it("returns the outfile from an equals argument", () => {
		expect(
			parseOutfile(["--outfile=dist/output.js"]),
		).toBe("dist/output.js");
	});

	it("returns null when outfile is missing", () => {
		expect(
			parseOutfile(["--minify"]),
		).toBeNull();
	});

	it("returns null when outfile has no value", () => {
		expect(
			parseOutfile(["--outfile"]),
		).toBeNull();
	});
});

 
 ```
   
  [3]- current implementation treats the next flag as the outfile value:
  
  
  ```ts
  
  parseOutfile(["--outfile", "--minify"]);
  
  // returns "--minify"
  // That may be undesirable. If --outfile must always point to a file
  
  // we can choose to return value to be more strict 
  
function parseOutfile(args: string[]): string | null {
	for (let i = 0; i < args.length; i += 1) {
		const arg = args[i];
  
		if (arg === undefined) {
			continue;
		}
  
		if (arg === "--outfile") {
			const value = args[i + 1];
  
			if (value === undefined || value.startsWith("--")) {
				return null;
			}
  
			return value;
		}
  
		if (arg.startsWith("--outfile=")) {
			const value = arg.slice("--outfile=".length);
  
			return value || null;
		}
	}
	return null;
 }
  
```
  `
  [4] - it should give the output result as below
	
```sh
| Input                                       | Result           |
| ------------------------------------------- | ---------------- |
| `["--outfile", "dist/index.js"]`              | `"dist/app.js"`  |
| `["--outfile=dist/index.js"]`                 | `"dist/app.js"`  |
| `["--minify", "--outfile", "build/app.js"]` | `"build/app.js"` |
| `["--outfile"]`                             | `null`           |
| `["--outfile", "--minify"]`                 | `null`           |
| `["--outfile="]`                            | `null`           |
| `[]`                                        | `null`           |


```
