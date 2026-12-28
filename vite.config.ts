import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	server: { port: 5176 },
	plugins: [tailwindcss(), sveltekit({ adapter: adapter({ fallback: '404.html' }) })]
});
