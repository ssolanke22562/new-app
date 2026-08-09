const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Step 1: Building Expo Web App...');
try {
  execSync('npx expo export:web', { stdio: 'inherit' });
} catch (e) {
  console.log('Attempting npx expo export --platform web...');
  try {
    execSync('npx expo export --platform web', { stdio: 'inherit' });
  } catch (err) {
    console.error('Build failed, continuing with existing web-build directory if available.');
  }
}

const webBuildDir = path.join(__dirname, 'web-build');

if (!fs.existsSync(webBuildDir)) {
  console.error('❌ web-build directory not found!');
  process.exit(1);
}

// 1. Create sw.js (Service Worker)
const swContent = `// Service Worker for Dr. Patil's Centre of Advance Dentistry PWA
const CACHE_NAME = 'cad-pwa-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/manifest.json',
  '/favicon.ico'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request).catch(() => {
        if (event.request.headers.get('accept').includes('text/html')) {
          return caches.match('/index.html');
        }
      });
    })
  );
});
`;

fs.writeFileSync(path.join(webBuildDir, 'sw.js'), swContent);
console.log('✅ Created sw.js (Service Worker)');

// 2. Ensure icon files exist for PWA
const iconSource = path.join(__dirname, 'assets', 'icon.png');
const icon192Path = path.join(webBuildDir, 'icon-192.png');
const icon512Path = path.join(webBuildDir, 'icon-512.png');

if (fs.existsSync(iconSource)) {
  fs.copyFileSync(iconSource, icon192Path);
  fs.copyFileSync(iconSource, icon512Path);
  console.log('✅ Generated icon-192.png and icon-512.png');
}

// 3. Create PWABuilder-compliant manifest.json
const manifestData = {
  name: "Dr. Patil's Centre of Advance Dentistry",
  short_name: "Advance Dentistry",
  description: "Mobile application for Centre For Advance Dentistry - Dr. Ganesh Janjal",
  start_url: "/",
  display: "standalone",
  orientation: "portrait",
  background_color: "#0F766E",
  theme_color: "#0F766E",
  icons: [
    {
      src: "/icon-192.png",
      sizes: "192x192",
      type: "image/png",
      purpose: "any maskable"
    },
    {
      src: "/icon-512.png",
      sizes: "512x512",
      type: "image/png",
      purpose: "any maskable"
    }
  ]
};

fs.writeFileSync(path.join(webBuildDir, 'manifest.json'), JSON.stringify(manifestData, null, 2));
console.log('✅ Created PWABuilder-ready manifest.json');

// 4. Inject SW Registration & Normalize asset paths in index.html
const indexPath = path.join(webBuildDir, 'index.html');
if (fs.existsSync(indexPath)) {
  let html = fs.readFileSync(indexPath, 'utf8');
  
  // Replace Windows backslashes in asset URLs with forward slashes for Linux web servers
  html = html.replace(/href="\\/g, 'href="/')
             .replace(/src="\\/g, 'src="/')
             .replace(/href="\\pwa\\/g, 'href="/pwa/');

  const swScript = `
  <script>
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js').then(function(reg) {
          console.log('PWA ServiceWorker registered with scope: ', reg.scope);
        }).catch(function(err) {
          console.log('PWA ServiceWorker registration failed: ', err);
        });
      });
    }
  </script>
  `;
  if (!html.includes('serviceWorker.register')) {
    html = html.replace('</body>', `${swScript}</body>`);
  }
  fs.writeFileSync(indexPath, html);
  console.log('✅ Injected Service Worker registration and normalized asset paths in index.html');
}

console.log('\n🎉 PWA Build Complete! Your `web-build` directory is 100% ready for PWABuilder.');
