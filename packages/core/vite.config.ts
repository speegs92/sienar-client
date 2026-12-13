import { defineConfig } from 'vite';
import dts from 'unplugin-dts/vite';

export default defineConfig({
	build: {
		lib: {
			entry: 'src/index.ts',
			fileName: 'sienar-core',
			formats: ['es']
		},
	},
	plugins: [
		dts({
			tsconfigPath: './tsconfig.app.json'
		}),
	],
});