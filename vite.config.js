import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: process.env.VERCEL ? '/' : '/Basketqueue/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      // ลงทะเบียนแบบไม่รีโหลดหน้าเอง: เวอร์ชันใหม่จะใช้ตอนเปิดครั้งถัดไป ไม่ขัดจังหวะระหว่างเกม
      injectRegister: 'script-defer',
      manifest: {
        name: 'Basketball Queue',
        short_name: 'BasketQ',
        description: 'จัดคิวทีมบาสข้างสนาม ใช้ได้แม้ไม่มีเน็ต',
        lang: 'th',
        display: 'standalone',
        background_color: '#13161b',
        theme_color: '#13161b',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        skipWaiting: true,
        clientsClaim: true,
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
      },
    }),
  ],
});
