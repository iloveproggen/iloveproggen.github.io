import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
	plugins: [
		tailwindcss(),
		vue({
			template: {
				compilerOptions: {
					isCustomElement: (tag) => tag.startsWith('vf-'),
				},
			},
		}),
	],
	optimizeDeps: {
		exclude: ['@iloveproggen/gigax-designsystem'],
	},
})