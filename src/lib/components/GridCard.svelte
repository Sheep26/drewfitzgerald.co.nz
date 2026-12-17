<script lang="ts">
    const { href = '', image, alt = '', class: className = 'rounded-4xl shadow-xl gap-2', as = "div" } = $props();
</script>

<svelte:element this={as} {...(as === 'a' ? { href, target: '_blank', rel: 'noopener noreferrer' } : {})} class="w-full min-w-0 flex flex-col items-center justify-start {className}">
    <img class="block w-full h-auto rounded-3xl object-contain" src={image} alt={alt || 'Photography'} loading="lazy" decoding="async" />
</svelte:element>