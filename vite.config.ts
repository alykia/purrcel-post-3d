import { defineConfig } from 'vite';

// Relative asset paths, so the built game works from any folder or sub-path
// (GitHub Pages serves it at https://<user>.github.io/<repo>/).
export default defineConfig({
    base: './',
    server: {
        // art sources and Astra job folders are big and change while Astra works: don't watch them
        watch: { ignored: ['**/art/**', '**/.astra/**', '**/explore/shots/**', '**/dist/**'] },
    },
});
