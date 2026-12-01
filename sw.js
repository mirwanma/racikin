// Service worker: app shell offline-first. Naikkan VERSION tiap rilis.
const VERSION = "racikin-v57";
const SHELL = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "css/app.css",
  "icons/icon.svg",
  "icons/icon-192.png",
  "js/app.js",
  "js/cloud.js",
  "js/icons.js",
  "js/loyalty.js",
  "js/pos.js",
  "js/online.js",
  "js/merge.js",
  "js/push.js",
  "js/shift.js",
  "js/laporan.js",
  "js/belanja.js",
  "js/kas-filter.js",
  "js/dapur.js",
  "js/meja.js",
  "js/varian.js",
  "js/tahap.js",
  "js/impor.js",
  "js/sehat.js",
  "js/imporjual.js",
  "js/promo.js",
  "js/wa.js",
  "js/izin.js",
  "js/pajak.js",
  "js/kasbon.js",
  "js/saldo.js",
  "js/cabang.js",
  "js/transfer.js",
  "js/susut.js",
  "js/satuan.js",
  "js/utang.js",
  "js/absen.js",
  "js/gaji.js",
  "js/jadwal.js",
  "js/xlsx.js",
  "js/ordersync.js",
  "js/bill.js",
  "js/paket.js",
  "js/admin.js",
  "js/foto.js",
  "js/vendor/qrcode-1.4.4.js",
  "js/dummy.js",
  "js/studio/theme.js",
  "js/studio/art.js",
  "js/stok-utils.js",
  "js/vendor/supabase-2.118.0.js",
  "js/store.js",
  "js/ui.js",
  "js/ai.js",
  "js/demo.js",
  "js/views/_shared.js",
  "js/views/home.js",
  "js/views/profil.js",
  "js/views/bisnis.js",
  "js/views/ide.js",
  "js/views/rab.js",
  "js/views/brand.js",
  "js/views/aktivasi.js",
  "js/views/kas.js",
  "js/views/konten.js",
  "js/views/mentor.js",
  "js/views/setelan.js",
  "js/views/akun.js",
  "js/views/stok.js",
  "js/views/resep.js",
  "js/views/pelanggan.js",
  "js/views/kartu.js",
  "js/views/studio.js",
  "js/views/kasir.js",
  "js/views/online.js",
  "js/views/tim.js",
  "js/views/notif.js",
  "js/views/shift.js",
  "js/views/laporan.js",
  "js/views/belanja.js",
  "js/views/dapur.js",
  "js/views/meja.js",
  "js/views/pesan.js",
  "js/views/varian.js",
  "js/views/impor.js",
  "js/views/sehat.js",
  "js/views/imporjual.js",
  "js/views/promo.js",
  "js/views/wa.js",
  "js/views/izin.js",
  "js/views/pajak.js",
  "js/views/kasbon.js",
  "js/views/saldo.js",
  "js/views/cabang.js",
  "js/views/karyawan.js",
  "js/views/jadwal.js",
  "js/views/paket.js",
  "js/views/admin.js",
  "js/views/_dummy.js",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return; // panggilan AI (POST) selalu ke network
  const url = new URL(req.url);
  const isFont = url.hostname.includes("fonts.googleapis.com") || url.hostname.includes("fonts.gstatic.com");
  if (url.origin !== location.origin && !isFont) return;

  // Network-first untuk file app (biar update cepat), fallback ke cache saat offline.
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok || res.type === "opaque") {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || caches.match("index.html"))),
  );
});

// ---------- Pengingat (Web Push) ----------
self.addEventListener("push", (e) => {
  let d = {};
  try {
    d = e.data ? e.data.json() : {};
  } catch {
    d = { body: e.data ? e.data.text() : "" };
  }
  e.waitUntil(
    self.registration.showNotification(d.title || "Racikin", {
      body: d.body || "",
      icon: "icons/icon-192.png",
      badge: "icons/icon-192.png",
      tag: d.tag || "racikin",
      renotify: true,
      data: { url: d.url || "#/" },
    }),
  );
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const target = new URL("./" + (e.notification.data?.url || "#/"), self.registration.scope).href;
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      const win = list.find((c) => c.url.startsWith(self.registration.scope));
      if (win) return win.focus().then((w) => w.navigate ? w.navigate(target) : w);
      return self.clients.openWindow(target);
    }),
  );
});
