// UZAL servis çalışanı (vite.web.config.ts üretir). Uygulama dosyalarını saklar: sinyal yokken de sayfa açılır.
// Supabase istekleri buradan geçmez; veriler uygulamanın kendi telefon deposunda tutulur.
const SURUM = "0.19.0-1797514585711";
const DOSYALAR = ["./","./assets/index-DGVVn6mu.js","./assets/ArrowCounterClockwise.es-DWKe8mUQ.js","./assets/ArrowLeft.es-CCWtZK7q.js","./assets/ArrowSquareOut.es-J1RQJyZP.js","./assets/AyarlarEkrani-BKbTwDMd.js","./assets/BellRinging.es-Bwa3k1FS.js","./assets/CaretDown.es-BujjQwt4.js","./assets/CaretLeft.es-B0Z6LBNw.js","./assets/ChatText.es-emJeI-1l.js","./assets/Check.es-CTyPHZBd.js","./assets/CheckCircle.es-DBKvF5t4.js","./assets/Circle.es-DvRuASL-.js","./assets/ClipboardText.es-BWmS3M3k.js","./assets/ClockCounterClockwise.es-BmF-jFP-.js","./assets/Copy.es-DDKSONyZ.js","./assets/DosyaEki-DhuyN3yu.js","./assets/FilePdf.es-Dw_5JGSu.js","./assets/FolderSimple.es-QoUmDayk.js","./assets/Globe.es-BGlX3Bb1.js","./assets/GoogleDriveLogo.es-B14fN6cW.js","./assets/GorevSatiri-CidJnu_9.js","./assets/GorevlerEkrani-hW-JDiUH.js","./assets/IslerEkrani-BYgEuLXN.js","./assets/KisiSecici-Bdjunshm.js","./assets/ListBullets.es-2jPhdNoW.js","./assets/MapPin.es-C_tJn-Po.js","./assets/NotlarEkrani-DjJotnHS.js","./assets/PaperPlaneRight.es-BEh9b3wj.js","./assets/Paperclip.es-CGfV1NQi.js","./assets/PaylasimEkrani-rrAcMvQh.js","./assets/Plus.es-CvPw8J_g.js","./assets/PortfoyEkrani-HIC5zqDg.js","./assets/Power.es-TJMo9AtF.js","./assets/ProjeDosyalariEkrani-B7rdaqW1.js","./assets/PushPin.es-Cfbc6piK.js","./assets/RehberEkrani-CTWNhhR-.js","./assets/Square.es-CxJfvQ3I.js","./assets/SquaresFour.es-CXz7cvmG.js","./assets/StokEkrani-BPk4WcJr.js","./assets/TakvimEkrani-CAV-wtBc.js","./assets/TarihsizSerit-DVJikyl4.js","./assets/UploadSimple.es-C4DWYNSG.js","./assets/Users.es-CYdvDxvz.js","./assets/Warning.es-BbhyVO_0.js","./assets/Wrench.es-Do7i9VE6.js","./assets/YedekEkrani-BNCVbv8E.js","./assets/dist-js-BXyq2QBS.js","./assets/dist-js-C4WyzjpL.js","./assets/dist-js-D2WIX2v-.js","./assets/dist-js-DD2CcRO-.js","./assets/dist-js-DpE674GK.js","./assets/dist-js-pdGFCeGn.js","./assets/esm-C3OhAclA.js","./assets/esm-DAg8Zty3.js","./assets/event-C2VF2gx3.js","./assets/formPdf-TxNktH54.js","./assets/isListesiPdf-hkynSgEU.js","./assets/isRaporuPdf-BkL5Bfv7.js","./assets/markdown-DUEm62NT.js","./assets/path-Cb-avlkm.js","./assets/pdfAntet-DMPEGCQ9.js","./assets/pdfmake-DsuPHKzQ.js","./assets/rehber-Cq6oFD99.js","./assets/stok-Wox0t4h7.js","./assets/uzal-logo-CTdg1uNc.js","./assets/vfs_fonts-Dw_G6jSa.js","./assets/webview-AOzSOhsa.js","./assets/window-CDtcZlEm.js","./assets/index-6lF4OT_6.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/uzal-simge-DCaHHw4y.svg","./manifest.webmanifest","./ikon-192.png","./ikon-256.png","./ikon-512.png"];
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
