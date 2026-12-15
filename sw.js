// UZAL servis çalışanı (vite.web.config.ts üretir). Uygulama dosyalarını saklar: sinyal yokken de sayfa açılır.
// Supabase istekleri buradan geçmez; veriler uygulamanın kendi telefon deposunda tutulur.
const SURUM = "0.17.0-1797359713325";
const DOSYALAR = ["./","./assets/index-DOFm5K92.js","./assets/ArrowCounterClockwise.es-DhhRQnXy.js","./assets/ArrowLeft.es-Dxd5TmHo.js","./assets/ArrowSquareOut.es-CF_WBBsk.js","./assets/AyarlarEkrani-0Li806Z7.js","./assets/BellRinging.es-CSlYtRbq.js","./assets/CaretLeft.es-B1yyypp9.js","./assets/ChatText.es-DBUejWEZ.js","./assets/Check.es-BupM3qcs.js","./assets/CheckCircle.es-BWPXWIHu.js","./assets/ClockCounterClockwise.es-CaTVhtRX.js","./assets/Copy.es-BqKpMjlY.js","./assets/DosyaEki-Bk2iXHSr.js","./assets/FilePdf.es-CCyRlVJr.js","./assets/FolderSimple.es-BLvFh2MX.js","./assets/Globe.es-DLJSm5uk.js","./assets/GoogleDriveLogo.es-Cn2apQhN.js","./assets/GorevSatiri-hYpaYnhB.js","./assets/GorevlerEkrani-nxMlIKru.js","./assets/IslerEkrani-CkDFMG81.js","./assets/KisiSecici-UBhYuqej.js","./assets/ListBullets.es-BUbudD9R.js","./assets/MapPin.es-ClLPGxbO.js","./assets/NotlarEkrani-BODvHQL8.js","./assets/PaperPlaneRight.es-BbLRhQ3R.js","./assets/Paperclip.es-RYipv0zs.js","./assets/PaylasimEkrani-Dkz9XkJ_.js","./assets/Plus.es-C7OELyvD.js","./assets/PortfoyEkrani-C5vaoYyF.js","./assets/Power.es-CfWPwvRo.js","./assets/ProjeDosyalariEkrani-CtBUbNKG.js","./assets/PushPin.es-CRjgH2IM.js","./assets/RehberEkrani-vt_PHXx_.js","./assets/Square.es-ZuPjAyz3.js","./assets/SquaresFour.es-C1jt9LxX.js","./assets/TakvimEkrani-GfbURLe-.js","./assets/TarihsizSerit-DctDUXzI.js","./assets/UploadSimple.es-Dcj00Go3.js","./assets/Users.es-D_RcWzH3.js","./assets/Warning.es-C7lk9ELU.js","./assets/YedekEkrani-HF-wEmH9.js","./assets/dist-js-B5h_GHtr.js","./assets/dist-js-CbMX-wSp.js","./assets/dist-js-D5U41q93.js","./assets/dist-js-DMmEGgZS.js","./assets/dist-js-UIbC9jwD.js","./assets/dist-js-ngXYOB6N.js","./assets/event-D3Uxvfvo.js","./assets/formPdf-CEwXYNCI.js","./assets/isListesiPdf-79HstahF.js","./assets/isRaporuPdf-BY3HtDAD.js","./assets/markdown-DUEm62NT.js","./assets/path-BABGoECo.js","./assets/pdfAntet-DMPEGCQ9.js","./assets/pdfmake-yQ6dwbSz.js","./assets/rehber-BJOY6O5t.js","./assets/uzal-logo-CTdg1uNc.js","./assets/vfs_fonts-BqNE9SIy.js","./assets/webview-B1Exh_NE.js","./assets/window-YDaWOU7k.js","./assets/index-CwcKD84z.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/uzal-simge-DCaHHw4y.svg","./manifest.webmanifest","./ikon-192.png","./ikon-256.png","./ikon-512.png"];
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
