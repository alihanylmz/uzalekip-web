// UZAL servis çalışanı (vite.web.config.ts üretir). Uygulama dosyalarını saklar: sinyal yokken de sayfa açılır.
// Supabase istekleri buradan geçmez; veriler uygulamanın kendi telefon deposunda tutulur.
const SURUM = "0.17.0-1797454221769";
const DOSYALAR = ["./","./assets/index-CjeIYz7e.js","./assets/ArrowCounterClockwise.es-3v1Q-ch3.js","./assets/ArrowLeft.es-r2LX8ooZ.js","./assets/ArrowSquareOut.es-BMffgsk_.js","./assets/AyarlarEkrani-0hjjz7wM.js","./assets/BellRinging.es-gzyC5-q-.js","./assets/CaretDown.es-D-nGPKrL.js","./assets/CaretLeft.es-D0HzMbqp.js","./assets/ChatText.es-DjJjGmRl.js","./assets/Check.es-CGul6n4T.js","./assets/CheckCircle.es-X8uBQVEj.js","./assets/Circle.es-Dk8p2Bug.js","./assets/ClipboardText.es-DHMCQAtc.js","./assets/ClockCounterClockwise.es-BkSgwHpD.js","./assets/Copy.es-CqrkOoJV.js","./assets/DosyaEki-CrtpVTRB.js","./assets/FilePdf.es-HIKcKyrF.js","./assets/FolderSimple.es-Llwt4coL.js","./assets/Globe.es-C11OfuPw.js","./assets/GoogleDriveLogo.es-Dgq-NO5W.js","./assets/GorevSatiri-DBbAxP4D.js","./assets/GorevlerEkrani-Dw4HBLXI.js","./assets/IslerEkrani-t1cMN72r.js","./assets/KisiSecici-DzPfU4_y.js","./assets/ListBullets.es-GY8yRZ7a.js","./assets/MapPin.es-kZ7Jq-_q.js","./assets/NotlarEkrani-CSq27_nZ.js","./assets/PaperPlaneRight.es-DwGvizvw.js","./assets/Paperclip.es-B_a02PLH.js","./assets/PaylasimEkrani-DC48gSij.js","./assets/Plus.es-CkEPSHj2.js","./assets/PortfoyEkrani-om_ZMU6v.js","./assets/Power.es-Dhweh-Qr.js","./assets/ProjeDosyalariEkrani-DEdpdx6y.js","./assets/PushPin.es-D09mwdaq.js","./assets/RehberEkrani-Bm8h7BoG.js","./assets/Square.es-B7QFa-jk.js","./assets/SquaresFour.es-CnHbVy4l.js","./assets/StokEkrani-XNPkuuon.js","./assets/TakvimEkrani-DfO2IMz-.js","./assets/TarihsizSerit-Bt-YOVB-.js","./assets/UploadSimple.es-D-vIcdXQ.js","./assets/Users.es-BrGbrXX-.js","./assets/Warning.es-DbR0FbsV.js","./assets/Wrench.es-Cfzun4Dz.js","./assets/YedekEkrani-Ckh_QRIA.js","./assets/dist-js-BFsGGhuG.js","./assets/dist-js-BTL-i655.js","./assets/dist-js-CYwRe_uV.js","./assets/dist-js-CmM5ajYi.js","./assets/dist-js-CwjyTUFN.js","./assets/dist-js-Dp5z4VAC.js","./assets/event-D-ibZs6u.js","./assets/formPdf-Dx40YqRZ.js","./assets/isListesiPdf-DQLimUqI.js","./assets/isRaporuPdf-C7LVtTjQ.js","./assets/markdown-DUEm62NT.js","./assets/path-PW8btXC0.js","./assets/pdfAntet-DMPEGCQ9.js","./assets/pdfmake-Dnj6xpka.js","./assets/rehber-Dk90eJSF.js","./assets/stok-cwdUucwT.js","./assets/uzal-logo-CTdg1uNc.js","./assets/vfs_fonts-CVqXUFIy.js","./assets/webview-B_5sZDkL.js","./assets/window-DWDKQrbc.js","./assets/index-1Yn6d-6z.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/uzal-simge-DCaHHw4y.svg","./manifest.webmanifest","./ikon-192.png","./ikon-256.png","./ikon-512.png"];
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
