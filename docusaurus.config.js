const { themes: prismThemes } = require('prism-react-renderer');

module.exports = {
	title: 'UX Terms',
	tagline: 'This list of common user experience (UX) design terms provides an overview of key topics in UX/UI design, research, and writing. Whether you are just starting your career or switching from another field, you can learn UX terminology and feel confident in your job search.',
	url: 'https://uxterm.amanmittal.me',
	baseUrl: '/',
	favicon: 'img/favicon1.png',
	organizationName: 'amanxmittal',
	projectName: 'uxterm',
	staticDirectories: ['static'],
	themeConfig: {
		navbar: {
			logo: {
				alt: 'UX Guide by Aman Mittal Logo',
				src: 'img/ux-guide-by-aman-mittal-logo.svg',
				srcDark: 'img/ux-guide-by-aman-mittal-logo-dark.svg',
			},
			items: [
				{
					to: '/',
					activeBaseRegex: '^/$',
					label: 'Glossary Hub',
					position: 'left',
				},
				{
					to: '/tags',
					label: 'Browse by Topic',
					position: 'left',
				},
				{
					to: '/tags/ux-laws-psychology',
					label: 'UX Laws',
					position: 'left',
				},
				{
					to: '/tags/user-research',
					label: 'Research',
					position: 'left',
				},
				{
					to: '/practice',
					label: 'Practice & Quiz',
					position: 'left',
				},
			],
		},
		tableOfContents: {
			minHeadingLevel: 2,
			maxHeadingLevel: 5,
		},
		image: 'img/ux-guide-by-aman-mittal-logo.svg',
		metadata: [
			{ name: 'twitter:card', content: 'summary' },
			{ property: 'og:type', content: 'website' },
		],
		prism: {
			theme: prismThemes.dracula,
		},
		colorMode: {
			defaultMode: 'light',
			disableSwitch: false,
			respectPrefersColorScheme: true,
		},
		trailingSlash: false,
	},
	themes: [
		[
			require.resolve('@easyops-cn/docusaurus-search-local'),
			{
				hashed: true,
				docsRouteBasePath: '/',
				indexBlog: false,
				highlightSearchTermsOnTargetPage: true,
				explicitSearchResultPath: true,
			},
		],
	],
	presets: [
		[
			'@docusaurus/preset-classic',
			{
				docs: {
					routeBasePath: '/',
					sidebarPath: require.resolve('./sidebars.js'),
				},
				theme: {
					customCss: require.resolve('./src/scss/application.scss'),
				},
				blog: false,
				sitemap: {
					changefreq: 'weekly',
					priority: 0.5,
				},
			},
		],
	],
	plugins: [
		'docusaurus-plugin-sass',
		[
			'@docusaurus/plugin-client-redirects',
			{
				redirects: [
					{
						from: '/m/minimum-vable-product',
						to: '/m/minimum-viable-product',
					},
					{
						from: '/m/mobile-First Design',
						to: '/m/mobile-first-design',
					},
					{
						from: '/u/ux-companion',
						to: '/',
					},
				],
			},
		],
	],
	customFields: {
		keywords: [
			'ux terms',
			'ux design glossary',
			'user experience terminology',
			'ui design terms',
			'ux research',
			'information architecture',
		],
		image: 'img/ux-guide-by-aman-mittal-logo.svg',
	},
};
