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
			exclude: ['src/**/*.test.ts', '**/now-ish_date-fns/**', '**/now-ish_temporal/**'],
		},
	},
});
