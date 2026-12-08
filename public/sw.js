// Small service worker so the site can be installed as an app. It caches nothing, so visitors always get the
// latest version; it only shows a friendly page when there is no connection.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

const OFFLINE = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Offline</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#030504;color:#ecfff2;font-family:system-ui,sans-serif;text-align:center;padding:24px">
<div><h1 style="color:#ffd24a;margin:0 0 8px">777</h1><p>You are offline. Check your connection and try again.</p>
<button onclick="location.reload()" style="padding:12px 22px;border:0;border-radius:12px;background:#39ff88;font-weight:700">Try again</button></div>`;

self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate") return;
  event.respondWith(fetch(event.request).catch(() => new Response(OFFLINE, { headers: { "Content-Type": "text/html; charset=utf-8" } })));
});
