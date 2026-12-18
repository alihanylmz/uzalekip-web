// UZAL servis çalışanı (vite.web.config.ts üretir). Uygulama dosyalarını saklar: sinyal yokken de sayfa açılır.
// Supabase istekleri buradan geçmez; veriler uygulamanın kendi telefon deposunda tutulur.
const SURUM = "0.19.0-1797579976406";
const DOSYALAR = ["./","./assets/index-DTAF2Hjk.js","./assets/ArrowCounterClockwise.es-nfWnZiQs.js","./assets/ArrowLeft.es-Crws9OND.js","./assets/ArrowRight.es-gfYEhSKl.js","./assets/ArrowSquareOut.es-Lb_XZBlT.js","./assets/AyarlarEkrani-By3MMagB.js","./assets/BellRinging.es-CAXGQd4i.js","./assets/CaretDown.es-ChJrLujy.js","./assets/CaretLeft.es-CNmeErvK.js","./assets/ChatText.es-BQbuaH6K.js","./assets/Check.es-CdFtT1-C.js","./assets/CheckCircle.es-BVNED8tQ.js","./assets/Circle.es-oC_HttTK.js","./assets/ClipboardText.es-DqaloHXy.js","./assets/ClockCounterClockwise.es-Chv1Mab6.js","./assets/Copy.es-DAVq3z0P.js","./assets/DosyaEki-DCc_0DTQ.js","./assets/FilePdf.es-fbcYPB2D.js","./assets/FolderSimple.es-DcuqFpZY.js","./assets/Globe.es-DQxTZnOQ.js","./assets/GoogleDriveLogo.es-D43fA7Jt.js","./assets/GorevSatiri-Cqer4vMc.js","./assets/GorevlerEkrani-BmOnkpvy.js","./assets/Handshake.es-C8guWdgg.js","./assets/IslerEkrani-CiFkz50R.js","./assets/KisiSecici-YTDxL1Rn.js","./assets/ListBullets.es-Cv1wo1Sk.js","./assets/MapPin.es-Co34O-QE.js","./assets/NotlarEkrani-DysuMMvw.js","./assets/PaperPlaneRight.es-DZJHY0Wh.js","./assets/Paperclip.es-DNRCrsmd.js","./assets/PaylasimEkrani-Dozyndrt.js","./assets/Plus.es-Dkq0SaBp.js","./assets/PortfoyEkrani-DHaq-s6w.js","./assets/Power.es-lfOuX_WX.js","./assets/ProjeDosyalariEkrani-BDidHqM8.js","./assets/PushPin.es-DZG64Qfm.js","./assets/RehberEkrani-DQ6vOvsc.js","./assets/Square.es-CniXOjly.js","./assets/SquaresFour.es-CxfgfXVh.js","./assets/StokEkrani-CvWuyjtI.js","./assets/TakvimEkrani-BReLsMoA.js","./assets/TarihsizSerit-dqE7-N8-.js","./assets/UploadSimple.es-CglU7gft.js","./assets/Users.es-BXACWd3n.js","./assets/Warning.es-B1qcIQnD.js","./assets/Wrench.es-Jc7phLfH.js","./assets/YedekEkrani-BMqrAvSW.js","./assets/YonetimEkrani-YRDXAYOf.js","./assets/dist-js-BDS0lAIY.js","./assets/dist-js-BRg2JhiC.js","./assets/dist-js-BZLVxwnh.js","./assets/dist-js-C5XLDKx-.js","./assets/dist-js-CDkYiZgo.js","./assets/dist-js-WHpnQkfO.js","./assets/esm-C3OhAclA.js","./assets/esm-DAg8Zty3.js","./assets/event-Cuu7sqQW.js","./assets/formPdf-C3v0VlC3.js","./assets/isHareket-CTM7rH6Y.js","./assets/isListesiPdf-Bgvp0cvo.js","./assets/isRaporuPdf-CHtNYzBT.js","./assets/markdown-DUEm62NT.js","./assets/path-CKmHJQx5.js","./assets/pdfAntet-DMPEGCQ9.js","./assets/pdfmake-Bbx9Nfby.js","./assets/rehber-DciblG4h.js","./assets/stok-BSYKooFA.js","./assets/uzal-logo-CTdg1uNc.js","./assets/vfs_fonts-DRzkZTwl.js","./assets/webview-B7IBdjnz.js","./assets/window-BAm9w_rw.js","./assets/index-DVpOtaNR.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/uzal-simge-DCaHHw4y.svg","./manifest.webmanifest","./ikon-192.png","./ikon-256.png","./ikon-512.png"];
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
