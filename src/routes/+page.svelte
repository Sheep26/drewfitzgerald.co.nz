<script lang="ts">
    import HomeButton from "#lib/components/HomeButton.svelte";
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
</style>

<HomeButton />

<section class="flex flex-col justify-between h-svh">
    <div class="mx-auto flex h-full w-[90%] items-center justify-between min-[1920px]:w-[80%] md:-mt-[5vh]">
        <div class="mt-[20vh] text-[58px] font-normal min-[1920px]:text-[74px]">
            <span class="font">Welcome!</span>
        </div>

        <div class="hero w-full bg-clip-text text-center text-[8rem]">
            <span class="hero">Hello World!</span>
        </div>
    </div>

    <div class="mb-4 flex items-center justify-center">
        <a class="rounded-lg bg-[rgba(118,194,248,0.2)] p-1.5 text-[1.15rem] font-medium text-[lightgrey] no-underline hover:text-[grey]" href="#hello">View more -></a>
    </div>

    <div class="absolute bottom-2 right-2 flex flex-col gap-2">
        <span>Hackclub Webring!</span>

        <iframe src="https://webring.hackclub.com/embed.html" width="150" height="50" frameborder="0" scrolling="no" title="Hackclub Webring"></iframe>
    </div>
</section>

<section class="box-border flex flex-col justify-between h-svh pt-[16px] pl-[30px]">
    <div class="flex flex-col">
        <h2>Hey, I'm Drew Fitzgerald!</h2>
        <span class="p">I'm a 17 year old programmer from New Zealand.</span>
    </div>

    <div id="hello" class="flex justify-end w-full pr-[8px] pb-[8px] box-border">
        <div class="flex flex-col gap-2">
            <span>Hackclub Webring!</span>

            <iframe src="https://webring.hackclub.com/embed.html" width="150" height="50" frameborder="0" scrolling="no" title="Hackclub Webring"></iframe>
        </div>
    </div>
</section>