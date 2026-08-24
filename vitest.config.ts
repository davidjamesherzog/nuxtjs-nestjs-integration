import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';
import swc from 'unplugin-swc';

export default defineConfig({
  plugins: [
    vue(),
    swc.vite({
      tsconfigFile: './tsconfig-server.json',
      include: /server[\\/].*\.ts$/
    })
  ],
  test: {
    globals: true,
    include: [
      'client/**/*.spec.ts',
      'server/**/*.spec.ts',
      'server/**/*.e2e-spec.ts'
    ],
    exclude: ['node_modules', '.nuxt', '.output', '.nest']
  }
});
