import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// Icons for the home-screen shortcuts (long-press the app icon).
// Stored here and written out at build time, so no extra files are needed in public/.
const SHORTCUT_ICONS = {
  'shortcut-expense.png': 'iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAMAAABlApw1AAAASFBMVEX////+///+/v/9/f/8/f/7/f/p7/3N2vunvflwlfQ/b/A+b/A9b/A9bvA8bvA8bfA7bfA6bfA1ae8yZu8vZO8uY+8sYu8jW+6inZvAAAACxklEQVR42u3bUXOjIBSG4RPRKGJcI2j//z9dm51tq9gbAV2677nrDBc+c6CRLzkyZF4CAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAwAPs1TX5wowg3XzPNmn6XMEdMP0S+umaXQ7jSY/gLFPXcur7k3rTG6A1r0//k2VZVksBD2ZvADG6UpK9acDRSmiZ5MToLP6LqV8lCpFJ9pFSQD98Ky/Pv/SBFW1Y58NwEx6/fyy/NmkOQaJzsC9UGvA0gKdpAWS5gTcChGvBUnOsZyzg14A98gFMDc+QEltAQAAAAAAAAAAAAAA8MMAr/xzVa3bB4yttzQ8N5Uo+ee63Ns+4G3aroyQm0qc/HNTtXh34mJJGP0Kz00lUv55tIJzU4mTf66rUnvPWlTewgi5qUTKP49WcG4q0fLPoxWYm0q8/PNwE4JyU4maXh2roNxUIuafAS04nptKzPwzoAWHz7Fcv4PCclOJ+cJ2+B9RwIve/wuY4gJO30Kd06JyPsT9s70XRbQOaNud/kEW7xAEXdaOv0q8tyDOJqqWl6Hu/E/i5WVUyiLK84d8Ayth3+WF7yKlpLH9NRcaMy8XAilLta39xtyUv/B9ZWOf/VVXStc2VWAHau36/rJLvRndcqWvvbrvXur9dXWjR2uujFUeZpyd3dT4Tawyj9uVdrZ9N1wbbPXGPDbVTt8FW9uVnekGokUAAAAAAAAAAAAAAAD8Uz893gdk89Pj3dw0px9/7+amIfnn+QMQ/iFIdQQSjaD4uWlQ/nn+BIeXm1apJlCSjWGtctPQ/POKQbjP3DRC/nnNKOKX3DQ0/7xmGPQjNw3PPy8ax/2bm4bnn5cNRL9y0wj5JyPpAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwfUbtq5gJD5EEG4AAAAASUVORK5CYII=',
  'shortcut-check.png': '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',
  'shortcut-exchange.png': 'iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAMAAABlApw1AAAASFBMVEX///////7//v7//fz//fv+/fv98ej63cX1wJLul0zqfiLqfB/qfB7qex3qexzqehzqehvqehrpehrqeBfpdBHpcg3ocArobgYYKZ4HAAADfklEQVR42u3b63arIBAF4KkaRbkoVZL3f9ODNiZpzy8YUFlrzwvUrwnbGSA0FV4EAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAlQFj4QBrddEAOwyLLBhg5qHrnSwacGv7uywZ0NKtf2hTMKAiEsukC/4E6pqEm1W5gIoa6vhhdCYgieBUgBewwygCMBqTCkA1O4yCAVrZeda8UnYHEDuMQgFqcdr3AcxycgdQxQyjQIByvWjbtmNXQ6/iLeUwgLqLj7+cqlgCCvv/C6qaqqpqdv0RxIdRCEAvvX94ylCMMAoByLughrJUfBiFAKzyHQxlEmxhZLIC1i6eKspV61KOEFDM+zPLR/BFQtox8yLuqlxfoZpq8Yh4/iDAmqJNrudv/ZA8Zl7Extouj8B//2OH/KAXmfa7Cf6/1SSo/9avk4e0EsuQvpdYE3Se5THNnJ59N5eiml/xs8Rv1IW208b303d2Pb5fgbzFD2OkCZ/ItJLsml5vlPj4ucRMzImfiwz18fFzAQAvfs4HMOPndEDDjJ/zN3eZ8XP6J5DoiOMsAD9+TgYIO1/riMkYG/Q6X1IdUyYCaLsEPZA1ZroSQM5WxEzkVwFI5wedggHS9R21xQJG//y+MSgWYPRD1Ov2bKEAHz+CvvyWb6EAOc+Cat8ZFwrY4qfZdpeLBGzx01CpgJ/4qWkHTPxhX+kDAT/xU+8HFO33g7/d4hZljgI84+e9PZhkv6t3sz4GsMdP6l1eMSzqCMArfj7+doLyX0h/TKPzA97xk2Gj3VqTGfAZPxkEwqnMt1XsR/ykP6upuqDZiCKeX/6Kn+QnxmGvRIq69JnrqGwD3DIDvMDlSND3cZ+ymRexnvw7LNeJsV/EQfc+KLKL6G95lrG/TdJnXsTPex99+2ch8K/g+IdvqsAUjW8lljxLuRF3dUwz91fQ8K+h+btsvptTR7XT6jOMfHpLx70KOAzaLeq4geYzjNbXj1XM25jzbMMnGuLtqOxhlGSkNGY8fKjfw6jcbZXnUi4WsAvKBTzDqC54c/cZRuUCnmHUFn3A4cPoVjJgG/KLBqxhNNip5F+zamsL/znuOOEH0QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOSrfwZrX/23OUn3AAAAAElFTkSuQmCC',
};

function shortcutIcons() {
  return {
    name: 'travel-fx-shortcut-icons',
    apply: 'build',
    generateBundle() {
      for (const [fileName, data] of Object.entries(SHORTCUT_ICONS)) {
        this.emitFile({ type: 'asset', fileName, source: Buffer.from(data, 'base64') });
      }
    },
  };
}

const shortcutIcon = (src) => [
  { src, sizes: '192x192', type: 'image/png' },
  { src, sizes: '192x192', type: 'image/png', purpose: 'maskable' },
];

export default defineConfig({
  plugins: [
    react(),
    shortcutIcons(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'],
      manifest: {
        name: 'Travel FX',
        short_name: 'Travel FX',
        description: 'Multi-wallet travel currency calculator',
        theme_color: '#f8f9fb',
        background_color: '#f8f9fb',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
        shortcuts: [
          { name: 'Log expense', short_name: 'Log expense', description: 'Log a spend in your current wallet', url: '/?go=spend', icons: shortcutIcon('shortcut-expense.png') },
          { name: 'Check a shop', short_name: 'Check shop', description: "Check a money changer's rate", url: '/?go=check', icons: shortcutIcon('shortcut-check.png') },
          { name: 'Record exchange', short_name: 'Exchange', description: 'Record money you changed', url: '/?go=record', icons: shortcutIcon('shortcut-exchange.png') },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
      }
    })
  ]
});
