/**
 * Feature Tests
 *
 * Covers the public API functions that are not in index.test.ts or
 * composite.test.ts: dominantColors, thumbhash, imageHash, smartCrop,
 * thumbnail, EXIF write/strip, resize fit modes/filters, transform effects,
 * and extra output formats.
 *
 * Uses a local generated PNG, so these tests do not need network access.
 */

import { beforeAll, describe, expect, it } from "bun:test";
import { deflateSync } from "node:zlib";
import {
	dominantColors,
	dominantColorsSync,
	imageHash,
	imageHashDistance,
	imageHashDistanceSync,
	imageHashSync,
	metadata,
	metadataSync,
	resize,
	resizeSync,
	smartCrop,
	smartCropAnalyze,
	smartCropAnalyzeSync,
	smartCropSync,
	stripExif,
	stripExifSync,
	thumbnail,
	thumbnailBuffer,
	thumbnailBufferSync,
	thumbnailSync,
	thumbhash,
	thumbhashSync,
	thumbhashToDataUrl,
	thumbhashToRgba,
	thumbhashToRgbaSync,
	toJpegSync,
	toWebpSync,
	transform,
	transformSync,
	writeExif,
	writeExifSync,
} from "../../dist/index";

function crc32(data: Buffer): number {
	let crc = 0xff_ff_ff_ff;
	for (let i = 0; i < data.length; i += 1) {
		crc ^= data[i]!;
		for (let k = 0; k < 8; k += 1) {
			crc = crc & 1 ? 0xed_b8_83_20 ^ (crc >>> 1) : crc >>> 1;
		}
	}
	return (crc ^ 0xff_ff_ff_ff) >>> 0;
}

function chunk(type: string, data: Buffer): Buffer {
	const len = Buffer.alloc(4);
	len.writeUInt32BE(data.length, 0);
	const typeBuf = Buffer.from(type, "ascii");
	const crcBuf = Buffer.alloc(4);
	crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
	return Buffer.concat([len, typeBuf, data, crcBuf]);
}

/** Make a simple RGB PNG: red left half, blue right half. */
function makePng(width: number, height: number, variant = 0): Buffer {
	const raw = Buffer.alloc(height * (1 + width * 4));
	for (let y = 0; y < height; y += 1) {
		const row = y * (1 + width * 4);
		for (let x = 0; x < width; x += 1) {
			const i = row + 1 + x * 4;
			const left = x < width / 2;
			if (variant === 1) {
				raw[i] = 20;
				raw[i + 1] = 220;
				raw[i + 2] = 40;
			} else if (variant === 2) {
				// Checkerboard, used to get a clearly different perceptual hash
				const c = ((x >> 4) + (y >> 4)) % 2 === 0 ? 240 : 20;
				raw[i] = c;
				raw[i + 1] = c;
				raw[i + 2] = c;
			} else {
				raw[i] = left ? 220 : 30;
				raw[i + 1] = left ? 40 : 70;
				raw[i + 2] = left ? 40 : 220;
			}
			raw[i + 3] = 255;
		}
	}

	const ihdr = Buffer.alloc(13);
	ihdr.writeUInt32BE(width, 0);
	ihdr.writeUInt32BE(height, 4);
	ihdr[8] = 8; // bit depth
	ihdr[9] = 6; // RGBA

	return Buffer.concat([
		Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
		chunk("IHDR", ihdr),
		chunk("IDAT", deflateSync(raw)),
		chunk("IEND", Buffer.alloc(0)),
	]);
}

let png: Buffer; // 120x80, red/blue halves
let other: Buffer; // 120x80, checkerboard

beforeAll(() => {
	png = makePng(120, 80);
	other = makePng(120, 80, 2);
});

