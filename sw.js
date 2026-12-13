// UZAL Ekip servis çalışanı (vite.web.config.ts üretir). Uygulama dosyalarını saklar: sinyal yokken de sayfa açılır.
// Supabase istekleri buradan geçmez; veriler uygulamanın kendi telefon deposunda tutulur.
const SURUM = "0.15.0-1797195325165";
const DOSYALAR = ["./","./assets/index-CeLpXkZ6.js","./assets/ArrowLeft.es-57O9izyn.js","./assets/ArrowSquareOut.es-DNNk8bFX.js","./assets/AyarlarEkrani-CD1bigzC.js","./assets/BellRinging.es-g-Vt7v3R.js","./assets/CaretLeft.es-Bqg5P4Y_.js","./assets/ChatText.es-D2as3F6h.js","./assets/Check.es-Ckjlg7Vu.js","./assets/CheckCircle.es-DijBb1BI.js","./assets/Copy.es-D3sLZ3EF.js","./assets/DosyaEki-8pLfqJP6.js","./assets/FilePdf.es-B-ohUFM5.js","./assets/FolderSimple.es-CPnAnrGe.js","./assets/Globe.es-DsvX8SJX.js","./assets/GoogleDriveLogo.es-BIyDgFpE.js","./assets/GorevSatiri-Ba2snHgc.js","./assets/GorevlerEkrani-BTEuYt69.js","./assets/IslerEkrani-DM57k1rf.js","./assets/KisiSecici-0idGCYht.js","./assets/ListBullets.es-CTYS_CDv.js","./assets/MapPin.es-DLDELEOu.js","./assets/NotlarEkrani-kJpoUQYt.js","./assets/PaperPlaneRight.es-CgaDtjyr.js","./assets/Paperclip.es-DZAL6qld.js","./assets/PaylasimEkrani-CU6zMb9_.js","./assets/Plus.es-CAuKDsIr.js","./assets/PortfoyEkrani-txleTgKu.js","./assets/Power.es-C2w7Pzls.js","./assets/ProjeDosyalariEkrani-BoebnOJx.js","./assets/PushPin.es-BW0fPfI4.js","./assets/Square.es-Cvr321kF.js","./assets/TakvimEkrani-Bc6nIxa_.js","./assets/TarihsizSerit-DPpBlfIk.js","./assets/UploadSimple.es-D_-qB0BB.js","./assets/Users.es-DQ0QByXu.js","./assets/Warning.es-DcFepE6y.js","./assets/YedekEkrani-BUTE6A4c.js","./assets/cevrimdisiIslem-FtfsYvGv.js","./assets/dist-js-Bo7oy23v.js","./assets/dist-js-CPCIr2s1.js","./assets/dist-js-Cxy7db_o.js","./assets/dist-js-DLE3Kiqy.js","./assets/dist-js-DyqSfFbj.js","./assets/dist-js-RxKKi2w9.js","./assets/event-vFTWO_dD.js","./assets/formPdf-CBualpLC.js","./assets/markdown-DUEm62NT.js","./assets/path-BbmWPCFi.js","./assets/pdfmake-DdmfYyXh.js","./assets/vfs_fonts-D8Y4mvRv.js","./assets/webview-DsTUHDPs.js","./assets/window-BHUcRlYO.js","./assets/index-DBdmeDbF.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./manifest.webmanifest","./ikon-256.png","./ikon-512.png"];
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
