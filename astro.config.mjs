// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwind from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
    experimental:{
        fonts: [{
            provider: fontProviders.google(),
            name: 'Roboto',
            cssVariable: '--font-vt323',
        }]
    },
    vite: {
        plugins: [tailwind()]
    }
});
