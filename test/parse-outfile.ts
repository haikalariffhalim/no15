export function parseOutfile(args: string[]): string | null {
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

export const outfile = parseOutfile(process.argv.slice(2));

console.log(outfile);
