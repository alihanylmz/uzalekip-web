// UZAL Ekip servis çalışanı (vite.web.config.ts üretir). Uygulama dosyalarını saklar: sinyal yokken de sayfa açılır.
// Supabase istekleri buradan geçmez; veriler uygulamanın kendi telefon deposunda tutulur.
const SURUM = "0.15.0-1797239684592";
const DOSYALAR = ["./","./assets/index-DGDuHm3N.js","./assets/ArrowCounterClockwise.es-CvB4000l.js","./assets/ArrowLeft.es-CbW-qlBn.js","./assets/ArrowSquareOut.es-guf16D_X.js","./assets/AyarlarEkrani-Df7J76re.js","./assets/BellRinging.es-BdNq64CL.js","./assets/CaretLeft.es-B8WeGdYk.js","./assets/ChatText.es-CPYFZXnT.js","./assets/Check.es-DeOAS6q-.js","./assets/CheckCircle.es-fCvel_kQ.js","./assets/Copy.es-LQuVPfcQ.js","./assets/DosyaEki-DI4Z2UoC.js","./assets/FilePdf.es-D-36KCLp.js","./assets/FolderSimple.es-DlUZ9kSp.js","./assets/Globe.es-1yUAiECC.js","./assets/GoogleDriveLogo.es-C3_y9VA2.js","./assets/GorevSatiri-Cedb-Fnk.js","./assets/GorevlerEkrani-D3mTV3Mu.js","./assets/IslerEkrani-Bf0Rg3Kb.js","./assets/KisiSecici-Dwsnax2I.js","./assets/ListBullets.es-D4UQnsDR.js","./assets/MapPin.es-CKtRXIKy.js","./assets/NotlarEkrani-BcB7ojCW.js","./assets/PaperPlaneRight.es-B994t4qd.js","./assets/Paperclip.es-D81dWRlj.js","./assets/PaylasimEkrani-BfOKjkWg.js","./assets/Plus.es-CJQjus3D.js","./assets/PortfoyEkrani-B-c8_QCQ.js","./assets/Power.es-5IJdwMHd.js","./assets/ProjeDosyalariEkrani-D-X9Mxo7.js","./assets/PushPin.es-Cldtii6G.js","./assets/Square.es-Bk4cX6BL.js","./assets/SquaresFour.es-D5ndyMQq.js","./assets/TakvimEkrani-B1AEVsm0.js","./assets/TarihsizSerit-Dr7ClJU6.js","./assets/UploadSimple.es-D_413Gr3.js","./assets/Users.es-BKnrYn5c.js","./assets/Warning.es-BWEfjaYp.js","./assets/YedekEkrani-DX4Vesgp.js","./assets/dist-js-BEDsKXx5.js","./assets/dist-js-BMDnhdLR.js","./assets/dist-js-C0dFXfmO.js","./assets/dist-js-D0f12JUd.js","./assets/dist-js-DGpDaiaz.js","./assets/dist-js-DPMTVtT3.js","./assets/event-BQAOOZEJ.js","./assets/formPdf-D61QzEmn.js","./assets/markdown-DUEm62NT.js","./assets/path-DeHQ40K8.js","./assets/pdfmake-CH3SRMy6.js","./assets/vfs_fonts-D-oRSFb1.js","./assets/webview-8EtXzKQZ.js","./assets/window-CnRauRmu.js","./assets/index-BX_QkXA_.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./manifest.webmanifest","./ikon-192.png","./ikon-256.png","./ikon-512.png"];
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
