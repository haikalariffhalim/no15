/**
 *  Types
 */

/** Supported image formats */
export type ImageFormat =
	| "jpeg"
	| "png"
	| "webp"
	| "gif"
	| "bmp"
	| "ico"
	| "tiff"
	| "heic"
	| "avif";

/** Resize filter/algorithm */
export type ResizeFilter =
	| "nearest" // Fastest, lowest quality
	| "bilinear" // Fast, good quality
	| "catmullRom" // Balanced speed and quality
	| "mitchell" // Good for downscaling
	| "lanczos3"; // Highest quality, slower

/** Image fit mode for resize */
export type FitMode =
	| "cover" // Resize to cover target dimensions (may crop)
	| "contain" // Resize to fit within target (may have padding)
	| "fill" // Resize to exact dimensions (may distort)
	| "inside" // Resize only if larger than target
	| "outside"; // Resize only if smaller than target

/** Crop gravity/anchor point */
export type CropGravity =
	| "center" // Center of image (default)
	| "north" // Top center
	| "south" // Bottom center
	| "east" // Right center
	| "west" // Left center
	| "northWest" // Top left corner
	| "northEast" // Top right corner
	| "southWest" // Bottom left corner
	| "southEast"; // Bottom right corner

/** Crop options */
export interface CropOptions {
	/** Aspect ratio string (e.g., "16:9", "1:1", "4:3") */
	aspectRatio?: string;
	/** Gravity/anchor point for aspect ratio or dimension-based cropping */
	gravity?: CropGravity;
	/** Height of crop region */
	height?: number;
	/** Width of crop region */
	width?: number;
	/** X coordinate of crop origin (left edge) */
	x?: number;
	/** Y coordinate of crop origin (top edge) */
	y?: number;
}

/** Resize options */
export interface ResizeOptions {
	/** Background color for padding [r, g, b, a] (default: transparent) */
	background?: number[];
	/** Resize filter/algorithm (default: lanczos3) */
	filter?: ResizeFilter;
	/** Fit mode (default: cover) */
	fit?: FitMode;
	/** Target height (optional if width is provided) */
	height?: number;
	/** Target width (optional if height is provided) */
	width?: number;
}

/** JPEG encode options */
export interface JpegOptions {
	/** Quality 1-100 (default: 80) */
	quality?: number;
}

/** PNG encode options */
export interface PngOptions {
	/** Compression level 0-9 (default: 6) */
	compression?: number;
}

/** WebP encode options */
export interface WebPOptions {
	/** Use lossless compression (default: false) */
	lossless?: boolean;
	/** Quality 1-100 for lossy, ignored for lossless (default: 80) */
	quality?: number;
}

/** AVIF encode options */
export interface AvifOptions {
	/** Quality 1-100 (default: 80) */
	quality?: number;
	/** Speed 1-10, higher is faster but lower quality (default: 6) */
	speed?: number;
}

/** Output format options */
export interface OutputOptions {
	/** AVIF options (if format is avif) */
	avif?: AvifOptions;
	/** Output format */
	format: ImageFormat;
	/** JPEG options (if format is jpeg) */
	jpeg?: JpegOptions;
	/** PNG options (if format is png) */
	png?: PngOptions;
	/** WebP options (if format is webp) */
	webp?: WebPOptions;
}

/** Image metadata (sharp-compatible) */
export interface ImageMetadata {
	/** Background color (for GIF) */
	background?: number[];
	/** Bits per sample */
	bitsPerSample: number;
	/** Number of channels (1, 2, 3, or 4) */
	channels: number;
	/** Compression type used */
	compression?: string;
	/** Delay between frames in ms (for animated images) */
	delay?: number[];
	/** Density/DPI info */
	density?: number;
	/** Bit depth per sample (uchar = 8-bit, ushort = 16-bit) */
	depth: string;
	/** Detected format (jpeg, png, webp, gif, bmp, ico, tiff) */
	format: string;
	/** Whether the image has an alpha channel */
	hasAlpha: boolean;
	/** Whether the image has an embedded ICC profile */
	hasProfile: boolean;
	/** Image height in pixels */
	height: number;
	/** Whether the image uses palette/indexed colors (PNG/GIF) */
	isPalette: boolean;
	/** Whether the image is progressive (JPEG) or interlaced (PNG) */
	isProgressive: boolean;
	/** Loop count for animated images */
	loopCount?: number;
	/** EXIF orientation value (1-8, if present) */
	orientation?: number;
	/** Page/frame count for multi-page images (GIF, TIFF) */
	pages?: number;
	/** File size in bytes */
	size?: number;
	/** Color space (srgb, rgb, grayscale) */
	space: string;
	/** Image width in pixels */
	width: number;
}

