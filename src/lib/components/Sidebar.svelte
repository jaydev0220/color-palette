<script lang="ts">
	import { themeState, toKebab, type ThemeKeys } from '$lib/theme.svelte';

	const formatTag = (str: string) => {
		return str.substring(0, 1).toUpperCase() + str.substring(1).replace(/([A-Z])/, ' $1');
	};

	async function copyColorPalette() {
		let themeStr = Object.entries(themeState)
			.map(([key, value]) => `--color-${toKebab(key)}: ${value};`)
			.join('\n');

		await navigator.clipboard.writeText(themeStr);
	}
</script>

{#snippet colorControl(key: ThemeKeys)}
	<div class="text flex w-11/12 max-w-54 justify-between gap-2 px-4 py-2 font-bold text-[#111827]">
		<label for={key}>{formatTag(key)}:</label>
		<input type="color" id={key} bind:value={themeState[key]} />
	</div>
{/snippet}

<div
	class="flex h-full w-80 flex-col gap-2 rounded-tr-xl rounded-br-xl bg-gray-300 px-4 py-6 text-xl"
>
	{#each Object.keys(themeState) as key (key)}
		{@render colorControl(key as ThemeKeys)}
	{/each}

	<button
		class="mx-auto mt-4 max-w-fit rounded-xl bg-[#2563eb] px-4 py-2"
		onclick={copyColorPalette}
	>
		Copy Color Palette
	</button>
</div>
