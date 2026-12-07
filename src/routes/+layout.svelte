<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<style>
    @reference "../app.css";

    :global(body) {
        @apply bg-dark;

		color: white;
		font-family: "Plus Jakarta Sans", "Inter", sans-serif;
    }

	:global(html) {
        scroll-behavior: smooth;
    }
</style>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<span id="top"></span>

{@render children()}
