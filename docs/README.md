<p align="center"><img src=".github/art/cover.jpg" alt="Social Card of this repo"></p>

[![npm version][npm-version-src]][npm-version-href]
[![GitHub Actions][github-actions-src]][github-actions-href]
[![Commitizen friendly](https://img.shields.io/badge/commitizen-friendly-brightgreen.svg)](http://commitizen.github.io/cz-cli/)
<!-- [![npm downloads][npm-downloads-src]][npm-downloads-href] -->
<!-- [![Codecov][codecov-src]][codecov-href] -->


# no15

**High-performance image processing for Bun and Node.js**

*Built with Rust and napi-rs for maximum speed*

[![npm version](https://img.shields.io/npm/v/no15?style=flat-square&color=f97316)](https://www.npmjs.com/package/no15)
[![downloads](https://img.shields.io/npm/dm/no15?style=flat-square&color=10b981)](https://www.npmjs.com/package/no15)
[![CI](https://img.shields.io/github/actions/workflow/status/haikalariffhalim/no15/ci.yml?style=flat-square&label=CI)](https://github.com/haikalariffhalim/no15/actions)
[![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

[Documentation](https://haikalariffhalim.github.io/no15/) · [API Reference](https://haikalariffhalim.github.io/no15/api/) · [Examples](https://haikalariffhalim.github.io/no15/examples/) · [Changelog](https://haikalariffhalim.github.io/no15/changelog)

</div>

## Highlights

<table>
<tr>
<td width="50%">

### Performance

- **950x faster** metadata extraction
- **1.9x faster** thumbnail generation
- **2.6x faster** concurrent operations
- **SIMD-accelerated** JPEG codec
- **Zero-copy** cropping & buffer handling

</td>
<td width="50%">

### Features

- **Fast Thumbnails** (shrink-on-load)
- **Native HEIC/HEIF** support
- **Smart Crop** (content-aware)
- **Composite / Watermark** (blend modes)
- **Dominant Colors** (UI theming)
- **ThumbHash & BlurHash** placeholders
- **Perceptual Hashing** (pHash/dHash)
- **ML Tensor Conversion** (SIMD)
- **EXIF metadata** read/write
- **Timeout & AbortSignal** support

</td>
</tr>
</table>

## Installation

```bash
bun add no15       # Bun
npm install no15   # npm
yarn add no15      # Yarn
pnpm add no15      # pnpm
```

## Quick Start

```typescript
import { resize, metadata, smartCrop, composite, transform, thumbhash, toTensor } from 'no15';

const buf = Buffer.from(await Bun.file('photo.jpg').arrayBuffer());
const logo = Buffer.from(await Bun.file('logo.png').arrayBuffer());

const info = await metadata(buf);                                    // Ultra-fast metadata
const resized = await resize(buf, { width: 200 });                   // Resize
const thumb = await smartCrop(buf, { aspectRatio: '1:1' });          // Content-aware crop
const marked = await composite(buf, {                                // Watermark / overlay
  layers: [{ input: logo, gravity: 'southEast', opacity: 0.7 }]
});
const { dataUrl } = await thumbhash(buf);                            // Placeholder image
const webp = await transform(buf, {                                  // Full pipeline
  crop: { aspectRatio: '16:9' }, resize: { width: 1280 },
  output: { format: 'webp', webp: { quality: 85 } }
});
const tensor = await toTensor(buf, {                                 // ML-ready tensor
  width: 224, height: 224, normalization: 'Imagenet', layout: 'Chw'
});

// Timeout & cancellation (all async functions)
const safe = await resize(buf, { width: 800 }, { timeoutMs: 5000 });
const ac = new AbortController();
await resize(buf, { width: 800 }, { signal: ac.signal });
```

## API

| Function | Description | Async | Sync |
|----------|-------------|:-----:|:----:|
| `metadata()` | Image dimensions, format, color info | ✅ | ✅ |
| `resize()` | Resize with multiple algorithms | ✅ | ✅ |
| `crop()` | Crop region (zero-copy) | ✅ | ✅ |
| `smartCrop()` | Content-aware crop | ✅ | ✅ |
| `composite()` | Overlay / watermark with blend modes | ✅ | ✅ |
| `dominantColors()` | Extract colors for UI theming | ✅ | ✅ |
| `thumbnail()` | Fast thumbnail (shrink-on-load) | ✅ | ✅ |
| `transform()` | Multi-operation pipeline | ✅ | ✅ |
| `toJpeg()` / `toPng()` / `toWebp()` | Format conversion | ✅ | ✅ |
| `blurhash()` / `thumbhash()` | Image placeholders | ✅ | ✅ |
| `toTensor()` | ML tensor (SIMD-accelerated) | ✅ | ✅ |
| `imageHash()` / `imageHashDistance()` | Perceptual hashing | ✅ | ✅ |
| `writeExif()` / `stripExif()` | EXIF metadata | ✅ | ✅ |

All async functions support `{ timeoutMs?, signal? }` for timeout & cancellation. All have sync variants (`resizeSync()`, etc.).

<p align="center">
  <a href="https://haikalariffhalim.github.io/no15/api/"><img src="https://img.shields.io/badge/Full_API_Reference-f97316?style=for-the-badge&logo=book&logoColor=white" alt="Full API Reference" /></a>
  <a href="https://haikalariffhalim.github.io/no15/examples/"><img src="https://img.shields.io/badge/Examples-10b981?style=for-the-badge&logo=code&logoColor=white" alt="Examples" /></a>
  <a href="https://haikalariffhalim.github.io/no15/api/timeout"><img src="https://img.shields.io/badge/Timeout_&_Cancellation-6366f1?style=for-the-badge&logo=clock&logoColor=white" alt="Timeout & Cancellation" /></a>
</p>

## Formats & Platforms

**Formats:** JPEG (TurboJPEG/SIMD), PNG, WebP, GIF, BMP, TIFF (read), HEIC/AVIF (macOS ARM64)

**Platforms:** macOS (ARM64, x64) · Linux (x64 glibc/musl, ARM64) · Windows (x64, ARM64)

## Development

```bash
git clone https://github.com/haikalariffhalim/no15.git && cd no15
bun install && bun run build && bun run build:ts && bun test
```

## License

[MIT](LICENSE) © [Haikal Ariff](https://github.com/haikalariffhalim)

<p align="center">
  <a href="https://haikalariffhalim.github.io/no15/"><img src="https://img.shields.io/badge/Documentation-f97316?style=for-the-badge&logo=readthedocs&logoColor=white" alt="Documentation" /></a>
  <a href="https://www.npmjs.com/package/no15"><img src="https://img.shields.io/badge/npm-cb3837?style=for-the-badge&logo=npm&logoColor=white" alt="npm" /></a>
  <a href="https://github.com/haikalariffhalim/no15"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
  <a href="https://github.com/haikalariffhalim/no15/issues"><img src="https://img.shields.io/badge/Issues-6366f1?style=for-the-badge&logo=github&logoColor=white" alt="Issues" /></a>
</p>
