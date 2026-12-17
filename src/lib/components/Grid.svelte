<script>
    const { children, grid='grid-cols-3' } = $props();
</script>

<div class="flex flex-col justify-evenly gap-8 md:grid {grid} md:w-full md:gap-5 md:items-start">
    {@render children?.()}
</div>