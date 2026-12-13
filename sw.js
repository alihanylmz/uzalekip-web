// UZAL Ekip servis çalışanı (vite.web.config.ts üretir). Uygulama dosyalarını saklar: sinyal yokken de sayfa açılır.
// Supabase istekleri buradan geçmez; veriler uygulamanın kendi telefon deposunda tutulur.
const SURUM = "0.15.0-1797180492468";
const DOSYALAR = ["./","./assets/index-BA47uek8.js","./assets/ArrowLeft.es-CdesTDrk.js","./assets/ArrowSquareOut.es-X1Ij6E5b.js","./assets/AyarlarEkrani-ING6FKbZ.js","./assets/BellRinging.es-B6ZLS9c0.js","./assets/CaretLeft.es-C-th0hrb.js","./assets/ChatText.es-C9QYBZQh.js","./assets/Check.es-BJBQrT39.js","./assets/CheckCircle.es-Diq1Tknl.js","./assets/Copy.es-3d3s-395.js","./assets/DosyaEki-CrJdTMGp.js","./assets/FilePdf.es-BM9pggfg.js","./assets/FolderSimple.es-BXiN8HVc.js","./assets/Globe.es-BrvNJL67.js","./assets/GoogleDriveLogo.es-Cgw5G0AW.js","./assets/GorevSatiri-BAzI-Fvz.js","./assets/GorevlerEkrani-DkDCuWwy.js","./assets/IslerEkrani-XtMLR8x9.js","./assets/KisiSecici-qqmcoDdr.js","./assets/ListBullets.es-LqncSHZ9.js","./assets/MapPin.es-C3yQsHfY.js","./assets/NotlarEkrani-RvNtlgkD.js","./assets/PaperPlaneRight.es-88xoOQ25.js","./assets/Paperclip.es-DwT9M1ei.js","./assets/PaylasimEkrani-C0Xc8xeq.js","./assets/Plus.es-C7M4MFUJ.js","./assets/PortfoyEkrani-XYXkdxbi.js","./assets/Power.es-D3m5YDqv.js","./assets/ProjeDosyalariEkrani-B48PqRC_.js","./assets/PushPin.es-D5PmBZC2.js","./assets/Square.es-D2z1n-Iy.js","./assets/TakvimEkrani-CYkgD9wt.js","./assets/TarihsizSerit-DBCYilFT.js","./assets/UploadSimple.es-BvW6olZm.js","./assets/Users.es-Dp1iqmUv.js","./assets/Warning.es-CYvGUTgY.js","./assets/YedekEkrani-1POgKSz7.js","./assets/cevrimdisiIslem-BBWe_4p0.js","./assets/dist-js-B0b-znGI.js","./assets/dist-js-BSc729af.js","./assets/dist-js-BlzU6_TH.js","./assets/dist-js-COMh6kG6.js","./assets/dist-js-D4bZfkLR.js","./assets/dist-js-ngkSp0AP.js","./assets/event-Cz5U6NkV.js","./assets/formPdf-cnKiJDgf.js","./assets/markdown-DUEm62NT.js","./assets/path-ox8ppHhe.js","./assets/pdfmake-BM9TLCmt.js","./assets/vfs_fonts-DvnRqYlt.js","./assets/webview-CmpYFsON.js","./assets/window-2zr_Hv2Y.js","./assets/index-DBdmeDbF.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./manifest.webmanifest","./ikon-256.png","./ikon-512.png"];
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
