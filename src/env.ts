import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
    CDN_URL: { public: true }
});