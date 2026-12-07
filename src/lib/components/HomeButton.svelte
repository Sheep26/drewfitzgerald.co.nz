<script lang="ts">
    import { onMount } from 'svelte';
    let home_button: HTMLAnchorElement;

    onMount(() => {
        const handleScroll = () => {
            if (window.scrollY > 200)
                home_button.classList.add('shown');
            else
                home_button.classList.remove('shown');
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    });
</script>

<a bind:this={home_button} style="background: rgba(248, 231, 118, 0.2);" class="rounded-md p-1.25 fixed top-[20px] right-[30px] opacity-0 transition-opacity duration-100 [&.shown]:opacity-100" href="#top"><img alt="Home button" src="/svg/home_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg" /></a>