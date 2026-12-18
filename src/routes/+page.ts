import type { PageLoad } from './$types';
import { CDN_URL } from '$app/env/public';
import { browser } from '$app/env';

export const load: PageLoad = async ({ fetch }) => {
    const images = fetch(`${CDN_URL}/photography?ls`).then((res: any) => res.json()).then((json: any) => json.files.filter((image: any) => image.ext === 'jpg').map((image: any) => `${CDN_URL}/photography/${image.href}`));
    const banner: string[] = [
        "/banner/orpheus_yippee.png",
        "/banner/orphskatepcb.png",
        "/banner/olap_out.png",
        "/banner/thehackstrikesback.png",
        "/banner/anxious.png",
        "/banner/orphjuice.png",
        "/banner/orphscared.png",
        "/banner/osnug_out.png",
        "/banner/imahackclubber.png",
        "/banner/hackclubinside.png",
        "/banner/hacktothefuture.png"
    ];

    const count = browser ? Math.max(1, Math.ceil(window.innerWidth / 1920)) : 1;
    return { images, banner: Array.from({ length: count * 2 }, () => banner).flat() };
};