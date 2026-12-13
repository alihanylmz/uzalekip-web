// UZAL Ekip servis çalışanı (vite.web.config.ts üretir). Uygulama dosyalarını saklar: sinyal yokken de sayfa açılır.
// Supabase istekleri buradan geçmez; veriler uygulamanın kendi telefon deposunda tutulur.
const SURUM = "0.15.0-1797204598632";
const DOSYALAR = ["./","./assets/index-Dk7ajNaj.js","./assets/ArrowCounterClockwise.es-3U-a9TvT.js","./assets/ArrowLeft.es-DzaFz_nv.js","./assets/ArrowSquareOut.es-CJYTbcmR.js","./assets/AyarlarEkrani-CJ6DC9If.js","./assets/BellRinging.es-BURKRv-E.js","./assets/CaretLeft.es-BjuG9-zK.js","./assets/ChatText.es-C_q3Bh5u.js","./assets/Check.es-iX6ZtT7-.js","./assets/CheckCircle.es-DPKPIMfp.js","./assets/Copy.es-BJID1KDy.js","./assets/DosyaEki-Dn19UnuR.js","./assets/FilePdf.es-DqnoDjT9.js","./assets/FolderSimple.es-sPZw0Ez9.js","./assets/Globe.es-DWRwtj5b.js","./assets/GoogleDriveLogo.es-tgZrDAgY.js","./assets/GorevSatiri-B4y1RDpl.js","./assets/GorevlerEkrani-BXw3MsWp.js","./assets/IslerEkrani-DUWJDFFe.js","./assets/KisiSecici-DfBxvWh5.js","./assets/ListBullets.es-DbQ3ikWp.js","./assets/MapPin.es-C0heoB1_.js","./assets/NotlarEkrani-DngivBTO.js","./assets/PaperPlaneRight.es-BZ3JRuik.js","./assets/Paperclip.es-DF_Dvq63.js","./assets/PaylasimEkrani-wksav7iL.js","./assets/Plus.es-r95Ufow7.js","./assets/PortfoyEkrani-Cdewje9j.js","./assets/Power.es-D7_ztVwO.js","./assets/ProjeDosyalariEkrani-CW034wGM.js","./assets/PushPin.es-BsUwk6KQ.js","./assets/Square.es-lk9oAwhZ.js","./assets/TakvimEkrani-Dw3ai-wH.js","./assets/TarihsizSerit-Ce_LedAK.js","./assets/UploadSimple.es-BxMwkd-K.js","./assets/Users.es-D3ueMMV7.js","./assets/Warning.es-Zf3xiZvQ.js","./assets/YedekEkrani-hLQYE4x1.js","./assets/dist-js-1mdZtGGX.js","./assets/dist-js-CTCy0-FR.js","./assets/dist-js-Ci7y7G2j.js","./assets/dist-js-CpTf0NoM.js","./assets/dist-js-Dno6F_bY.js","./assets/dist-js-qM4sxxiF.js","./assets/event-B8i1mMkS.js","./assets/formPdf-BCgUuL75.js","./assets/markdown-DUEm62NT.js","./assets/path-Dx8zs6E-.js","./assets/pdfmake-DGFV_gkU.js","./assets/vfs_fonts-D22VbwQw.js","./assets/webview-DxYlj5q3.js","./assets/window-DAikxShh.js","./assets/index-DdTAgI6E.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./manifest.webmanifest","./ikon-192.png","./ikon-256.png","./ikon-512.png"];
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