/** Blurhash result */
export interface BlurHashResult {
	/** The blurhash string */
	hash: string;
	/** Original height */
	height: number;
	/** Original width */
	width: number;
}

/** ThumbHash result */
export interface ThumbHashResult {
	/** Base64 data URL for inline CSS/HTML usage */
	dataUrl: string;
	/** Whether image has alpha channel */
	hasAlpha: boolean;
	/** The thumbhash bytes (typically ~25 bytes) */
	hash: Buffer;
	/** Original height */
	height: number;
	/** Original width */
	width: number;
}

/** Decoded thumbhash result (RGBA pixels) */
export interface ThumbHashDecodeResult {
	/** Decoded height */
	height: number;
	/** RGBA pixel data */
	rgba: Buffer;
	/** Decoded width */
	width: number;
}

/** EXIF metadata options for writing */
export interface ExifOptions {
	/** Artist / creator name */
	artist?: string;
	/** Copyright notice */
	copyright?: string;
	/** Date/time in EXIF format (YYYY:MM:DD HH:MM:SS) */
	dateTime?: string;
	/** Original date/time in EXIF format */
	dateTimeOriginal?: string;
	/** Image description / caption / AI prompt */
	imageDescription?: string;
	/** Camera/device make */
	make?: string;
	/** Camera/device model */
	model?: string;
	/** Orientation (1-8) */
	orientation?: number;
	/** Software used to create the image */
	software?: string;
	/** User comment (can contain JSON or other data) */
	userComment?: string;
}

/** Transform options (all-in-one processing) */
export interface TransformOptions {
	/** Blur radius (0-100) */
	blur?: number;
	/** Brightness adjustment (-100 to 100) */
	brightness?: number;
	/** Contrast adjustment (-100 to 100) */
	contrast?: number;
	/** Crop options (applied before resize) */
	crop?: CropOptions;
	/** EXIF metadata to write (for JPEG/WebP output) */
	exif?: ExifOptions;
	/** Flip horizontally */
	flipH?: boolean;
	/** Flip vertically */
	flipV?: boolean;
	/** Grayscale conversion */
	grayscale?: boolean;
	/** Output options */
	output?: OutputOptions;
	/** Resize options */
	resize?: ResizeOptions;
	/** Rotate degrees (90, 180, 270) */
	rotate?: number;
	/** Sharpen amount (0-100) */
	sharpen?: number;
}

// ============================================
// COMPOSITE / OVERLAY TYPES
// ============================================

/**
 * Blend mode for compositing a layer onto the base image.
 * Follows the W3C separable blend modes.
 */
export type BlendMode =
	| "over" // Normal alpha source-over compositing (default)
	| "multiply" // Darkens (backdrop × source)
	| "screen" // Lightens (inverse multiply)
	| "overlay" // Multiply or screen depending on backdrop
	| "darken" // Keep the darker of backdrop/source
	| "lighten" // Keep the lighter of backdrop/source
	| "add"; // Additive (clamped)

/** A single layer to composite onto the base image. */
export interface CompositeLayer {
	/** Blend mode (default: "over") */
	blend?: BlendMode;
	/**
	 * Anchor point used when `left`/`top` are not provided (default: "center").
	 * Use this for watermark-style placement (e.g. "southEast" for bottom-right).
	 */
	gravity?: CropGravity;
	/** Encoded image bytes for this layer (JPEG, PNG, WebP, etc.) */
	input: Buffer;
	/** Absolute X position of the layer's top-left corner (overrides gravity) */
	left?: number;
	/** Horizontal offset applied after gravity placement (or tile phase) */
	offsetX?: number;
	/** Vertical offset applied after gravity placement (or tile phase) */
	offsetY?: number;
	/** Layer opacity 0.0-1.0, multiplied into the layer's alpha (default: 1.0) */
	opacity?: number;
	/** Optional resize applied to the layer before compositing (e.g. to scale a logo) */
	resize?: ResizeOptions;
	/** Repeat the layer across the whole base image (watermark pattern, default: false) */
	tile?: boolean;
	/** Absolute Y position of the layer's top-left corner (overrides gravity) */
	top?: number;
}

/** Options for compositing one or more layers onto a base image. */
export interface CompositeOptions {
	/** Layers to composite, painted in array order (first = bottom-most overlay) */
	layers: CompositeLayer[];
	/** Output format options (default: PNG to preserve alpha) */
	output?: OutputOptions;
}

/** Native module options (internal) */
export interface NapiCropOptions {
	aspectRatio?: string;
	gravity?: string;
	height?: number;
	width?: number;
	x?: number;
	y?: number;
}

export interface NapiResizeOptions {
	background?: number[];
	filter?: string;
	fit?: string;
	height?: number;
	width?: number;
}

