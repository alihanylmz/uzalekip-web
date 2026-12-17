// UZAL servis çalışanı (vite.web.config.ts üretir). Uygulama dosyalarını saklar: sinyal yokken de sayfa açılır.
// Supabase istekleri buradan geçmez; veriler uygulamanın kendi telefon deposunda tutulur.
const SURUM = "0.19.0-1797531245633";
const DOSYALAR = ["./","./assets/index-RxEF3293.js","./assets/ArrowCounterClockwise.es-Dsewz5L1.js","./assets/ArrowLeft.es-B3bcXUFi.js","./assets/ArrowSquareOut.es-Cq9WNAGI.js","./assets/AyarlarEkrani-51GG2jZC.js","./assets/BellRinging.es-C1PKhqU-.js","./assets/CaretDown.es-LvmsimuL.js","./assets/CaretLeft.es-BojRodLe.js","./assets/ChatText.es-Q8__rxnZ.js","./assets/Check.es-B97ThhdZ.js","./assets/CheckCircle.es-OCAQthi2.js","./assets/Circle.es-Cqs9TGLY.js","./assets/ClipboardText.es-DFv6adRY.js","./assets/ClockCounterClockwise.es-BURc2O7n.js","./assets/Copy.es-D_KBkTnb.js","./assets/DosyaEki-B9DauOSj.js","./assets/FilePdf.es-D-rETE96.js","./assets/FolderSimple.es-I4HEs3VK.js","./assets/Globe.es-lix2w6Ea.js","./assets/GoogleDriveLogo.es-BNH27CEC.js","./assets/GorevSatiri-EvM7Qu1R.js","./assets/GorevlerEkrani-SX91GotF.js","./assets/IslerEkrani-DhUNDfgV.js","./assets/KisiSecici-B8Og3YW8.js","./assets/ListBullets.es-BqVKKTVK.js","./assets/MapPin.es-D4v2TLjS.js","./assets/NotlarEkrani-NoQEjeAd.js","./assets/PaperPlaneRight.es-DW-rwrN1.js","./assets/Paperclip.es-BxXIm0i4.js","./assets/PaylasimEkrani-jCDoLDYd.js","./assets/Plus.es-BX5rvrm_.js","./assets/PortfoyEkrani-Dm7fv8U0.js","./assets/Power.es-4KMj_qd2.js","./assets/ProjeDosyalariEkrani-IiRlXU0v.js","./assets/PushPin.es-rggsLjrj.js","./assets/RehberEkrani-uBub2bb0.js","./assets/Square.es-DfX3d8qT.js","./assets/SquaresFour.es-BTg3JhL7.js","./assets/StokEkrani-grrAhgU0.js","./assets/TakvimEkrani-DbkvjfI8.js","./assets/TarihsizSerit-BHx1Lv5j.js","./assets/UploadSimple.es-4l234CqF.js","./assets/Users.es-B7WYhqpp.js","./assets/Warning.es-BJGnPScH.js","./assets/Wrench.es-0dXrvPE4.js","./assets/YedekEkrani-CwR0-BU6.js","./assets/dist-js-BXn3LQZQ.js","./assets/dist-js-DRW14quO.js","./assets/dist-js-DqkPsWrG.js","./assets/dist-js-DvyCMfKi.js","./assets/dist-js-DyNyWPtg.js","./assets/dist-js-ps1XzmLH.js","./assets/esm-C3OhAclA.js","./assets/esm-DAg8Zty3.js","./assets/event-c5H9x2nv.js","./assets/formPdf-BDbTe_G6.js","./assets/isListesiPdf-C4yen6pl.js","./assets/isRaporuPdf-CHF1akeT.js","./assets/markdown-DUEm62NT.js","./assets/path-DkLs2vLD.js","./assets/pdfAntet-DMPEGCQ9.js","./assets/pdfmake-Cm-AxT4k.js","./assets/rehber-DWGfJQRb.js","./assets/stok-DQJqFXUL.js","./assets/uzal-logo-CTdg1uNc.js","./assets/vfs_fonts-LN6njtAW.js","./assets/webview-DzB6cUbG.js","./assets/window--e3Bri2_.js","./assets/index-DiPHEgVo.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/uzal-simge-DCaHHw4y.svg","./manifest.webmanifest","./ikon-192.png","./ikon-256.png","./ikon-512.png"];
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