describe("dominantColors", () => {
	it("extracts dominant colors (async)", async () => {
		const result = await dominantColors(png, 2);
		expect(result.colors.length).toBeGreaterThan(0);
		expect(result.colors.length).toBeLessThanOrEqual(2);
		for (const c of result.colors) {
			expect(c.hex).toMatch(/^#[0-9a-fA-F]{6}$/);
			expect(c.r).toBeGreaterThanOrEqual(0);
			expect(c.r).toBeLessThanOrEqual(255);
			expect(c.g).toBeGreaterThanOrEqual(0);
			expect(c.g).toBeLessThanOrEqual(255);
			expect(c.b).toBeGreaterThanOrEqual(0);
			expect(c.b).toBeLessThanOrEqual(255);
		}
		expect(result.primary.hex).toMatch(/^#[0-9a-fA-F]{6}$/);
	});

	it("extracts dominant colors (sync)", () => {
		const result = dominantColorsSync(png, 2);
		expect(result.colors.length).toBeGreaterThan(0);
		expect(result.primary.hex).toMatch(/^#[0-9a-fA-F]{6}$/);
	});

	it("uses default count when not given", async () => {
		const result = await dominantColors(png);
		expect(result.colors.length).toBeLessThanOrEqual(5);
	});
});

describe("thumbhash", () => {
	it("generates thumbhash with dataUrl (async)", async () => {
		const result = await thumbhash(png);
		expect(Buffer.isBuffer(result.hash)).toBe(true);
		expect(result.hash.length).toBeGreaterThan(0);
		expect(result.dataUrl).toStartWith("data:image/png;base64,");
		expect(result.width).toBe(120);
		expect(result.height).toBe(80);
		expect(typeof result.hasAlpha).toBe("boolean");
	});

	it("generates thumbhash (sync)", () => {
		const result = thumbhashSync(png);
		expect(result.hash.length).toBeGreaterThan(0);
		expect(result.dataUrl).toStartWith("data:image/png;base64,");
	});

	it("decodes thumbhash to RGBA (async)", async () => {
		const { hash } = thumbhashSync(png);
		const decoded = await thumbhashToRgba(hash);
		expect(decoded.width).toBeGreaterThan(0);
		expect(decoded.height).toBeGreaterThan(0);
		expect(decoded.rgba.length).toBe(decoded.width * decoded.height * 4);
	});

	it("decodes thumbhash to RGBA (sync)", () => {
		const { hash } = thumbhashSync(png);
		const decoded = thumbhashToRgbaSync(hash);
		expect(decoded.rgba.length).toBe(decoded.width * decoded.height * 4);
	});

	it("converts thumbhash to data URL", () => {
		const { hash } = thumbhashSync(png);
		const dataUrl = thumbhashToDataUrl(hash);
		expect(dataUrl).toStartWith("data:image/png;base64,");
	});
});

describe("imageHash", () => {
	it("generates a PHash (async)", async () => {
		const result = await imageHash(png);
		expect(typeof result.hash).toBe("string");
		expect(result.hash.length).toBeGreaterThan(0);
		expect(result.hashSize).toBe(8);
		expect(result.width).toBe(120);
		expect(result.height).toBe(80);
	});

	it("generates a hash (sync)", () => {
		const result = imageHashSync(png);
		expect(result.hash.length).toBeGreaterThan(0);
	});

	it("supports all algorithms", async () => {
		for (const algorithm of [
			"PHash",
			"DHash",
			"AHash",
			"BlockHash",
		] as const) {
			const result = await imageHash(png, { algorithm });
			expect(result.hash.length).toBeGreaterThan(0);
		}
	});

	it("supports larger hash sizes", async () => {
		const result = await imageHash(png, { size: "Size16" });
		expect(result.hashSize).toBe(16);
	});

	it("distance of a hash with itself is zero (async)", async () => {
		const { hash } = imageHashSync(png);
		expect(await imageHashDistance(hash, hash)).toBe(0);
	});

	it("distance of a hash with itself is zero (sync)", () => {
		const { hash } = imageHashSync(png);
		expect(imageHashDistanceSync(hash, hash)).toBe(0);
	});

	it("distance between different images is greater than zero", async () => {
		const a = imageHashSync(png);
		const b = imageHashSync(other);
		const dist = await imageHashDistance(a.hash, b.hash);
		expect(dist).toBeGreaterThan(0);
		expect(imageHashDistanceSync(a.hash, b.hash)).toBe(dist);
	});
});

describe("smartCrop", () => {
	it("crops to the largest region with the given width/height ratio (async)", async () => {
		const out = await smartCrop(png, { height: 32, width: 32 });
		const meta = await metadata(out);
		expect(meta.format).toBe("png");
		expect(meta.width).toBe(80);
		expect(meta.height).toBe(80);
	});

	it("crops to the largest region with the given width/height ratio (sync)", () => {
		const out = smartCropSync(png, { height: 32, width: 32 });
		const meta = metadataSync(out);
		expect(meta.width).toBe(80);
		expect(meta.height).toBe(80);
	});

	it("crops to aspect ratio", async () => {
		const out = await smartCrop(png, { aspectRatio: "1:1" });
		const meta = await metadata(out);
		expect(meta.width).toBe(80);
		expect(meta.height).toBe(80);
	});

	it("analyzes best crop region (async)", async () => {
		const result = await smartCropAnalyze(png, { height: 32, width: 32 });
		expect(typeof result.x).toBe("number");
		expect(typeof result.y).toBe("number");
		expect(result.width).toBe(80);
		expect(result.height).toBe(80);
		expect(typeof result.score).toBe("number");
	});

	it("analyzes best crop region (sync)", () => {
		const result = smartCropAnalyzeSync(png, { aspectRatio: "1:1" });
		expect(result.width).toBe(80);
		expect(result.height).toBe(80);
		expect(result.x).toBeGreaterThanOrEqual(0);
		expect(result.y).toBeGreaterThanOrEqual(0);
	});
});

describe("thumbnail", () => {
	it("generates a JPEG thumbnail with info (async)", async () => {
		const result = await thumbnail(png, {
			format: "Jpeg",
			quality: 80,
			width: 40,
		});
		expect(result.width).toBe(40);
		expect(result.height).toBe(27);
		expect(result.format).toBe("jpeg");
		expect(result.originalWidth).toBe(120);
		expect(result.originalHeight).toBe(80);
		expect(typeof result.shrinkOnLoadUsed).toBe("boolean");
		const meta = await metadata(result.data);
		expect(meta.format).toBe("jpeg");
		expect(meta.width).toBe(40);
	});

	it("generates a thumbnail (sync)", () => {
		const result = thumbnailSync(png, { format: "Png", width: 40 });
		expect(result.width).toBe(40);
		expect(result.format).toBe("png");
	});

	it("returns only the buffer (async)", async () => {
		const out = await thumbnailBuffer(png, { format: "Jpeg", width: 40 });
		expect(Buffer.isBuffer(out)).toBe(true);
		const meta = await metadata(out);
		expect(meta.width).toBe(40);
		expect(meta.format).toBe("jpeg");
	});

	it("returns only the buffer (sync)", () => {
		const out = thumbnailBufferSync(png, { format: "Jpeg", width: 40 });
		expect(Buffer.isBuffer(out)).toBe(true);
		const meta = metadataSync(out);
		expect(meta.width).toBe(40);
	});

	it("supports WebP output and fast mode", async () => {
		const result = await thumbnail(png, {
			fastMode: true,
			format: "Webp",
			width: 40,
		});
		expect(result.format).toBe("webp");
		expect(result.width).toBeGreaterThanOrEqual(34);
		expect(result.width).toBeLessThanOrEqual(46);
	});

	it("supports disabling shrink-on-load", async () => {
		const result = await thumbnail(png, {
			format: "Jpeg",
			shrinkOnLoad: false,
			width: 40,
		});
		expect(result.shrinkOnLoadUsed).toBe(false);
		expect(result.width).toBe(40);
	});
});

describe("EXIF", () => {
	let jpeg: Buffer;
	let webp: Buffer;

	beforeAll(() => {
		jpeg = toJpegSync(png, { quality: 85 });
		webp = toWebpSync(png, { quality: 85 });
	});

	it("writes EXIF to JPEG and strips it (async)", async () => {
		const tagged = await writeExif(jpeg, {
			artist: "Jane Doe",
			copyright: "Copyright Test",
			software: "no15-test",
		});
		expect(metadataSync(tagged).format).toBe("jpeg");
		expect(tagged.includes(Buffer.from("Jane Doe"))).toBe(true);

		const clean = await stripExif(tagged);
		expect(metadataSync(clean).format).toBe("jpeg");
		expect(clean.includes(Buffer.from("Jane Doe"))).toBe(false);
	});

	it("writes EXIF to JPEG and strips it (sync)", () => {
		const tagged = writeExifSync(jpeg, { artist: "Jane Doe" });
		expect(tagged.includes(Buffer.from("Jane Doe"))).toBe(true);
		const clean = stripExifSync(tagged);
		expect(clean.includes(Buffer.from("Jane Doe"))).toBe(false);
	});

	it("writes EXIF to WebP and strips it", async () => {
		const tagged = await writeExif(webp, {
			artist: "WebP Artist",
			userComment: JSON.stringify({ prompt: "test" }),
		});
		expect(metadataSync(tagged).format).toBe("webp");
		expect(tagged.includes(Buffer.from("WebP Artist"))).toBe(true);
		const clean = await stripExif(tagged);
		expect(clean.includes(Buffer.from("WebP Artist"))).toBe(false);
	});

	it("writes EXIF during transform (async)", async () => {
		const out = await transform(png, {
			exif: { artist: "Transform Artist" },
			output: { format: "jpeg" },
		});
		const meta = await metadata(out);
		expect(meta.format).toBe("jpeg");
		expect(out.includes(Buffer.from("Transform Artist"))).toBe(true);
	});

	it("writes EXIF during transform (sync)", () => {
		const out = transformSync(png, {
			exif: { artist: "Transform Artist Sync" },
			output: { format: "webp" },
		});
		const meta = metadataSync(out);
		expect(meta.format).toBe("webp");
		expect(out.includes(Buffer.from("Transform Artist Sync"))).toBe(true);
	});
});

describe("resize fit modes and filters", () => {
	it("cover fills the target and crops to exact size", async () => {
		const out = await resize(png, {
			fit: "cover",
			height: 60,
			width: 60,
		});
		const meta = await metadata(out);
		expect(meta.width).toBe(60);
		expect(meta.height).toBe(60);
	});

	it("contain fits inside the target without cropping", async () => {
		const out = await resize(png, {
			fit: "contain",
			height: 60,
			width: 60,
		});
		const meta = await metadata(out);
		expect(meta.width).toBe(60);
		expect(meta.height).toBe(40);
	});

	it("fill uses exact dimensions", async () => {
		const out = await resize(png, {
			fit: "fill",
			height: 60,
			width: 60,
		});
		const meta = await metadata(out);
		expect(meta.width).toBe(60);
		expect(meta.height).toBe(60);
	});

	it("inside does not enlarge a smaller target", async () => {
		const out = await resize(png, {
			fit: "inside",
			height: 200,
			width: 200,
		});
		const meta = await metadata(out);
		expect(meta.width).toBe(120);
		expect(meta.height).toBe(80);
	});

	it("outside enlarges to cover the target", async () => {
		const out = await resize(png, {
			fit: "outside",
			height: 200,
			width: 200,
		});
		const meta = await metadata(out);
		expect(meta.width).toBeGreaterThanOrEqual(200);
		expect(meta.height).toBeGreaterThanOrEqual(200);
	});

	it("supports all resize filters (async)", async () => {
		for (const filter of [
			"nearest",
			"bilinear",
			"catmullRom",
			"mitchell",
			"lanczos3",
		] as const) {
			const out = await resize(png, { filter, width: 60 });
			const meta = await metadata(out);
			expect(meta.width).toBe(60);
			expect(meta.height).toBe(40);
		}
	});

	it("supports custom background color", async () => {
		const out = await resize(png, {
			background: [255, 255, 255, 255],
			fit: "contain",
			height: 60,
			width: 60,
		});
		const meta = metadataSync(out);
		expect(meta.width).toBe(60);
		expect(meta.height).toBe(40);
	});
});

describe("transform effects and extra formats", () => {
	it("rotates 90 degrees and swaps dimensions", async () => {
		const out = await transform(png, { rotate: 90 });
		const meta = await metadata(out);
		expect(meta.width).toBe(80);
		expect(meta.height).toBe(120);
	});

	it("rotates 180 degrees and keeps dimensions", async () => {
		const out = await transform(png, { rotate: 180 });
		const meta = await metadata(out);
		expect(meta.width).toBe(120);
		expect(meta.height).toBe(80);
	});

	it("flips horizontally and vertically", async () => {
		const out = await transform(png, { flipH: true, flipV: true });
		const meta = await metadata(out);
		expect(meta.width).toBe(120);
		expect(meta.height).toBe(80);
	});

	it("applies grayscale", async () => {
		const out = await transform(png, { grayscale: true });
		const meta = await metadata(out);
		expect(meta.format).toBe("png");
		expect(meta.width).toBe(120);
	});

	it("applies blur, sharpen, brightness and contrast", async () => {
		const out = await transform(png, {
			blur: 2,
			brightness: 10,
			contrast: 10,
			sharpen: 5,
		});
		const meta = await metadata(out);
		expect(meta.width).toBe(120);
		expect(meta.height).toBe(80);
	});

	it("encodes GIF output", async () => {
		const out = await transform(png, { output: { format: "gif" } });
		const meta = await metadata(out);
		expect(meta.format).toBe("gif");
	});

	it("encodes BMP output", async () => {
		const out = await transform(png, { output: { format: "bmp" } });
		const meta = await metadata(out);
		expect(meta.format).toBe("bmp");
	});

	it("encodes PNG output with compression option", async () => {
		const out = await transform(png, {
			output: { format: "png", png: { compression: 9 } },
		});
		const meta = await metadata(out);
		expect(meta.format).toBe("png");
	});

	it("runs transformSync end to end", () => {
		const out = transformSync(png, {
			output: { format: "webp", webp: { quality: 80 } },
			resize: { width: 60 },
			rotate: 90,
		});
		const meta = metadataSync(out);
		expect(meta.format).toBe("webp");
		expect(meta.width).toBe(40);
		expect(meta.height).toBe(60);
	});

	it("runs resizeSync with all fit modes", () => {
		for (const fit of [
			"cover",
			"contain",
			"fill",
			"inside",
			"outside",
		] as const) {
			const out = resizeSync(png, { fit, height: 60, width: 60 });
			expect(out.length).toBeGreaterThan(0);
		}
	});
});
