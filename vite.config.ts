import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
    plugins: [
        react(),
        svgr({ include: '**/*.svg?react' }),
        VitePWA({
            registerType: 'autoUpdate',
            manifest: false, // ← ОТКЛЮЧАЕМ ГЕНЕРАЦИЮ
            includeAssets: [
                'favicon.ico',
                'robots.txt',
                'apple-touch-icon.png',
            ],
            // manifest: {
            //     name: 'Eternal October',
            //     short_name: 'Eternal October',
            //     description: 'Магазин книг и карт Таро',
            //     theme_color: '#ffffff',
            //     background_color: '#ffffff',
            //     display: 'standalone',
            //     start_url: '/',
            //     scope: '/',
            //     icons: [
            //         {
            //             src: '/EternalOctober/icons/android-chrome-192x192.png',
            //             sizes: '192x192',
            //             type: 'image/png',
            //             purpose: 'any maskable',
            //         },
            //         {
            //             src: '/EternalOctober/icons/android-chrome-512x512.png',
            //             sizes: '512x512',
            //             type: 'image/png',
            //             purpose: 'any maskable',
            //         },
            //     ],
            // },
            workbox: {
                globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2,ttf}'],
                runtimeCaching: [
                    {
                        urlPattern: /^https:\/\/api\.itbook\.store\/.*/i,
                        handler: 'CacheFirst',
                        options: {
                            cacheName: 'api-cache',
                            expiration: {
                                maxEntries: 50,
                                maxAgeSeconds: 60 * 60 * 24,
                            },
                        },
                    },
                ],
            },
        }),
    ],
    base: process.env.NODE_ENV === 'production' ? '/EternalOctober/' : '/',
    resolve: {
        alias: {
            app: '/src/app',
            entities: '/src/entities',
            features: '/src/features',
            pages: '/src/pages',
            shared: '/src/shared',
            widgets: '/src/widgets',
        },
    },
    server: {
        port: 3000,
    },
    assetsInclude: ['**/*.ttf'],
})
