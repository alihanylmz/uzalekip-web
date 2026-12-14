// UZAL servis çalışanı (vite.web.config.ts üretir). Uygulama dosyalarını saklar: sinyal yokken de sayfa açılır.
// Supabase istekleri buradan geçmez; veriler uygulamanın kendi telefon deposunda tutulur.
const SURUM = "0.16.0-1797246039830";
const DOSYALAR = ["./","./assets/index-CBoKYz-N.js","./assets/ArrowCounterClockwise.es-Cn6j9_ak.js","./assets/ArrowLeft.es-CDV06MI5.js","./assets/ArrowSquareOut.es-BFWlkJc8.js","./assets/AyarlarEkrani-DT12inch.js","./assets/BellRinging.es-r6RgyzsL.js","./assets/CaretLeft.es-DnXwhmpq.js","./assets/ChatText.es-CAlBu7ZH.js","./assets/Check.es-Ba2vRSXa.js","./assets/CheckCircle.es-CpOQvsag.js","./assets/Copy.es-DoJRILJu.js","./assets/DosyaEki-C4ugostx.js","./assets/FilePdf.es-BwWpNtgL.js","./assets/FolderSimple.es-fS8dzLE3.js","./assets/Globe.es-OHuSOT8f.js","./assets/GoogleDriveLogo.es-CCklE6QY.js","./assets/GorevSatiri-DAtEC4n3.js","./assets/GorevlerEkrani-C1yBKE3J.js","./assets/IslerEkrani-B0PqNedX.js","./assets/KisiSecici-D9kz3eCi.js","./assets/ListBullets.es-D4upv6co.js","./assets/MapPin.es-yoSQQfqt.js","./assets/NotlarEkrani-DyhbyGet.js","./assets/PaperPlaneRight.es-8UTN50Uh.js","./assets/Paperclip.es-DSU2Zx5H.js","./assets/PaylasimEkrani-Bmrut0JV.js","./assets/Plus.es-lt8wGGdP.js","./assets/PortfoyEkrani-CQfeSGVA.js","./assets/Power.es-DWEhy5TX.js","./assets/ProjeDosyalariEkrani-Dp5ysXbc.js","./assets/PushPin.es-BAv8g44f.js","./assets/Square.es-D-SFR8OJ.js","./assets/SquaresFour.es-B5bziIxf.js","./assets/TakvimEkrani-Vkt2VO_L.js","./assets/TarihsizSerit-Bt7t3_8Y.js","./assets/UploadSimple.es-DU3y9fAw.js","./assets/Users.es-r-job4nS.js","./assets/Warning.es-BAInrsdF.js","./assets/YedekEkrani-5Z5dcoRQ.js","./assets/dist-js-BEwB8P-E.js","./assets/dist-js-BqK4SVX5.js","./assets/dist-js-CdeRN-T4.js","./assets/dist-js-DNkBO0Nb.js","./assets/dist-js-Danri_Na.js","./assets/dist-js-Dj9FjhNV.js","./assets/event-BlsrsJIq.js","./assets/formPdf-Dh-s95p4.js","./assets/markdown-DUEm62NT.js","./assets/path-CYaQUc4G.js","./assets/pdfmake-M93nmGhs.js","./assets/vfs_fonts-ckPGkCVe.js","./assets/webview-DfxNrWgT.js","./assets/window-CABv14J0.js","./assets/index-BX_QkXA_.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/uzal-simge-DCaHHw4y.svg","./manifest.webmanifest","./ikon-192.png","./ikon-256.png","./ikon-512.png"];
const KASA = "uzalekip-" + SURUM;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(KASA).then((k) => k.addAll(DOSYALAR)));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((adlar) => Promise.all(adlar.filter((a) => a.startsWith("uzalekip-") && a !== KASA).map((a) => caches.delete(a))))
      .then(() => self.clients.claim()),
  );
});

// Sayfa yeni sürümü hazır görünce "Güncelle" der; onaylanınca bekleyen çalışan devreye girer
self.addEventListener("message", (e) => {
  if (e.data === "devral") self.skipWaiting();
});

// Telefon bildirimi (Web Push): uygulama kapalıyken de gösterilir. Aynı etiketli bildirim öncekinin yerine geçer.
self.addEventListener("push", (e) => {
  let v = {};
  try {
    v = e.data ? e.data.json() : {};
  } catch {
    v = { govde: e.data ? e.data.text() : "" };
  }
  e.waitUntil(
    self.registration.showNotification(v.baslik || "UZAL", {
      body: v.govde || "",
      tag: v.etiket || undefined,
      icon: "ikon-192.png",
      badge: "ikon-192.png",
      data: { etiket: v.etiket || null },
    }),
  );
});

// Bildirime dokununca: açık uygulama öne gelir, yoksa açılır
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((l) => (l.length ? l[0].focus() : self.clients.openWindow("./"))));
});

self.addEventListener("fetch", (e) => {
  const istek = e.request;
  if (istek.method !== "GET" || new URL(istek.url).origin !== self.location.origin) return;
  // Sayfa: önce ağ (yeni sürüm gelsin), sinyal yoksa saklanan
  if (istek.mode === "navigate") {
    e.respondWith(fetch(istek).catch(() => caches.match("./", { ignoreSearch: true, ignoreVary: true })));
    return;
  }
  // Dosyalar adında özet taşır: önce saklanan. Modül betikleri Origin başlığıyla istenir; sunucunun "Vary: Origin" demesi eşleşmeyi bozmasın
  e.respondWith(caches.match(istek, { ignoreVary: true }).then((k) => k || fetch(istek)));
});
