<script lang="ts">
	import { themeState, toKebab } from '$lib/theme.svelte';
	import Sidebar from '$lib/components/Sidebar.svelte';
	import TemplateSite from '$lib/components/TemplateSite.svelte';

	const cssVars = $derived(
		Object.entries(themeState)
			.map(([key, value]) => `--color-${toKebab(key)}: ${value};`)
			.join('')
	);
</script>

<svelte:head>
	{@html `<style>:root { ${cssVars} }</style>`}
</svelte:head>

<div class="flex h-full w-full flex-row">
	<Sidebar />
	<TemplateSite />
</div>
