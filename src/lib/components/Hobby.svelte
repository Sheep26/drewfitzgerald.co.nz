<script>
    const { children } = $props();
</script>

<span class='p-1 rounded-md hobby font-bold'>{@render children()}</span>

<style>
    .hobby {
        background-color: rgb(80, 80, 80, 0.7);
    }
</style>