import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.js'],
            refresh: true,
        }),
    ],
    // server: {
    //     host: true,
    //     strictPort: true,
    //     allowedHosts: ['7937-114-125-57-1.ngrok-free.app'],
    // }
});
