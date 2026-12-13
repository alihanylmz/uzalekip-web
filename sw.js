// UZAL Ekip servis çalışanı (vite.web.config.ts üretir). Uygulama dosyalarını saklar: sinyal yokken de sayfa açılır.
// Supabase istekleri buradan geçmez; veriler uygulamanın kendi telefon deposunda tutulur.
const SURUM = "0.15.0-1797197106992";
const DOSYALAR = ["./","./assets/index-Bu3Uqtup.js","./assets/ArrowLeft.es-wrAO6kEt.js","./assets/ArrowSquareOut.es-BTLa6ZZC.js","./assets/AyarlarEkrani-C1JxTqUB.js","./assets/BellRinging.es-P-aBe3x5.js","./assets/CaretLeft.es-Cx-is7ah.js","./assets/ChatText.es-C3TYWAao.js","./assets/Check.es-cwAUUcdB.js","./assets/CheckCircle.es--eKev8DU.js","./assets/Copy.es-lyFcVCK_.js","./assets/DosyaEki-Axxxwy7D.js","./assets/FilePdf.es-CWWN4fvs.js","./assets/FolderSimple.es-Ca-sZCZT.js","./assets/Globe.es-DYQIScYl.js","./assets/GoogleDriveLogo.es-CPu92SY6.js","./assets/GorevSatiri-DNVg6FLU.js","./assets/GorevlerEkrani-BqPO4Gnb.js","./assets/IslerEkrani-iMvvGVvx.js","./assets/KisiSecici-yXPGb1Du.js","./assets/ListBullets.es-DId98XRZ.js","./assets/MapPin.es-COXrgs7j.js","./assets/NotlarEkrani-CihEYM7h.js","./assets/PaperPlaneRight.es-jJ0jVUKw.js","./assets/Paperclip.es-C1ncOkTt.js","./assets/PaylasimEkrani-DtU2rXYS.js","./assets/Plus.es-F0ZdqiUk.js","./assets/PortfoyEkrani-DxzZwd1o.js","./assets/Power.es-Cd6WlUX4.js","./assets/ProjeDosyalariEkrani-odsW3GRq.js","./assets/PushPin.es--gH1Oz6U.js","./assets/Square.es-D2s9IH9O.js","./assets/TakvimEkrani-LoyXOFhy.js","./assets/TarihsizSerit-DF6dKuP8.js","./assets/UploadSimple.es-CceOZUai.js","./assets/Users.es-DfLxYXgU.js","./assets/Warning.es-CmY9IpeD.js","./assets/YedekEkrani-cx2kKIwo.js","./assets/cevrimdisiIslem-CUZ1623G.js","./assets/dist-js-BfxSqW5F.js","./assets/dist-js-C_CQN61R.js","./assets/dist-js-CfB2D0xF.js","./assets/dist-js-D_hNUkGp.js","./assets/dist-js-GXH1ipNt.js","./assets/dist-js-UZBS3LZM.js","./assets/event-C67WZiVs.js","./assets/formPdf-DbJabY6Y.js","./assets/markdown-DUEm62NT.js","./assets/path-Cn3yv45k.js","./assets/pdfmake-B0hBndT_.js","./assets/vfs_fonts-DgaXHUDd.js","./assets/webview-D_Bx8icT.js","./assets/window-DcsJmRFY.js","./assets/index-gK2AVJVc.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./manifest.webmanifest","./ikon-192.png","./ikon-256.png","./ikon-512.png"];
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
