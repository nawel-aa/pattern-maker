import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import { env } from 'node:process';
import { defineConfig } from 'vitest/config';
import type { BrowserInstanceOption } from 'vitest/node';

const instances: BrowserInstanceOption[] = [{ browser: 'chromium' }];
if (env.CI) {
    instances.push({ browser: 'firefox' });
    instances.push({ browser: 'webkit' });
}

export default defineConfig({
    plugins: [react(), tailwindcss()],
    resolve: { tsconfigPaths: true },
    test: {
        setupFiles: ['./src/app/globals.css'],
        browser: {
            enabled: true,
            provider: playwright(),
            instances
        }
    }
});
