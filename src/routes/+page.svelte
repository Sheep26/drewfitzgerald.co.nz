<script lang="ts">
    import HomeButton from "#lib/components/HomeButton.svelte";
    import Hobby from "#lib/components/Hobby.svelte";

    import Grid from "#lib/components/Grid.svelte";
    import GridCard from "#lib/components/GridCard.svelte";

    import type { PageData } from './$types';
    import { onMount } from "svelte";
    let { data }: { data: PageData } = $props();

    const iWasBorn = new Date(2009, 6, 30);
    const currentTime = new Date();
    const age = currentTime.getFullYear() - iWasBorn.getFullYear() - (currentTime.getMonth() < iWasBorn.getMonth() || (currentTime.getMonth() === iWasBorn.getMonth() && currentTime.getDate() < iWasBorn.getDate()) ? 1 : 0);

    let row: HTMLUListElement;
	let animationFrame: any;
	let lastFrame = 0;
	let offset = 0;

	const carousel_speed = 42;

    function animate(timestamp: number) {
		if (!row) {
			animationFrame = requestAnimationFrame(animate);

			return;
		}

		if (lastFrame) {
			const delta = Math.min(timestamp - lastFrame, 50);
			const width = row.scrollWidth / 2;

			offset += carousel_speed * delta / 1000;

			if (offset >= width)
				offset -= width;

			row.style.transform = `translate3d(${-offset}px, 0, 0)`;
		}

		lastFrame = timestamp;
		animationFrame = requestAnimationFrame(animate);
	}

    onMount(() => {
        lastFrame = 0;
        let iframe = document.getElementById('hackclub-webring') as HTMLIFrameElement;

        if (iframe?.dataset.src)
            iframe.src = iframe.dataset.src;

		animationFrame = requestAnimationFrame(animate);
		return () => cancelAnimationFrame(animationFrame);
    });
</script>

<style>
    .hero {
        background: linear-gradient(
            135deg,
            rgb(0, 136, 255) 7.5%,
            rgb(0, 255, 81) 50%,
            rgb(255, 0, 0) 92.5%
        );

        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
    }

    .carousel-row::-webkit-scrollbar {
		display: none;
	}

	.carousel-row {
		will-change: transform;
		transform: translate3d(0, 0, 0);
	}
</style>

<HomeButton />

