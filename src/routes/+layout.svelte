<script lang="ts">
	import './layout.css';

	let { children } = $props();
</script>

<svelte:head>
	<meta charset="UTF-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<meta name="author" content="謝孟哲" />
	<meta
		name="description"
		content="A fast and reactive color palette generator and theme preview tool. Built to help developers and designers visualize and tweak UI color schemes in real time, then easily export their work."
	/>
	<meta property="og:title" content="Color Palette" />
	<meta property="og:type" content="website" />
	<meta property="og:image" content="https://cdn.hsieh-dev.us.ci/icons/favicon.ico" />
	<meta property="og:image:type" content="image/x-icon" />
	<meta
		property="og:image:alt"
		content="A white rounded square icon featuring the black Chinese character '哲' in the center, with blue L-shaped corner borders at the top-left and bottom-right."
	/>
	<meta property="og:url" content="https://www.hsieh-dev.us.ci/color-palette" />
	<meta
		property="og:description"
		content="A fast and reactive color palette generator and theme preview tool. Built to help developers and designers visualize and tweak UI color schemes in real time, then easily export their work."
	/>
	<meta property="og:locale" content="zh_TW" />
	<meta property="og:locale_alternate" content="en_US" />
	<meta property="og:site_name" content="謝孟哲 - 全端工程師" />
	<title>Color Palette</title>
	<link rel="icon" href="https://cdn.hsieh-dev.us.ci/icons/favicon.ico" />
	<script type="application/ld+json">
		{
			"@context": "https://schema.org/",
			"@type": "WebSite",
			"name": "Color Palette",
			"url": "https://www.hsieh-dev.us.ci/color-palette"
		}
	</script>
</svelte:head>

{@render children()}
