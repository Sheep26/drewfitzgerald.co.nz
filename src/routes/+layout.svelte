<script lang="ts">
	import './layout.css';
	import { page } from '$app/state';

	import favicon from '#lib/assets/favicon.webp';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	const canonicalUrl = $derived(`${page.url.origin}${page.url.pathname}`);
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
		overflow-x: clip;
    }
</style>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta property="og:title" content="Drew Fitzgerald">
	<meta property="og:description" content="Drew Fitzgerald, Programmer, Photographer, Tech enthusiast, Y12 Student at Wellington College">
	<meta name="description" content="Drew Fitzgerald, Programmer, Photographer, Tech enthusiast, Y12 Student at Wellington College">
	<meta property="og:url" content="https://drewfitzgerald.co.nz">
	<meta name="twitter:title" content="Drew Fitzgerald">
	<meta name="twitter:description" content="Drew Fitzgerald, Programmer, Photographer, Tech enthusiast, Y12 Student at Wellington College">
	<meta name="twitter:card" content="summary">
	<link rel="canonical" href={canonicalUrl}>

	<title>Drew Fitzgerald</title>
</svelte:head>

<span id="top"></span>

{@render children()}
