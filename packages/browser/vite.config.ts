import { defineConfig } from 'vite';
import dts from 'unplugin-dts/vite';

export default defineConfig({
	build: {
		lib: {
			entry: 'src/index.ts',
			fileName: 'sienar-browser',
			formats: ['es']
		},
	},
	plugins: [
		dts({
			tsconfigPath: './tsconfig.app.json'
		}),
	],
	resolve: {
		alias: {
			'@sienar/core': '../core/src/index.ts',
			'@sienar/di': '../di/src/index.ts',
			'@sienar/app': '../app/src/index.ts',
			'@sienar/rendering': '../rendering/src/index.ts',
		}
	},
});