export interface NapiOutputOptions {
	avif?: AvifOptions;
	format: string;
	jpeg?: JpegOptions;
	png?: PngOptions;
	webp?: WebPOptions;
}

export interface NapiExifOptions {
	artist?: string;
	copyright?: string;
	dateTime?: string;
	dateTimeOriginal?: string;
	imageDescription?: string;
	make?: string;
	model?: string;
	orientation?: number;
	software?: string;
	userComment?: string;
}

export interface NapiTransformOptions {
	blur?: number;
	brightness?: number;
	contrast?: number;
	crop?: NapiCropOptions;
	exif?: NapiExifOptions;
	flipH?: boolean;
	flipV?: boolean;
	grayscale?: boolean;
	output?: NapiOutputOptions;
	resize?: NapiResizeOptions;
	rotate?: number;
	sharpen?: number;
}

export interface NapiCompositeLayer {
	blend?: string;
	gravity?: string;
	input: Buffer;
	left?: number;
	offsetX?: number;
	offsetY?: number;
	opacity?: number;
	resize?: NapiResizeOptions;
	tile?: boolean;
	top?: number;
}

export interface NapiCompositeOptions {
	layers: NapiCompositeLayer[];
	output?: NapiOutputOptions;
}

// ============================================
// TENSOR TYPES
// ============================================

/** Tensor data type */
export type TensorDtype = "Float32" | "Uint8";

/** Tensor memory layout */
export type TensorLayout = "Chw" | "Hwc";

/** Normalization preset */
export type TensorNormalization =
	| "Imagenet" // mean=[0.485,0.456,0.406], std=[0.229,0.224,0.225]
	| "Clip" // mean=[0.481,0.458,0.408], std=[0.269,0.261,0.276]
	| "ZeroOne" // Scale to [0, 1] range
	| "NegOneOne" // Scale to [-1, 1] range
	| "None"; // No normalization (raw 0-255)

/** Tensor conversion options */
export interface TensorOptions {
	/** Add batch dimension (default: false) */
	batch?: boolean;
	/** Output data type (default: Float32) */
	dtype?: TensorDtype;
	/** Target height for resize before conversion */
	height?: number;
	/** Memory layout: 'Chw' for PyTorch/ONNX, 'Hwc' for TensorFlow (default: Chw) */
	layout?: TensorLayout;
	/** Normalization preset (default: None) */
	normalization?: TensorNormalization;
	/** Target width for resize before conversion */
	width?: number;
}

/** Tensor conversion result */
export interface TensorResult {
	/** Number of channels (always 3 for RGB) */
	channels: number;
	/** Raw tensor data as bytes (use toFloat32Array() or toUint8Array() to convert) */
	data: Buffer;
	/** Data type used */
	dtype: TensorDtype;
	/** Image height */
	height: number;
	/** Memory layout used */
	layout: TensorLayout;
	/** Shape array (e.g., [3, 224, 224] or [1, 3, 224, 224] with batch) */
	shape: number[];
	/** Image width */
	width: number;
}

/** Native tensor options (internal) */
export interface NapiTensorOptions {
	batch?: boolean;
	dtype?: string;
	height?: number;
	layout?: string;
	normalization?: string;
	width?: number;
}

// ============================================
// PERCEPTUAL HASH TYPES
// ============================================

/** Perceptual hash algorithm */
export type HashAlgorithm =
	| "PHash" // Perceptual hash using DCT (best for most use cases)
	| "DHash" // Difference hash using gradients (fast, good for similar images)
	| "AHash" // Average hash (fastest, least robust)
	| "BlockHash"; // Block hash (good balance of speed and accuracy)

/** Hash size (dimensions of the hash grid) */
export type HashSize =
	| "Size8" // 8x8 hash (64 bits) - fastest, good for most cases
	| "Size16" // 16x16 hash (256 bits) - more accurate
	| "Size32"; // 32x32 hash (1024 bits) - highest accuracy

/** Perceptual hash options */
export interface ImageHashOptions {
	/** Hash algorithm (default: PHash) */
	algorithm?: HashAlgorithm;
	/** Hash size (default: Size8) */
	size?: HashSize;
}

/** Perceptual hash result */
export interface ImageHashResult {
	/** Algorithm used */
	algorithm: string;
	/** The hash as a base64-encoded string */
	hash: string;
	/** Hash size used (8, 16, or 32) */
	hashSize: number;
	/** Original image height */
	height: number;
	/** Original image width */
	width: number;
}

// ============================================
// SMART CROP TYPES
// ============================================

