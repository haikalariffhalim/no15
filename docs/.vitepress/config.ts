import { defineConfig } from "vitepress";

export default defineConfig({
	base: process.env.VERCEL ? "/" : "/no15/",
	cleanUrls: true,
	description: "High-performa",

	head: [
		[
			"link",
			{ href: "/no15/logo.svg", rel: "icon", type: "image/svg+xml" },
		],
		["meta", { content: "#f97316", name: "theme-color" }],
		["meta", { content: "website", name: "og:type" }],
		["meta", { content: "no15", name: "og:title" }],
		[
			"meta",
			{
				content: "High-performance image processing",
				name: "og:description",
			},
		],
		["meta", { content: "no15", name: "og:site_name" }],
		["meta", { content: "summary_large_image", name: "twitter:card" }],
		["meta", { content: "no15", name: "twitter:title" }],
		[
			"meta",
			{
				content: "High-performance image processing ",
				name: "twitter:description",
			},
		],
		[
			"meta",
			{
				content:
					"image processing, bun, nodejs, rust, heic, webp, jpeg, resize, thumbnail, performance",
				name: "keywords",
			},
		],
	],

	lastUpdated: true,

	markdown: {
		lineNumbers: false,
		theme: {
			dark: "github-dark",
			light: "github-light",
		},
	},

	themeConfig: {
		carbonAds: undefined,

		docFooter: {
			next: "Next",
			prev: "Previous",
		},

		editLink: {
			pattern:
				"https://github.com/haikalariffhalim/no15/edit/main/docs/:path",
			text: "Edit this page on GitHub",
		},

		footer: {
			copyright:
				'Copyright © 2025 <a href="https://github.com/haikalariffhalim">HaikalAriff</a>',
			message:
				'Released under the <a href="https://github.com/haikalariffhalim/no15/blob/main/LICENSE">MIT License</a>.',
		},

		lastUpdated: {
			formatOptions: {
				dateStyle: "medium",
			},
			text: "Last updated",
		},
		logo: "/logo.svg",

		nav: [
			{ activeMatch: "/guide/", link: "/guide/", text: "Guide" },
			{ activeMatch: "/api/", link: "/api/", text: "API" },
			{ activeMatch: "/examples/", link: "/examples/", text: "Examples" },
			{
				items: [
					{ link: "/changelog", text: "Changelog" },
					{
						items: [
							{
								link: "https://www.npmjs.com/package/hallm-no15",
								text: "npm",
							},
							{
								link: "https://github.com/haikalariffhalim/no15.git",
								text: "GitHub",
							},
						],
						text: "Links",
					},
				],
				text: "v0.1.0",
			},
		],

		outline: {
			label: "On this page",
			level: [2, 3],
		},

		search: {
			options: {
				detailedView: true,
			},
			provider: "local",
		},

		sidebar: {
			"/api/": [
				{
					collapsed: false,
					items: [
						{ link: "/api/", text: "Overview" },
						{ link: "/api/metadata", text: "metadata" },
						{ link: "/api/resize", text: "resize" },
						{ link: "/api/crop", text: "crop" },
						{ link: "/api/to-jpeg", text: "toJpeg" },
						{ link: "/api/to-png", text: "toPng" },
						{ link: "/api/to-webp", text: "toWebp" },
						{ link: "/api/transform", text: "transform" },
						{ link: "/api/blurhash", text: "blurhash" },
						{ link: "/api/thumbhash", text: "thumbhash" },
						{ link: "/api/tensor", text: "toTensor" },
						{ link: "/api/image-hash", text: "imageHash" },
						{ link: "/api/smart-crop", text: "smartCrop" },
						{ link: "/api/composite", text: "composite" },
						{
							link: "/api/dominant-colors",
							text: "dominantColors",
						},
						{ link: "/api/thumbnail", text: "thumbnail" },
						{ link: "/api/exif", text: "EXIF Metadata" },
						{
							link: "/api/timeout",
							text: "Timeout & Cancellation",
						},
					],
					text: "API Reference",
				},
				{
					collapsed: false,
					items: [{ link: "/api/types", text: "Options" }],
					text: "Types",
				},
			],
			"/changelog": [
				{
					items: [{ link: "/changelog", text: "All Releases" }],
					text: "Changelog",
				},
			],
			"/examples/": [
				{
					collapsed: false,
					items: [
						{ link: "/examples/", text: "Overview" },
						{ link: "/examples/basic-usage", text: "Basic Usage" },
						{ link: "/examples/cropping", text: "Cropping" },
						{
							link: "/examples/heic-conversion",
							text: "HEIC Conversion",
						},
						{
							link: "/examples/exif-metadata",
							text: "EXIF Metadata",
						},
						{
							link: "/examples/thumbhash",
							text: "ThumbHash Placeholders",
						},
						{
							link: "/examples/tensor",
							text: "ML Tensor Conversion",
						},
						{
							link: "/examples/image-hash",
							text: "Perceptual Hashing",
						},
						{ link: "/examples/smart-crop", text: "Smart Crop" },
						{
							link: "/examples/composite",
							text: "Composite & Watermark",
						},
						{
							link: "/examples/dominant-colors",
							text: "Dominant Colors",
						},
						{
							link: "/examples/thumbnail",
							text: "Thumbnail Generation",
						},
						{
							link: "/examples/api-endpoint",
							text: "API Endpoint",
						},
						{
							link: "/examples/batch-processing",
							text: "Batch Processing",
						},
					],
					text: "Examples",
				},
			],
			"/guide/": [
				{
					collapsed: false,
					items: [
						{ link: "/guide/", text: "Introduction" },
						{ link: "/guide/installation", text: "Installation" },
						{ link: "/guide/quick-start", text: "Quick Start" },
					],
					text: "Getting Started",
				},
				{
					collapsed: false,
					items: [
						{ link: "/guide/formats", text: "Image Formats" },
						{ link: "/guide/resizing", text: "Resizing" },
						{
							link: "/guide/transformations",
							text: "Transformations",
						},
						{ link: "/guide/heic", text: "HEIC Support" },
					],
					text: "Core Concepts",
				},
				{
					collapsed: false,
					items: [
						{ link: "/guide/tensor", text: "ML Tensor Conversion" },
						{ link: "/guide/performance", text: "Performance" },
						{ link: "/guide/architecture", text: "Architecture" },
						{ link: "/guide/async-sync", text: "Async vs Sync" },
						{
							link: "/guide/error-handling",
							text: "Error Handling",
						},
						{
							link: "/guide/bun-executable",
							text: "Executables",
						},
					],
					text: "Advanced",
				},
			],
		},
		siteTitle: "no15",

		socialLinks: [
			{
				icon: "github",
				link: "https://github.com/haikalariffhalim/no15.git",
			},
			{ icon: "npm", link: "https://www.npmjs.com/package/hallm-no15" },
		],
	},
	title: "no15",
});
