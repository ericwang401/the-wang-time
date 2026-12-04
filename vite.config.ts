import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// Builds plain HTML/CSS/JS into `build/`, so the site can go on any static host
			// (GitHub Pages, Cloudflare Pages, Netlify, Vercel, sites.duke.edu, ...).
			adapter: adapter(),

			// Empty for the custom domain. Set BASE_PATH (e.g. /the-wang-time) to serve from a subfolder.
			paths: {
				base: (process.env.BASE_PATH ?? '') as '' | `/${string}`
			}
		})
	]
});
