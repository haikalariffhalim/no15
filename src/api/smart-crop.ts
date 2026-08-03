/**
 * Smart Crop API for content-aware image cropping
 */

import { withAbortSignal } from "../abort";
import { native } from "../loader";
import type {
	AsyncOptions,
	SmartCropAnalysis,
	SmartCropOptions,
} from "../types";

/**
 * Smart crop an image using content-aware detection asynchronously
 *
 * @param input - Image buffer (JPEG, PNG, WebP, etc.)
 * @param options - Smart crop options (width, height, or aspectRatio)
 * @param asyncOptions - Timeout and cancellation options
 * @returns Promise resolving to cropped image buffer (PNG format)
 */
export async function smartCrop(
	input: Buffer,
	options: SmartCropOptions,
	asyncOptions?: AsyncOptions
): Promise<Buffer> {
	return await withAbortSignal(
		native.smartCrop(
			input,
			{
				aspectRatio: options.aspectRatio,
				boost: options.boost,
				height: options.height,
				width: options.width,
			},
			asyncOptions?.timeoutMs
		),
		asyncOptions?.signal
	);
}

/**
 * Smart crop an image using content-aware detection synchronously
 */
export function smartCropSync(
	input: Buffer,
	options: SmartCropOptions
): Buffer {
	return native.smartCropSync(input, {
		aspectRatio: options.aspectRatio,
		boost: options.boost,
		height: options.height,
		width: options.width,
	});
}

/**
 * Analyze an image and find the best crop region asynchronously
 *
 * @param input - Image buffer (JPEG, PNG, WebP, etc.)
 * @param options - Smart crop options (width, height, or aspectRatio)
 * @param asyncOptions - Timeout and cancellation options
 * @returns Promise resolving to SmartCropAnalysis with crop coordinates and score
 */
export async function smartCropAnalyze(
	input: Buffer,
	options: SmartCropOptions,
	asyncOptions?: AsyncOptions
): Promise<SmartCropAnalysis> {
	const result = await withAbortSignal<SmartCropAnalysis>(
		native.smartCropAnalyze(
			input,
			{
				aspectRatio: options.aspectRatio,
				boost: options.boost,
				height: options.height,
				width: options.width,
			},
			asyncOptions?.timeoutMs
		),
		asyncOptions?.signal
	);
	return {
		height: result.height,
		score: result.score,
		width: result.width,
		x: result.x,
		y: result.y,
	};
}

/**
 * Analyze an image and find the best crop region synchronously
 */
export function smartCropAnalyzeSync(
	input: Buffer,
	options: SmartCropOptions
): SmartCropAnalysis {
	const result = native.smartCropAnalyzeSync(input, {
		aspectRatio: options.aspectRatio,
		boost: options.boost,
		height: options.height,
		width: options.width,
	});
	return {
		height: result.height,
		score: result.score,
		width: result.width,
		x: result.x,
		y: result.y,
	};
}
