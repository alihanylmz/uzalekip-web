// UZAL servis çalışanı (vite.web.config.ts üretir). Uygulama dosyalarını saklar: sinyal yokken de sayfa açılır.
// Supabase istekleri buradan geçmez; veriler uygulamanın kendi telefon deposunda tutulur.
const SURUM = "0.19.0-1797541499255";
const DOSYALAR = ["./","./assets/index-DwpBbRSg.js","./assets/ArrowCounterClockwise.es-Cv4-tbIC.js","./assets/ArrowLeft.es-Deafv5a0.js","./assets/ArrowSquareOut.es-Dm9xhi61.js","./assets/AyarlarEkrani-DX3OdCVG.js","./assets/BellRinging.es-BgBpYXle.js","./assets/CaretDown.es-Bs3Smixs.js","./assets/CaretLeft.es-Bl6QJToY.js","./assets/ChatText.es-CbDPC1zb.js","./assets/Check.es-UP6WcWPW.js","./assets/CheckCircle.es-6aoE5Vdx.js","./assets/Circle.es-BDzK7wmz.js","./assets/ClipboardText.es-BYl42XJP.js","./assets/ClockCounterClockwise.es-CyURNJIm.js","./assets/Copy.es-27aHeE6j.js","./assets/DosyaEki-kQXcnoQF.js","./assets/FilePdf.es-BzOkHDKq.js","./assets/FolderSimple.es-C0_k04sE.js","./assets/Globe.es-CXjeVr96.js","./assets/GoogleDriveLogo.es-Cz4E_RlT.js","./assets/GorevSatiri-CwsP2Sdy.js","./assets/GorevlerEkrani-Bkn-wD9x.js","./assets/IslerEkrani-KcEv6RNF.js","./assets/KisiSecici-BP3g08tn.js","./assets/ListBullets.es-BCpEptTp.js","./assets/MapPin.es-DD4VTrwb.js","./assets/NotlarEkrani-Da1XVRB0.js","./assets/PaperPlaneRight.es-DYI_T3FN.js","./assets/Paperclip.es-DXHfs9uR.js","./assets/PaylasimEkrani-C6yp3djp.js","./assets/Plus.es-BgllJ8Y2.js","./assets/PortfoyEkrani-C4R5fBu4.js","./assets/Power.es-CjVmP2WZ.js","./assets/ProjeDosyalariEkrani-D9L9vyg9.js","./assets/PushPin.es-CJwXL70A.js","./assets/RehberEkrani-4zK7VCuA.js","./assets/Square.es-B-o0qdz7.js","./assets/SquaresFour.es-PlQg5hqk.js","./assets/StokEkrani-sgmmpyVE.js","./assets/TakvimEkrani-Dvz_5_nl.js","./assets/TarihsizSerit-CEoRWT5f.js","./assets/UploadSimple.es-CBZcGMsB.js","./assets/Users.es-BWmOD24h.js","./assets/Warning.es-CacNSXZd.js","./assets/Wrench.es-7sLnTnaC.js","./assets/YedekEkrani-D6iRPjU9.js","./assets/dist-js-BEBRqVnX.js","./assets/dist-js-CBEqHBz6.js","./assets/dist-js-CNhKVi45.js","./assets/dist-js-CkI_0o2g.js","./assets/dist-js-DzOIfSWp.js","./assets/dist-js-s72fg-LY.js","./assets/esm-C3OhAclA.js","./assets/esm-DAg8Zty3.js","./assets/event-YC62u2an.js","./assets/formPdf-DrmbxdIN.js","./assets/isListesiPdf-Bb6NC4n6.js","./assets/isRaporuPdf-CVKPf6ce.js","./assets/markdown-DUEm62NT.js","./assets/path-41AA6x7T.js","./assets/pdfAntet-DMPEGCQ9.js","./assets/pdfmake-Bu4bE95w.js","./assets/rehber-Dm2PTQqj.js","./assets/stok-DjW5H5H8.js","./assets/uzal-logo-CTdg1uNc.js","./assets/vfs_fonts-CjS3xvbH.js","./assets/webview-IlQVH75S.js","./assets/window-BZtDL4Px.js","./assets/index-DJhSXlUO.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/uzal-simge-DCaHHw4y.svg","./manifest.webmanifest","./ikon-192.png","./ikon-256.png","./ikon-512.png"];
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
