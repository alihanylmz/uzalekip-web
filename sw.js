// UZAL Ekip servis çalışanı (vite.web.config.ts üretir). Uygulama dosyalarını saklar: sinyal yokken de sayfa açılır.
// Supabase istekleri buradan geçmez; veriler uygulamanın kendi telefon deposunda tutulur.
const SURUM = "0.15.0-1797237500810";
const DOSYALAR = ["./","./assets/index-CBnf3Ios.js","./assets/ArrowCounterClockwise.es-B5wQHkaI.js","./assets/ArrowLeft.es-DQYxN10O.js","./assets/ArrowSquareOut.es-CSzbI3Vb.js","./assets/AyarlarEkrani-Bj6dgkto.js","./assets/BellRinging.es-K07EvD51.js","./assets/CaretLeft.es-CJMlCe1-.js","./assets/ChatText.es-BWdyZUcA.js","./assets/Check.es-BBitScRG.js","./assets/CheckCircle.es-BVxSVyki.js","./assets/Copy.es-C5LgivoA.js","./assets/DosyaEki-CYskdxXD.js","./assets/FilePdf.es-NUXEA1z4.js","./assets/FolderSimple.es-CZp5IlW5.js","./assets/Globe.es-BOnKtHzd.js","./assets/GoogleDriveLogo.es-2I96L2wG.js","./assets/GorevSatiri-DqEI7zX4.js","./assets/GorevlerEkrani-CfUT8dUp.js","./assets/IslerEkrani-C4pLZ_Fd.js","./assets/KisiSecici-Bj7Wk0CX.js","./assets/ListBullets.es-Cj_gjPPI.js","./assets/MapPin.es-BRI64wHf.js","./assets/NotlarEkrani-Bu1Te3Rq.js","./assets/PaperPlaneRight.es-DU1wSmIe.js","./assets/Paperclip.es-CVFoVq1E.js","./assets/PaylasimEkrani-BqCVSIVL.js","./assets/Plus.es-D3RbZnVC.js","./assets/PortfoyEkrani-72bJtyxl.js","./assets/Power.es-Bprd9eFY.js","./assets/ProjeDosyalariEkrani-BhBwSs9O.js","./assets/PushPin.es-DyMsunO3.js","./assets/Square.es-BMh9Zgtg.js","./assets/SquaresFour.es-DqanR2_c.js","./assets/TakvimEkrani-BjPul4s1.js","./assets/TarihsizSerit-Dvx5BFFP.js","./assets/UploadSimple.es-DFXxPDsu.js","./assets/Users.es-C84CIUDZ.js","./assets/Warning.es-BvjU_1ib.js","./assets/YedekEkrani-cw-EhN7T.js","./assets/dist-js-B3NZHCiI.js","./assets/dist-js-BCtufDLe.js","./assets/dist-js-BUPPxNXL.js","./assets/dist-js-C6rl8mPp.js","./assets/dist-js-DKrbhUfC.js","./assets/dist-js-D_szhBmQ.js","./assets/event-w06IMOMi.js","./assets/formPdf-CjpripcD.js","./assets/markdown-DUEm62NT.js","./assets/path-DNNg2ycC.js","./assets/pdfmake-BRfClr_s.js","./assets/vfs_fonts-qAsyUzXp.js","./assets/webview-D2PRG38B.js","./assets/window-DPyZBq8f.js","./assets/index-BX_QkXA_.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./manifest.webmanifest","./ikon-192.png","./ikon-256.png","./ikon-512.png"];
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
    self.registration.showNotification(v.baslik || "UZAL Ekip", {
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
