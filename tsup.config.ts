import { defineConfig } from "tsup";

export default defineConfig({
	clean: true,
	dts: true,
	entry: {
		"bin/build": "src/bin/build.ts",
		index: "src/index.ts",
	},
	format: ["esm", "cjs"],
});
