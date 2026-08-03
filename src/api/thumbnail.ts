/**
 * Fast Thumbnail API
 *
 * Optimized thumbnail generation with shrink-on-load support.
 */

import { withAbortSignal } from "../abort";
import { native } from "../loader";
import type { AsyncOptions, ThumbnailOptions, ThumbnailResult } from "../types";

/**
 * Generate a fast thumbnail synchronously
 */
export function thumbnailSync(
	input: Buffer,
	options: ThumbnailOptions
): ThumbnailResult {
	const result = native.thumbnailSync(input, {
		fastMode: options.fastMode,
		filter: options.filter,
		format: options.format,
		height: options.height,
		quality: options.quality,
		shrinkOnLoad: options.shrinkOnLoad,
		width: options.width,
	});
	return {
		...result,
		data: Buffer.from(result.data),
	};
}

/**
 * Generate a fast thumbnail asynchronously
 *
 * @param input - Image buffer (JPEG, PNG, WebP, etc.)
 * @param options - Thumbnail options
 * @param asyncOptions - Timeout and cancellation options
 * @returns Promise resolving to thumbnail result with image data and metadata
 */
export async function thumbnail(
	input: Buffer,
	options: ThumbnailOptions,
	asyncOptions?: AsyncOptions
): Promise<ThumbnailResult> {
	const result = await withAbortSignal<ThumbnailResult>(
		native.thumbnail(
			input,
			{
				fastMode: options.fastMode,
				filter: options.filter,
				format: options.format,
				height: options.height,
				quality: options.quality,
				shrinkOnLoad: options.shrinkOnLoad,
				width: options.width,
			},
			asyncOptions?.timeoutMs
		),
		asyncOptions?.signal
	);
	return {
		...result,
		data: Buffer.from(result.data),
	};
}

/**
 * Generate a fast thumbnail and return just the buffer synchronously
 */
export function thumbnailBufferSync(
	input: Buffer,
	options: ThumbnailOptions
): Buffer {
	return native.thumbnailBufferSync(input, {
		fastMode: options.fastMode,
		filter: options.filter,
		format: options.format,
		height: options.height,
		quality: options.quality,
		shrinkOnLoad: options.shrinkOnLoad,
		width: options.width,
	});
}

/**
 * Generate a fast thumbnail and return just the buffer asynchronously
 *
 * @param input - Image buffer
 * @param options - Thumbnail options
 * @param asyncOptions - Timeout and cancellation options
 * @returns Promise resolving to image buffer
 */
export async function thumbnailBuffer(
	input: Buffer,
	options: ThumbnailOptions,
	asyncOptions?: AsyncOptions
): Promise<Buffer> {
	return await withAbortSignal(
		native.thumbnailBuffer(
			input,
			{
				fastMode: options.fastMode,
				filter: options.filter,
				format: options.format,
				height: options.height,
				quality: options.quality,
				shrinkOnLoad: options.shrinkOnLoad,
				width: options.width,
			},
			asyncOptions?.timeoutMs
		),
		asyncOptions?.signal
	);
}
