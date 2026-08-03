/**
 * Dominant Color Extraction API
 */

import { withAbortSignal } from "../abort";
import { native } from "../loader";
import type { AsyncOptions, DominantColorsResult } from "../types";

/**
 * Extract dominant colors from an image asynchronously
 *
 * @param input - Image buffer (JPEG, PNG, WebP, etc.)
 * @param count - Maximum number of colors to extract (default: 5)
 * @param asyncOptions - Timeout and cancellation options
 * @returns Promise resolving to DominantColorsResult with colors array and primary color
 */
export async function dominantColors(
	input: Buffer,
	count?: number,
	asyncOptions?: AsyncOptions
): Promise<DominantColorsResult> {
	const result = await withAbortSignal<DominantColorsResult>(
		native.dominantColors(input, count, asyncOptions?.timeoutMs),
		asyncOptions?.signal
	);
	return {
		colors: result.colors.map(
			(c: { r: number; g: number; b: number; hex: string }) => ({
				b: c.b,
				g: c.g,
				hex: c.hex,
				r: c.r,
			})
		),
		primary: {
			b: result.primary.b,
			g: result.primary.g,
			hex: result.primary.hex,
			r: result.primary.r,
		},
	};
}

/**
 * Extract dominant colors from an image synchronously
 */
export function dominantColorsSync(
	input: Buffer,
	count?: number
): DominantColorsResult {
	const result = native.dominantColorsSync(input, count);
	return {
		colors: result.colors.map(
			(c: { r: number; g: number; b: number; hex: string }) => ({
				b: c.b,
				g: c.g,
				hex: c.hex,
				r: c.r,
			})
		),
		primary: {
			b: result.primary.b,
			g: result.primary.g,
			hex: result.primary.hex,
			r: result.primary.r,
		},
	};
}
