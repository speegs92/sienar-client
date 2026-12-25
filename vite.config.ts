import { resolve } from 'path';
import { defineConfig } from 'vite';
import babel from '@rolldown/plugin-babel';

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		babel({
			presets: [
				{
					preset: () => (
						{
							plugins: [["@babel/plugin-proposal-decorators", { version: "2023-11" }]]
						}
					),
					rolldown: {
						filter: {
							code: '@'
						}
					}
				}
			]
		})
	],
	resolve: {
		alias: {
			'@sienar/core': resolve(import.meta.dirname, './packages/core/src/index.ts'),
			'@sienar/di': resolve(import.meta.dirname, './packages/di/src/index.ts'),
			'@sienar/app': resolve(import.meta.dirname, './packages/app/src/index.ts'),
			'@sienar/browser': resolve(import.meta.dirname, './packages/browser/src/index.ts'),
			'@sienar/rendering': resolve(import.meta.dirname, './packages/rendering/src/index.ts'),
			'@sienar/jsx': resolve(import.meta.dirname, './packages/jsx/src'),
		}
	}
});
