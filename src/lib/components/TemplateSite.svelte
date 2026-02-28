<script lang="ts"></script>

{#snippet interactiveCard(title: string, subtitle: string, accentClass: string)}
	<article
		class="bg-surface border-border hover:border-text-muted group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-8 transition-colors duration-300"
	>
		<div class="z-10">
			<h3 class="text-text-primary mb-2 text-2xl font-black tracking-tight">{title}</h3>
			<p class="text-text-muted text-sm leading-relaxed font-medium">{subtitle}</p>
		</div>
		<div class="z-10 mt-12 flex items-center justify-between">
			<button
				class="bg-background text-text-primary border-border group-hover:bg-text-primary group-hover:text-background rounded-full border px-6 py-3 text-sm font-bold tracking-wide transition-all duration-300"
			>
				Explore Module
			</button>
			<div
				class="border-border flex h-10 w-10 animate-[spin_10s_linear_infinite] items-center justify-center rounded-full border-2 border-dashed"
			>
				<div class="h-3 w-3 rounded-full {accentClass}"></div>
			</div>
		</div>
		<div
			class="absolute -top-12 -right-12 h-48 w-48 rounded-full {accentClass} pointer-events-none opacity-5 blur-3xl transition-opacity duration-700 group-hover:opacity-20"
		></div>
	</article>
{/snippet}

{#snippet statBlock(value: string, label: string)}
	<div class="border-border flex items-end justify-between border-b py-6 last:border-0">
		<span class="text-text-muted text-lg font-medium">{label}</span>
		<span class="text-text-primary text-4xl font-black tracking-tighter">{value}</span>
	</div>
{/snippet}

<main
	class="bg-background text-text-primary selection:bg-primary selection:text-background min-h-screen w-full font-sans"
>
	<div class="mx-auto max-w-screen-2xl p-4 md:p-8 lg:p-12 xl:p-16">
		<header class="mb-20 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
			<div class="lg:col-span-8">
				<div
					class="border-border bg-surface mb-8 inline-flex items-center gap-3 rounded-full border px-4 py-2"
				>
					<span class="bg-primary h-2.5 w-2.5 animate-pulse rounded-full"></span>
					<span class="text-text-muted text-xs font-bold tracking-widest uppercase">
						Palette Active
					</span>
				</div>
				<h1
					class="text-text-primary text-6xl leading-[0.9] font-black tracking-tighter md:text-8xl"
				>
					Systematic <br />
					<span class="text-text-muted font-serif italic">Aesthetics.</span>
				</h1>
			</div>
			<div class="flex flex-col gap-6 lg:col-span-4">
				<p class="text-text-primary text-lg leading-relaxed font-medium md:text-xl">
					A high-fidelity spatial canvas engineered to consume external CSS variable mappings.
					Observe color hierarchy in real-time.
				</p>
				<div class="flex gap-4">
					<button
						class="bg-primary text-background rounded-xl px-8 py-4 font-black tracking-wide shadow-[0_0_40px_-10px_var(--color-primary)] transition-transform hover:scale-105 active:scale-95"
					>
						Primary Action
					</button>
					<button
						class="bg-surface text-text-primary border-border hover:border-secondary hover:text-secondary rounded-xl border px-8 py-4 font-bold tracking-wide transition-colors"
					>
						Secondary
					</button>
				</div>
			</div>
		</header>

		<section class="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3 xl:grid-cols-4">
			<div
				class="bg-secondary relative col-span-1 flex flex-col justify-between overflow-hidden rounded-3xl p-8 md:col-span-2 md:p-12 lg:col-span-2 xl:col-span-2"
			>
				<h2 class="text-background z-10 max-w-md text-3xl leading-tight font-black md:text-5xl">
					Evaluating secondary contrast and heavy weight.
				</h2>
				<div
					class="bg-background bg-opacity-10 border-background border-opacity-20 z-10 mt-20 w-full rounded-2xl border p-6 backdrop-blur-md"
				>
					<div class="bg-background bg-opacity-20 h-2 w-full overflow-hidden rounded-full">
						<div class="bg-background h-full w-[68%] rounded-full"></div>
					</div>
					<div
						class="text-background mt-4 flex justify-between text-sm font-bold tracking-widest uppercase"
					>
						<span>Capacity</span>
						<span>68%</span>
					</div>
				</div>
				<svg
					class="text-background pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 opacity-10"
					viewBox="0 0 100 100"
					fill="currentColor"
				>
					<path d="M0,50 a50,50 0 1,0 100,0 a50,50 0 1,0 -100,0" />
				</svg>
			</div>

			<div class="col-span-1 flex flex-col gap-4 md:gap-6 lg:col-span-1 xl:col-span-1">
				{@render interactiveCard(
					'Interface Architecture',
					'Surface and border mapping behaviors.',
					'bg-[var(--color-primary)]'
				)}
				<div
					class="bg-surface border-border flex grow flex-col justify-center rounded-3xl border p-8"
				>
					<div
						class="bg-background border-border mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border shadow-inner"
					>
						<div class="bg-primary h-6 w-6 rounded-full"></div>
					</div>
					<p class="text-text-muted text-sm leading-relaxed font-medium">
						Typography scaling against muted text variables to ensure WCAG legibility standards are
						maintained.
					</p>
				</div>
			</div>

			<div
				class="bg-surface border-border col-span-1 flex flex-col rounded-3xl border p-8 md:col-span-2 lg:col-span-3 xl:col-span-1"
			>
				<h3
					class="text-text-primary mb-6 flex items-center gap-3 text-sm font-black tracking-widest uppercase"
				>
					<span class="bg-secondary h-2 w-2 rounded-full"></span>
					Telemetry
				</h3>
				<div class="flex grow flex-col justify-center">
					{@render statBlock('99.9%', 'Reliability')}
					{@render statBlock('1.2ms', 'Latency')}
					{@render statBlock('48k', 'Operations')}
				</div>
			</div>
		</section>
	</div>
</main>
