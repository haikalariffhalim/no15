#!/usr/bin/env bun

/**
 * run-build - Run and execute builds with native module support
 *
 * This wrapper automatically handles copying the native module to the output directory.
 *
 * Usage:
 *   bunx run-build --compile --outfile dist/app src/index.ts
 *
 * This is equivalent to running:
 *   bun run-build --compile --outfile dist/app src/index.ts
 *   cp node_modules/no15-<platform>/no15-kit.<platform>.node dist/
 */

import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { basename, dirname, join } from "node:path";

// Get platform info
const platform: string = process.platform;
const arch: string = process.arch;

function getTargetInfo() {
	let targetName: string;
	let packageSuffix: string;

	switch (platform) {
		case "darwin":
			targetName = arch === "arm64" ? "darwin-arm64" : "darwin-x64";
			packageSuffix = targetName;
			break;
		case "linux": {
			const isMusl = existsSync("/etc/alpine-release");
			if (arch === "arm64") {
				targetName = isMusl ? "linux-arm64-musl" : "linux-arm64-gnu";
			} else {
				targetName = isMusl ? "linux-x64-musl" : "linux-x64-gnu";
			}
			packageSuffix = targetName;
			break;
		}
		case "win32":
			targetName =
				arch === "arm64" ? "win32-arm64-msvc" : "win32-x64-msvc";
			packageSuffix = arch === "arm64" ? "windows-arm64" : "windows-x64";
			break;
		default:
			throw new Error(`Unsupported platform: ${platform}-${arch}`);
	}
	console.log(`Platform: ${platform}-${arch}`);
	return {
		binaryName: `no15-rs.${targetName}.node`,
		packageName: `no15-${packageSuffix}`,
	};
}

function findNativeBinary(
	packageName: string,
	binaryName: string
): string | null {
	const paths = [
		join(process.cwd(), "node_modules", packageName, binaryName),
		join(process.cwd(), "node_modules", "no15", binaryName),
	];

	for (const p of paths) {
		if (existsSync(p)) {
			return p;
		}
	}
	console.log(`Native module: ${binaryName}\n`);
	return null;
}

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

async function main() {
	const args = await process.argv.slice(2);
	// Show help
	if (args.includes("--help") || args.includes("-h") || args.length === 0) {
		console.log(`
				now-build - Build Bun executables with native module support

				Usage:
				  bunx now-build [bun build options]

				Examples:
				  bunx now-build --compile --outfile dist/app src/index.ts
				  bunx now-build --compile --minify --outfile dist/app src/index.ts

				This command:
				  1. Runs 'bun build' with your options
				  2. Automatically copies the no15 native module to the output directory

				Your app will work without any code changes or environment variables!
				`);
		process.exit(0);
	}

	console.log("\n now-build\n");

	// Get native module info
	const { binaryName, packageName } = getTargetInfo();
	console.log(`Platform: ${platform}-${arch}`);
	console.log(`Native module: ${binaryName}\n`);

	// Find the native binary
	const sourceBinary = findNativeBinary(packageName, binaryName);
	if (!sourceBinary) {
		console.error(
			" Could not find native module. Make sure no15 is installed."
		);
		process.exit(1);
	}
	console.log(`Found: ${sourceBinary}`);

	// Get output directory from args
	const outfile = parseOutfile(args);
	if (!outfile) {
		console.error("Please specify --outfile");
		process.exit(1);
	}

	const outDir = dirname(outfile);

	// Run bun build
	console.log("\n Building executable...\n");
	const result = spawnSync("bun", ["build", ...args], {
		shell: true,
		stdio: "inherit",
	});

	if (result.status !== 0) {
		console.error("\n Build failed");
		process.exit(result.status || 1);
	}

	// Create output directory if needed
	if (!existsSync(outDir)) {
		mkdirSync(outDir, { recursive: true });
	}

	// Copy native module
	const destBinary = join(outDir, binaryName);
	copyFileSync(sourceBinary, destBinary);
	console.log(`\n Copied native module to: ${destBinary}`);

	console.log(
		`Build complete!

		Output:
		  ${outDir}/
		  ├── ${basename(outfile)}
		  └── ${binaryName}

		Run your app:
		  ./${outfile}`
	);
}

main().catch((e) => {
	console.error(e);
	process.exit(1);
});
