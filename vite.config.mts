import { defineConfig, mergeConfig } from 'vite';
import { solidConfig } from '@nativescript/vite/solid';
import { protect, restore } from './postcss-masonkit.mjs';
import { nativescriptSolid } from './solid-workarounds.mjs';

export default defineConfig(({ mode }) =>
  mergeConfig(solidConfig({ mode }), {
    plugins: [...nativescriptSolid()],
    optimizeDeps: {
      exclude: [
        // Served as is, so nativescriptSolid() can patch it.
        '@nativescript-community/solid-js',
        // MasonKit must load as a single instance in dev. A pre-bundled subpath
        // (e.g. `/elements`) would get its own copy of the package.
        '@triniwiz/nativescript-masonkit',
        '@triniwiz/nativescript-masonkit/web',
        '@triniwiz/nativescript-masonkit/elements',
      ],
    },
    css: {
      postcss: {
        // Lets Tailwind layout utilities (flex, grid, gap, max-w, ...) reach
        // MasonKit views instead of being stripped for core layouts.
        plugins: [protect(), restore()],
      },
    },
  }),
);