<section class="flex flex-col justify-between h-svh">
    <div class="mx-auto flex flex-col md:flex-row h-full w-[90%] items-center justify-center md:justify-between min-[1920px]:w-[80%] md:-mt-[5vh]">
        <div class="md:mt-[20vh] text-[58px] font-normal min-[1920px]:text-[74px]">
            <span class="font">Welcome!</span>
        </div>

        <div class="hero w-full bg-clip-text text-center text-[4rem] md:text-[8rem]">
            <span class="hero">Hello World!</span>
        </div>
    </div>

    <div class="absolute top-[8vh] rotate-350 w-full flex flex-col">
        <ul bind:this={row} class="carousel-row flex flex-row gap-8 list-none w-max">
            {#each data.banner as image}
                <li class="shrink-0 flex-none snap-start">
                    <img style="width: auto; height: 96px;" src={image} alt={image}>
                </li>
            {/each}
        </ul>
    </div>

    <div class="mb-4 flex items-center justify-center">
        <a class="rounded-lg bg-[rgba(118,194,248,0.2)] hover:hover:bg-[rgba(118,194,248,0.35)] p-1.5 text-[1.15rem] font-medium text-[lightgrey] no-underline" href="#hello">View more -></a>
    </div>
</section>

<section id='hello' class="box-border flex flex-col justify-between min-h-svh pt-[16px]">
    <div class="flex flex-col text-center items-center w-full gap-4">
        <h1 class="text-3xl font-bold">Hey, I'm Drew Fitzgerald!</h1>

        <span class="flex flex-col items-center w-full gap-2 text-center">
            <span class="font-bold md:max-w-[40vw] text-center leading-8 mb-[8vh]">
                I'm a {age} year old programmer from New Zealand interested in <Hobby>Programming</Hobby>, <Hobby>Photography</Hobby>, <Hobby>Engineering</Hobby>, <Hobby>Web development</Hobby>, <Hobby>Cybersecurity</Hobby>, <Hobby>Singing</Hobby> and <Hobby>Guitar</Hobby>.
            </span>

            <div class="flex flex-col gap-4 mb-2">
                <h2 class="font-bold text-4xl">My Coding Stats</h2>

                <div class="flex flex-row flex-wrap gap-4 justify-center items-center">
                    <img src="https://github-readme-stats.hackclub.dev/api/wakatime?username=33615&api_domain=hackatime.hackclub.com&theme=radical&custom_title=Hackatime+Stats&layout=compact&cache_seconds=0&langs_count=8" alt="My Hackatime stats"  loading="lazy" decoding="async" />
                    <img src="https://github-stats-extended.vercel.app/api?username=Sheep26&theme=radical" alt="My Github stats" loading="lazy" decoding="async" />
                </div>
            </div>

            <div class="font-bold flex flex-col">
                <h2 class="font-bold text-3xl">My links</h2>
                <a href='mailto:contact@drewfitzgerald.co.nz' class="mb-2">Email: contact@drewfitzgerald.co.nz</a>

                <div class="flex flex-col gap-1">
                    <a class="rounded-lg bg-[rgba(118,194,248,0.2)] hover:hover:bg-[rgba(118,194,248,0.35)] p-1" target='_blank' rel='noopener noreferrer' href='https://github.com/Sheep26/'>Github</a>
                    <a class="rounded-lg bg-[rgba(118,194,248,0.2)] hover:hover:bg-[rgba(118,194,248,0.35)] p-1" target='_blank' rel='noopener noreferrer' href='https://www.instagram.com/drew.fitzgerald_/'>Instagram</a>
                </div>
            </div>
        </span>
    </div>

    <div class="mb-4 flex items-center justify-center">
        <a class="rounded-lg bg-[rgba(118,194,248,0.2)] hover:hover:bg-[rgba(118,194,248,0.35)] p-1.5 text-[1.15rem] font-medium text-[lightgrey] no-underline" href="#photography">My Photography -></a>
    </div>
</section>

<section id='photography' class="box-border flex flex-col min-h-svh pt-[16px] text-center gap-4">
    <h2 class="font-bold text-4xl">My Photography</h2>

    <div class="px-8 md:grid">
        <Grid grid='min-[1000px]:grid-cols-3 min-[1920px]:grid-cols-5'>
            {#await data.images}
                <span>Loading images</span>
            {:then images}
                {#each images as photo}
                    <GridCard image={photo} />
                {/each}
            {:catch error}
                <span>Error loading images</span>
            {/await}
        </Grid>
    </div>
</section>

<section class='py-6 flex flex-row justify-center'>
    <div class='grid grid-cols-3 md:grid-cols-5 gap-2'>
        <a target="_blank" rel="noopener noreferrer" href="https://ingo.au"><img src="/badges/ingo.png" alt="Ingo Wolf" width="88" height="31"></a>
        <a target="_blank" rel="noopener noreferrer" href="https://joshp.nz"><img src="/badges/joshp.gif" alt="Josh's site" width="88" height="31"></a>
        <a target="_blank" rel="noopener noreferrer" href="https://notoverkill.com"><img src="/badges/notoverkill.gif" alt="notoverkill" width="88" height="31"></a>
        <a target="_blank" rel="noopener noreferrer" href="https://www.notahomelab.xyz/"><img src="/badges/notahomelab.png" alt="Not a home lab" loading="lazy" decoding="async" width="88" height="31"></a>
        <a target="_blank" rel="noopener noreferrer" href="https://hackclub.com"><img src="/badges/hackclub.gif" alt="Hack Club" width="88" height="31"></a>
        <a target="_blank" rel="noopener noreferrer" href="https://github.com"><img src="/badges/github.gif" alt="Github" width="88" height="31"></a>
        <a target="_blank" rel="noopener noreferrer" href="https://www.vim.org"><img src="/badges/vim.gif" alt="Vim" width="88" height="31"></a>
        <a target="_blank" rel="noopener noreferrer" href="https://notbyai.fyi"><img src="/badges/notbyai.png" alt="Not by ai" width="88" height="31"></a>
        <a target="_blank" rel="noopener noreferrer" href="https://www.kernel.org"><img alt="Made on GNU/Linux" width="88" height="31" src="/badges/madeon_linux.gif"></a>
        <a target="_blank" rel="noopener noreferrer" href="https://kernel.org/"><img src="/badges/linux.gif" alt="Linux" /></a>
        <img height="31" width="88" src="/badges/madebyahuman.svg" alt="Made by humans Human">
        <img height="31" width="88" src="/badges/firefoxnow.gif" alt="Firefox now">
    </div>
</section>

<div class="hidden md:block fixed bottom-1 right-10 flex flex-col gap-2 rounded-xl bg-[rgba(25,25,25,0.95)] p-4 pb-2">
    <span>Hackclub Webring!</span>

    <iframe id="hackclub-webring" data-src="https://webring.hackclub.com/embed.html" width="150" height="50" frameborder="0" scrolling="no" title="Hackclub Webring" loading="lazy"></iframe>
</div>