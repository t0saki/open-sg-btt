import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor';
          if (id.includes('/src/data/questions/part1/')) return 'qbank-part1';
          if (id.includes('/src/data/questions/part2/')) return 'qbank-part2';
          if (id.includes('/src/data/questions/part3/')) return 'qbank-part3';
          if (id.includes('/src/visuals/')) return 'visuals';
          if (id.includes('/src/handbook/') || id.includes('/src/labs/')) {
            return 'handbook-labs';
          }
        },
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['tests/**/*.test.{ts,tsx}'],
  },
});
