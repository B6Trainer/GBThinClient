import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import eslint from 'vite-plugin-eslint';
import * as path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
	base: '/',
	plugins: [react(), eslint({
		exclude: ['**/jquery.js','**/nicepage.js', 'node_modules/**'], // Exclude jquery and other third-party libraries
	  })],
	define: {
		'process.env': process.env,
	},
	resolve: {
		alias: [
			{
				find: '@',
				replacement: path.resolve(__dirname, 'src'),
			},
			{
				find: '@helpers',
				replacement: path.resolve(__dirname, 'src/utils/helpers'),
			},
			{
				find: '@hooks',
				replacement: path.resolve(__dirname, 'src/utils/hooks'),
			},
			{
				find: '@hocs',
				replacement: path.resolve(__dirname, 'src/utils/hocs'),
			},
			{
				find: '@basecomponents',
				replacement: path.resolve(__dirname, 'src/components2'),
			},
			{
				find: '@webcomponents',
				replacement: path.resolve(__dirname, 'src/webcomponents'),
			},
			{
				find: '@appcomponents',
				replacement: path.resolve(__dirname, 'src/appcomponents/components'),
			},
			{
				find: '@apphome',
				replacement: path.resolve(__dirname, 'src/appcomponents'),
			},
			{
				find: '@assets',
				replacement: path.resolve(__dirname, 'src/assets'),
			},
		],
	},
});
