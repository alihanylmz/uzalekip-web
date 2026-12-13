// UZAL Ekip servis çalışanı (vite.web.config.ts üretir). Uygulama dosyalarını saklar: sinyal yokken de sayfa açılır.
// Supabase istekleri buradan geçmez; veriler uygulamanın kendi telefon deposunda tutulur.
const SURUM = "0.15.0-1797201765561";
const DOSYALAR = ["./","./assets/index-BM9OicU8.js","./assets/ArrowCounterClockwise.es-CNZ-GUbN.js","./assets/ArrowLeft.es-BadQZpg7.js","./assets/ArrowSquareOut.es-Cr3n4Wwd.js","./assets/AyarlarEkrani-BVJ2cQzz.js","./assets/BellRinging.es-BYTrMfZZ.js","./assets/CaretLeft.es-BgrZh5fl.js","./assets/ChatText.es-Dfhje7hr.js","./assets/Check.es-Bnq96ABz.js","./assets/CheckCircle.es-Dc6jPhd4.js","./assets/Copy.es-d7EvjJ30.js","./assets/DosyaEki-CbCy7PRh.js","./assets/FilePdf.es-BLexuuNa.js","./assets/FolderSimple.es-SxotNO4Z.js","./assets/Globe.es-D4eS5mTx.js","./assets/GoogleDriveLogo.es-C-krG2jZ.js","./assets/GorevSatiri-HyJuqbKv.js","./assets/GorevlerEkrani-B0jUNLPL.js","./assets/IslerEkrani-02wH5aB3.js","./assets/KisiSecici-Bb3hUl5E.js","./assets/ListBullets.es-DNInwLR4.js","./assets/MapPin.es-D_KM8ihs.js","./assets/NotlarEkrani-BtOaqFw4.js","./assets/PaperPlaneRight.es-Cl1eSQYO.js","./assets/Paperclip.es-DXNFRUay.js","./assets/PaylasimEkrani-Dxdz3nUl.js","./assets/Plus.es-xL4Tdm-B.js","./assets/PortfoyEkrani-DNOlBMlt.js","./assets/Power.es-l-w-JWl6.js","./assets/ProjeDosyalariEkrani-BmmzVHHf.js","./assets/PushPin.es-Dk7VmGQ1.js","./assets/Square.es-C7QBgfis.js","./assets/TakvimEkrani-Dfhq4Ite.js","./assets/TarihsizSerit-CFf-_CgD.js","./assets/UploadSimple.es-1XzrTWs-.js","./assets/Users.es-PKcPcwYZ.js","./assets/Warning.es-CIXjjguR.js","./assets/YedekEkrani-C8kxZUvR.js","./assets/cevrimdisiIslem-D0wa3T4X.js","./assets/dist-js-CrczHJaH.js","./assets/dist-js-DdaoF6Ev.js","./assets/dist-js-Dpx_WUbM.js","./assets/dist-js-T8YrsIji.js","./assets/dist-js-gyXmUOZn.js","./assets/dist-js-jZe1FTp8.js","./assets/event-BMJHAIde.js","./assets/formPdf-BG3IPplR.js","./assets/markdown-DUEm62NT.js","./assets/path-C2gQQrs1.js","./assets/pdfmake-LWz9HYQm.js","./assets/vfs_fonts-GeaFuDJX.js","./assets/webview-ysMi9znU.js","./assets/window-rXKOeLSE.js","./assets/index-BkoxXF0w.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./manifest.webmanifest","./ikon-192.png","./ikon-256.png","./ikon-512.png"];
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
