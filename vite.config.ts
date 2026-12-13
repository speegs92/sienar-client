import { resolve } from 'path';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
	resolve: {
		alias: {
			'@sienar/core': resolve(import.meta.dirname, './packages/core/src/index.ts'),
		}
	}
});
