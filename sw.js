// UZAL servis çalışanı (vite.web.config.ts üretir). Uygulama dosyalarını saklar: sinyal yokken de sayfa açılır.
// Supabase istekleri buradan geçmez; veriler uygulamanın kendi telefon deposunda tutulur.
const SURUM = "0.19.0-1797531999438";
const DOSYALAR = ["./","./assets/index-3RTyyKqU.js","./assets/ArrowCounterClockwise.es-DZWTczFy.js","./assets/ArrowLeft.es-BC4at6Zn.js","./assets/ArrowSquareOut.es-DRIZ9ex-.js","./assets/AyarlarEkrani-BAYOEJxt.js","./assets/BellRinging.es-BBNkt3G8.js","./assets/CaretDown.es-1aWapYIE.js","./assets/CaretLeft.es-DfYnJuP1.js","./assets/ChatText.es-Xqf8QL_e.js","./assets/Check.es-C0DcSPIn.js","./assets/CheckCircle.es-BapDqzEw.js","./assets/Circle.es-B_k3IwVv.js","./assets/ClipboardText.es-CzFETzo4.js","./assets/ClockCounterClockwise.es-BCG-GAHt.js","./assets/Copy.es-D4Inlf_U.js","./assets/DosyaEki-BkvUx6tv.js","./assets/FilePdf.es-CpMfBO_Q.js","./assets/FolderSimple.es-CQz2QYKD.js","./assets/Globe.es-CxUGmzX5.js","./assets/GoogleDriveLogo.es-D9w2eEbX.js","./assets/GorevSatiri-DnFL8waP.js","./assets/GorevlerEkrani-kOOR7j_i.js","./assets/IslerEkrani-DFAbDDnn.js","./assets/KisiSecici-DihoyA_0.js","./assets/ListBullets.es-0LdykLk2.js","./assets/MapPin.es-DNOof8aH.js","./assets/NotlarEkrani-fBCh0U2a.js","./assets/PaperPlaneRight.es-BiW_u6e_.js","./assets/Paperclip.es-D_RbRjkZ.js","./assets/PaylasimEkrani-D5BS11Mc.js","./assets/Plus.es-Bkmfm1-Z.js","./assets/PortfoyEkrani-HW5Kfu4m.js","./assets/Power.es-CMMJ0GEZ.js","./assets/ProjeDosyalariEkrani-jBH7xDd3.js","./assets/PushPin.es-B7aAwCA4.js","./assets/RehberEkrani-BeAjzVcg.js","./assets/Square.es-CO19cYbq.js","./assets/SquaresFour.es-YdtiA5iK.js","./assets/StokEkrani-C82DidDc.js","./assets/TakvimEkrani-Dfgsysy1.js","./assets/TarihsizSerit-r517e-Gn.js","./assets/UploadSimple.es-CTJJrMVl.js","./assets/Users.es-ChXWIQdd.js","./assets/Warning.es-BmrajKwG.js","./assets/Wrench.es-BgoVMVC4.js","./assets/YedekEkrani-D_pBWMWy.js","./assets/dist-js-BKgcu8DX.js","./assets/dist-js-CwXNW5Mp.js","./assets/dist-js-DnQF2-30.js","./assets/dist-js-Dv96il-F.js","./assets/dist-js-mW-fOWG6.js","./assets/dist-js-rjgx5oG5.js","./assets/esm-C3OhAclA.js","./assets/esm-DAg8Zty3.js","./assets/event-B2kNl-Qt.js","./assets/formPdf-DpqxUxWd.js","./assets/isListesiPdf-ohmTpGnq.js","./assets/isRaporuPdf-Cf4G3Iy9.js","./assets/markdown-DUEm62NT.js","./assets/path-CiDtAsAU.js","./assets/pdfAntet-DMPEGCQ9.js","./assets/pdfmake-Bb_CW8Lg.js","./assets/rehber-6U4rsDZw.js","./assets/stok-juwYu7gH.js","./assets/uzal-logo-CTdg1uNc.js","./assets/vfs_fonts-ncE4teV7.js","./assets/webview-DIHmPNC-.js","./assets/window-t37XsiU8.js","./assets/index-CXmoyjQa.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/uzal-simge-DCaHHw4y.svg","./manifest.webmanifest","./ikon-192.png","./ikon-256.png","./ikon-512.png"];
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
