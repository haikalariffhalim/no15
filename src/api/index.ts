/**
 * API module barrel exports
 *
 * Re-exports all API functions from individual modules.
 */

export { blurhash, blurhashSync } from "./blurhash";
export { composite, compositeSync } from "./composite";
export { crop, cropSync } from "./crop";
export {
	dominantColors,
	dominantColorsSync,
} from "./dominant-colors";
export {
	toJpeg,
	toJpegSync,
	toPng,
	toPngSync,
	toWebp,
	toWebpSync,
} from "./encode";
export { stripExif, stripExifSync, writeExif, writeExifSync } from "./exif";
export {
	imageHash,
	imageHashDistance,
	imageHashDistanceSync,
	imageHashSync,
} from "./image-hash";
export { metadata, metadataSync } from "./metadata";
export { resize, resizeSync } from "./resize";
export {
	smartCrop,
	smartCropAnalyze,
	smartCropAnalyzeSync,
	smartCropSync,
} from "./smart-crop";
export type { EnhancedTensorResult } from "./tensor";
export { toTensor, toTensorSync } from "./tensor";
export {
	thumbhash,
	thumbhashSync,
	thumbhashToDataUrl,
	thumbhashToRgba,
	thumbhashToRgbaSync,
} from "./thumbhash";
export {
	thumbnail,
	thumbnailBuffer,
	thumbnailBufferSync,
	thumbnailSync,
} from "./thumbnail";
export { transform, transformSync } from "./transform";
export { version } from "./version";
