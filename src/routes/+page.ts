import type { PageLoad } from './$types';
import { CDN_URL } from '$app/env/public';

export const load: PageLoad = async ({ fetch }) => {
    const images = fetch(`${CDN_URL}/photography?ls`).then((res: any) => res.json()).then((json: any) => json.files.filter((image: any) => image.ext === 'jpg').map((image: any) => `${CDN_URL}/photography/${image.href}`));

    return { images };
};