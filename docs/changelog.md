# Changelog

## [0.1.5 ] - 2026-08-03

### details

- **Docs Page** - new docs setup using `vitepress`
  - added basic doc site with vitepress to push to github
  - Usage: `bunx imgkit-build --compile --outfile dist/app src/index.ts`
  - Automatic native module discovery from executable directory
  - No manual configuration required
  - See [Bun Executables Guide](/guide/executable) for details

- **Issues** - unused import function in `./rs/src/decode` (Issue #5)
  - build success but emit warning from rust analyzer
  - cargo info `libheif-rs` result is not showing. It only shows the crate metadata from crates.io.
  - embedded-libheif builds only libheif, not all codec libraries.

---

## [0.0.5] - 2026-08-03

### FIXED : issue: noIncrementDecrement

 - **Fixing Forloop ** (Issue #2)

 - Use of [i++] inside for(...) omit noIncrementDecrement
 (refer biome: [noIncrementDecrement](https://biomejs.dev/linter/rules/no-increment-decrement/))

```typescript
	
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
 
 **method 1** - (idiomatic)
 	- this function has two separate issues:
		[1] - args[i] may be undefined when noUncheckedIndexedAccess is enabled.
		[2] - return null is inside the loop, so the function exits after checking only the first argument.
		[3] - The loop has no increment expression, so [i] never changes.

```typescript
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

 **Method 2** - (verbose)
	- If we specifically requires the increment to be inside the loop body, we can write it like this, but it is more verbose:

```typescript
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
````
---
