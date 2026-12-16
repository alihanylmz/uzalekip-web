// UZAL servis çalışanı (vite.web.config.ts üretir). Uygulama dosyalarını saklar: sinyal yokken de sayfa açılır.
// Supabase istekleri buradan geçmez; veriler uygulamanın kendi telefon deposunda tutulur.
const SURUM = "0.17.0-1797401436661";
const DOSYALAR = ["./","./assets/index-Uix86yW-.js","./assets/ArrowCounterClockwise.es-DUZnhS2N.js","./assets/ArrowLeft.es-Bys3sScy.js","./assets/ArrowSquareOut.es-rCikkuyn.js","./assets/AyarlarEkrani-CDdPeLxD.js","./assets/BellRinging.es-ChKY8bYx.js","./assets/CaretLeft.es-DZe40ZzF.js","./assets/ChatText.es-DifEE51E.js","./assets/Check.es-SB6xzQF5.js","./assets/CheckCircle.es-wHRiKXb1.js","./assets/Circle.es-Dj2lhicL.js","./assets/Copy.es-CSdHRK7I.js","./assets/DosyaEki-B30fXCnG.js","./assets/FilePdf.es-qlwY1oru.js","./assets/FolderSimple.es-3v3vZjpt.js","./assets/Globe.es-CyFoOiMi.js","./assets/GoogleDriveLogo.es-DEwaIUQJ.js","./assets/GorevSatiri-CYdfjzTi.js","./assets/GorevlerEkrani-CJ_Odttq.js","./assets/IslerEkrani-DFlLrmDu.js","./assets/KisiSecici-svklB2Hp.js","./assets/ListBullets.es-DqXnkDtT.js","./assets/MapPin.es-B8xCoVlh.js","./assets/NotlarEkrani-BL3VtvP6.js","./assets/PaperPlaneRight.es-CJXsQk34.js","./assets/Paperclip.es-COGncy10.js","./assets/PaylasimEkrani-BghAaCTX.js","./assets/Plus.es-CL_cpWBA.js","./assets/PortfoyEkrani-Bibgvg6X.js","./assets/Power.es-lFb78-9I.js","./assets/ProjeDosyalariEkrani-C9Ph8pcM.js","./assets/PushPin.es-ChECeyEm.js","./assets/RehberEkrani-grjU4mvl.js","./assets/Square.es-DiOCyowW.js","./assets/SquaresFour.es-C2YNBJ-7.js","./assets/TakvimEkrani-Bf48IMt6.js","./assets/TarihsizSerit-BRLMlVQG.js","./assets/UploadSimple.es-CXxF5Tb_.js","./assets/Users.es-QHVfI8OL.js","./assets/Warning.es-BbNkz07Y.js","./assets/Wrench.es--oLUT8Bw.js","./assets/YedekEkrani-B2ND-pAr.js","./assets/dist-js-BGi1q7TM.js","./assets/dist-js-DBdso3gG.js","./assets/dist-js-DOalUG6c.js","./assets/dist-js-DPr_nYj6.js","./assets/dist-js-DgAD_Emc.js","./assets/dist-js-ilV99cGH.js","./assets/event-D2SUq9Gv.js","./assets/formPdf-wvuiBouS.js","./assets/isListesiPdf-BVMF2MMK.js","./assets/isRaporuPdf-3YvlkX6M.js","./assets/markdown-DUEm62NT.js","./assets/path-CEciWhN0.js","./assets/pdfAntet-DMPEGCQ9.js","./assets/pdfmake-pCRtiBrx.js","./assets/rehber-BhXfdH_I.js","./assets/uzal-logo-CTdg1uNc.js","./assets/vfs_fonts-CtEBCHZ4.js","./assets/webview-BtyDzkER.js","./assets/window-BPray8Rr.js","./assets/index-BGCRdxKe.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/uzal-simge-DCaHHw4y.svg","./manifest.webmanifest","./ikon-192.png","./ikon-256.png","./ikon-512.png"];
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
