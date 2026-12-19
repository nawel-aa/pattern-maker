import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

export default defineConfig({
    plugins: [react(), tailwindcss()],
    resolve: { tsconfigPaths: true },
    test: {
        setupFiles: ['./src/app/globals.css'],
        browser: {
            enabled: true,
            provider: playwright(),
            instances: [{ browser: 'chromium' }]
        }
    }
});