/** Common aspect ratios for smart crop */
export type AspectRatio =
	| "1:1" // Square (Instagram, profile pics)
	| "16:9" // Landscape (YouTube, Twitter)
	| "9:16" // Portrait (Stories, TikTok)
	| "4:3" // Classic photo
	| "3:2" // DSLR standard
	| "21:9" // Ultrawide
	| string; // Custom ratio like "5:4"

/** Boost region for smart crop (prioritize specific areas) */
export interface SmartCropBoostRegion {
	/** Height of the region */
	height: number;
	/** Weight of the boost (0.0 - 1.0) */
	weight: number;
	/** Width of the region */
	width: number;
	/** X coordinate of the region */
	x: number;
	/** Y coordinate of the region */
	y: number;
}

/** Smart crop options */
export interface SmartCropOptions {
	/** Aspect ratio string (e.g., "16:9", "1:1", "4:3") */
	aspectRatio?: AspectRatio;
	/** Boost regions (areas to prioritize) */
	boost?: SmartCropBoostRegion[];
	/** Target height */
	height?: number;
	/** Target width */
	width?: number;
}

/** Smart crop analysis result (crop coordinates without actual cropping) */
export interface SmartCropAnalysis {
	/** Height of the best crop */
	height: number;
	/** Score of the best crop (higher is better) */
	score: number;
	/** Width of the best crop */
	width: number;
	/** X coordinate of the best crop */
	x: number;
	/** Y coordinate of the best crop */
	y: number;
}

// ============================================
// DOMINANT COLOR TYPES
// ============================================

/** A single dominant color */
export interface DominantColor {
	/** Blue component (0-255) */
	b: number;
	/** Green component (0-255) */
	g: number;
	/** Hex color string (e.g., "#FF5733") */
	hex: string;
	/** Red component (0-255) */
	r: number;
}

/** Dominant colors extraction result */
export interface DominantColorsResult {
	/** Array of dominant colors (sorted by prominence) */
	colors: DominantColor[];
	/** The most dominant color (same as colors[0]) */
	primary: DominantColor;
}

// ============================================
// FAST THUMBNAIL TYPES
// ============================================

/** Output format for thumbnail */
export type ThumbnailFormat = "Jpeg" | "Png" | "Webp";

/** Options for fast thumbnail generation */
export interface ThumbnailOptions {
	/**
	 * Enable fast mode for maximum speed (default: false)
	 *
	 * When true, applies aggressive optimizations:
	 * - More aggressive shrink-on-load (1/8 instead of 1/4 when possible)
	 * - Skips final resize if within 15% of target dimensions
	 * - Uses Nearest neighbor filter for any remaining resize
	 * - Uses lower quality (70 instead of 80)
	 *
	 * This can be 2-4x faster than normal mode with slight quality tradeoff.
	 * Best for generating preview thumbnails where exact dimensions don't matter.
	 */
	fastMode?: boolean;
	/** Resize filter (default: auto-select based on scale factor) */
	filter?: ResizeFilter;
	/** Output format (default: same as input, or JPEG for best speed) */
	format?: ThumbnailFormat;
	/** Target height (optional, maintains aspect ratio if not set) */
	height?: number;
	/** JPEG/WebP quality 1-100 (default: 80, or 70 in fast mode) */
	quality?: number;
	/**
	 * Enable shrink-on-load optimization (default: true)
	 *
	 * When true, decodes image at reduced resolution before resize.
	 * This is 2-10x faster for large images being downscaled.
	 *
	 * - JPEG: Uses libjpeg-turbo scale factors (1/2, 1/4, 1/8)
	 * - WebP: Uses libwebp native scaling during decode
	 */
	shrinkOnLoad?: boolean;
	/** Target width (required) */
	width: number;
}

/** Fast thumbnail result with metadata */
export interface ThumbnailResult {
	/** The thumbnail image data */
	data: Buffer;
	/** Output format used */
	format: string;
	/** Output height */
	height: number;
	/** Original image height */
	originalHeight: number;
	/** Original image width */
	originalWidth: number;
	/** Whether shrink-on-load was used */
	shrinkOnLoadUsed: boolean;
	/** Output width */
	width: number;
}

/** Native thumbnail options (internal) */
export interface NapiThumbnailOptions {
	fastMode?: boolean;
	filter?: string;
	format?: string;
	height?: number;
	quality?: number;
	shrinkOnLoad?: boolean;
	width: number;
}

// ============================================
// ASYNC OPTIONS (TIMEOUT & ABORT)
// ============================================

/** Options for async operations (timeout and cancellation) */
export interface AsyncOptions {
	/** AbortSignal for cancellation. Operation rejects when signal is aborted. */
	signal?: AbortSignal;
	/** Timeout in milliseconds. Operation rejects after this duration. */
	timeoutMs?: number;
}
