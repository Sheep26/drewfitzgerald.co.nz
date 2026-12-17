import type { PageServerLoad } from './$types';
import { CDN_URL } from '$app/env/public';

export const load: PageServerLoad = async ({ params, locals, fetch }) => {
    // Fetch carousel images from the carousel folder
    const query_dir = await fetch(`${CDN_URL}/photography?ls`);
    const query_json = await query_dir.json();

    const images = query_json.files.filter((image: any) => image.ext === 'jpg').map((image: any) => `${CDN_URL}/photography/${image.href}`);
    return { images: images };
};