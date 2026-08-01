import type { BunPressConfig } from "@stacksjs/bunpress";

export default {
	// Cloud Deployment Configuration
	cloud: {
		cacheControl: "max-age=31536000, public",

		// Use BUNNY CDN for DNS management
		// API credentials loaded from environment variables:
		// BUNNY_CDN_API_KEY and BUNNY_CDN_SECRET_KEY

		domain: "no15.dev",
		driver: "aws",
		// bucket, distributionId, and certificateArn are auto-inferred
		invalidateCache: true,
		region: "south-east-2",
		waitForInvalidation: false,
	},
	markdown: {
		features: {
			badges: true,
			codeBlocks: {
				diffs: true,
				focus: true,
				lineHighlighting: true,
				lineNumbers: true,
			},
			codeGroups: true,
			codeImports: true,
			containers: true,
			customAnchors: true,

			githubAlerts: true,
			imageLazyLoading: true,
			includes: true,
			inlineFormatting: true,
			inlineToc: true,
		},
		toc: {
			enabled: true,
			maxDepth: 3,
			minDepth: 2,
			position: "sidebar",
		},
	},

	nav: [
		{ link: "/", text: "Home" },
		{
			link: "/guide/",
			text: "Guide",
		},
		{
			link: "/api/",
			text: "API",
		},
		{
			link: "https://github.com/haikalariffhalim/no15.git",
			text: "GitHub Profile",
		},
	],
	sitemap: {
		baseUrl: "https://no15.dev",
		enabled: true,
	},
	verbose: false,
} satisfies BunPressConfig;
