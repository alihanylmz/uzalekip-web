// UZAL servis çalışanı (vite.web.config.ts üretir). Uygulama dosyalarını saklar: sinyal yokken de sayfa açılır.
// Supabase istekleri buradan geçmez; veriler uygulamanın kendi telefon deposunda tutulur.
const SURUM = "0.16.0-1797350615306";
const DOSYALAR = ["./","./assets/index-DJxLhRoO.js","./assets/ArrowCounterClockwise.es-B7VvgnbB.js","./assets/ArrowLeft.es-D54_2uSM.js","./assets/ArrowSquareOut.es-x_5oY7NC.js","./assets/AyarlarEkrani-iLAYo3Hg.js","./assets/BellRinging.es-5-PN2j7e.js","./assets/CaretLeft.es-BZ0NNkou.js","./assets/ChatText.es-BE1uSzHY.js","./assets/Check.es-Dee0q1LW.js","./assets/CheckCircle.es-BT54n8tq.js","./assets/Copy.es-DY0T2MVO.js","./assets/DosyaEki-DKLpTeWT.js","./assets/FilePdf.es-pBXmBkTm.js","./assets/FolderSimple.es-WwgwD8Ns.js","./assets/Globe.es-BPlNqM44.js","./assets/GoogleDriveLogo.es-C3LBMG6c.js","./assets/GorevSatiri-BLWdy7-0.js","./assets/GorevlerEkrani-BXWsjhhR.js","./assets/IslerEkrani-l7-bqP5u.js","./assets/KisiSecici-DUmSp6ba.js","./assets/ListBullets.es-DqsiLifX.js","./assets/MapPin.es-Cs5BK-An.js","./assets/NotlarEkrani-By3NdWck.js","./assets/PaperPlaneRight.es-TdTXvBem.js","./assets/Paperclip.es-CY6nh2_Q.js","./assets/PaylasimEkrani-CEwZg_lI.js","./assets/Plus.es-DpSPqlCp.js","./assets/PortfoyEkrani-DYfTCDnp.js","./assets/Power.es-Y9DU_MiL.js","./assets/ProjeDosyalariEkrani-B9mMRzz5.js","./assets/PushPin.es-C3nicJ2n.js","./assets/Square.es-BWsOE9OU.js","./assets/SquaresFour.es-BrBsiASp.js","./assets/TakvimEkrani-aIz1pEvu.js","./assets/TarihsizSerit-BSbVaBq8.js","./assets/UploadSimple.es-DkggVBvr.js","./assets/Users.es-CBSL5maz.js","./assets/Warning.es-DSvp9Oq-.js","./assets/YedekEkrani-CsxCIVvw.js","./assets/dist-js-BpMKZ_LN.js","./assets/dist-js-C1cbsMH-.js","./assets/dist-js-SQ5iEa4f.js","./assets/dist-js-UURrVxgO.js","./assets/dist-js-XV8K-6Od.js","./assets/dist-js-kfkGhM1k.js","./assets/event-DTDORMnZ.js","./assets/formPdf-CAOlCy01.js","./assets/isListesiPdf-Dv01ptGX.js","./assets/isRaporuPdf-DwdTCgTE.js","./assets/markdown-DUEm62NT.js","./assets/path-gV0ndTqg.js","./assets/pdfAntet-DMPEGCQ9.js","./assets/pdfmake-BsOpMWYq.js","./assets/uzal-logo-CTdg1uNc.js","./assets/vfs_fonts-Bsw5nVzi.js","./assets/webview-DIpF2sQW.js","./assets/window-CHaoKRn3.js","./assets/index-BX_QkXA_.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/uzal-simge-DCaHHw4y.svg","./manifest.webmanifest","./ikon-192.png","./ikon-256.png","./ikon-512.png"];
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
