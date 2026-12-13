// UZAL Ekip servis çalışanı (vite.web.config.ts üretir). Uygulama dosyalarını saklar: sinyal yokken de sayfa açılır.
// Supabase istekleri buradan geçmez; veriler uygulamanın kendi telefon deposunda tutulur.
const SURUM = "0.15.0-1797196131560";
const DOSYALAR = ["./","./assets/index-BuiQx6_K.js","./assets/ArrowLeft.es-CaXs7cXq.js","./assets/ArrowSquareOut.es-jEeuIT-1.js","./assets/AyarlarEkrani-BinyRlcm.js","./assets/BellRinging.es-BbA0v9eR.js","./assets/CaretLeft.es-BbmJeOVZ.js","./assets/ChatText.es-BQF9jXqA.js","./assets/Check.es-BZ4_cJme.js","./assets/CheckCircle.es-D4qNgpbr.js","./assets/Copy.es-CtWOdkeg.js","./assets/DosyaEki-Dp0zM23X.js","./assets/FilePdf.es-xp5x4JoY.js","./assets/FolderSimple.es-C0V8D5Gd.js","./assets/Globe.es-CP29k1xu.js","./assets/GoogleDriveLogo.es-BcXFx7R_.js","./assets/GorevSatiri-1OBlqzfc.js","./assets/GorevlerEkrani-D4JJaFiH.js","./assets/IslerEkrani-y95nYHQT.js","./assets/KisiSecici-CnMagavH.js","./assets/ListBullets.es-BmEsROiW.js","./assets/MapPin.es-pryx9g6m.js","./assets/NotlarEkrani-Bidb-Wu5.js","./assets/PaperPlaneRight.es-BNIBODqS.js","./assets/Paperclip.es-DVHyMxcX.js","./assets/PaylasimEkrani-Czk8F8sZ.js","./assets/Plus.es-DabwBgre.js","./assets/PortfoyEkrani-BAYwdGd0.js","./assets/Power.es-52XOjO6F.js","./assets/ProjeDosyalariEkrani-BMmh7EdB.js","./assets/PushPin.es-yIjXf0G2.js","./assets/Square.es-1HvqujQ4.js","./assets/TakvimEkrani-CiI6eXvA.js","./assets/TarihsizSerit-ssZnT1su.js","./assets/UploadSimple.es-BiqyLo9f.js","./assets/Users.es-B1GbAWNJ.js","./assets/Warning.es-DhZ5EO0z.js","./assets/YedekEkrani-D5m9A_jW.js","./assets/cevrimdisiIslem-w12QvAXB.js","./assets/dist-js-C3zlhW0F.js","./assets/dist-js-CrZAW3U1.js","./assets/dist-js-D7gwG_-4.js","./assets/dist-js-DUNca_c_.js","./assets/dist-js-GtrAD2zJ.js","./assets/dist-js-pZEOBZIc.js","./assets/event-BM9W1zXq.js","./assets/formPdf-MXLcgy3Y.js","./assets/markdown-DUEm62NT.js","./assets/path-BdqPsqJx.js","./assets/pdfmake-7gJ1Wh09.js","./assets/vfs_fonts-Hue2BL-w.js","./assets/webview-BSV0OaG9.js","./assets/window-BhagGJTi.js","./assets/index-gK2AVJVc.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./manifest.webmanifest","./ikon-192.png","./ikon-256.png","./ikon-512.png"];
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
