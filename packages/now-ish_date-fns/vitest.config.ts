import {defineConfig} from 'vite-plus/test/config';

export default defineConfig({
	resolve: {
		tsconfigPaths: true,
	},
	test: {
		include: ['src/**/*.test.ts'],
		passWithNoTests: true,
		coverage: {
			include: ['src/**/*.ts'],
			exclude: ['src/**/*.test.ts', '**/now-ish/**', '**/now-ish_temporal/**'],
		},
	},
});
