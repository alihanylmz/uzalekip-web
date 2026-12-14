// UZAL Ekip servis çalışanı (vite.web.config.ts üretir). Uygulama dosyalarını saklar: sinyal yokken de sayfa açılır.
// Supabase istekleri buradan geçmez; veriler uygulamanın kendi telefon deposunda tutulur.
const SURUM = "0.15.0-1797229183917";
const DOSYALAR = ["./","./assets/index-BCO7x72v.js","./assets/ArrowCounterClockwise.es-CDfYcJba.js","./assets/ArrowLeft.es-CnQz6lnN.js","./assets/ArrowSquareOut.es-B2_AL_n5.js","./assets/AyarlarEkrani-_VRpZpAn.js","./assets/BellRinging.es-DW6nWntt.js","./assets/CaretLeft.es-BzK3-nph.js","./assets/ChatText.es-BTvNpZj7.js","./assets/Check.es-C4mEJMd7.js","./assets/CheckCircle.es-C6KlOKXt.js","./assets/Copy.es-DBaoPSWF.js","./assets/DosyaEki-Dmos3hQm.js","./assets/FilePdf.es-2Mu0LcCD.js","./assets/FolderSimple.es-BuoBGiVm.js","./assets/Globe.es-a2nRldqu.js","./assets/GoogleDriveLogo.es-baA-mbAd.js","./assets/GorevSatiri-wxEz0PVq.js","./assets/GorevlerEkrani-CLCYX8ki.js","./assets/IslerEkrani-D90cQtNs.js","./assets/KisiSecici-DP3XE0-s.js","./assets/ListBullets.es-BeO370rl.js","./assets/MapPin.es-9Bj8AuFn.js","./assets/NotlarEkrani-D7badR6M.js","./assets/PaperPlaneRight.es-0dE4JvxA.js","./assets/Paperclip.es-CVZERiRw.js","./assets/PaylasimEkrani-CbhvARoS.js","./assets/Plus.es-D8UYt8pW.js","./assets/PortfoyEkrani-BzHWKtTf.js","./assets/Power.es-UQYjfYV_.js","./assets/ProjeDosyalariEkrani-BnF019h3.js","./assets/PushPin.es-CNKuZ6z9.js","./assets/Square.es-DpPJdKLe.js","./assets/TakvimEkrani-97Eifmvn.js","./assets/TarihsizSerit-Bznc1hEg.js","./assets/UploadSimple.es-DsJZVSUF.js","./assets/Users.es-hFvFVDGq.js","./assets/Warning.es-CvgEwoPi.js","./assets/YedekEkrani-PJVoj86X.js","./assets/dist-js-BZ7t8uAh.js","./assets/dist-js-BZkEgNv4.js","./assets/dist-js-Ba6T19Qh.js","./assets/dist-js-CM168o86.js","./assets/dist-js-rN6TmTNa.js","./assets/dist-js-uroB8Y5U.js","./assets/event-CKzJmhfV.js","./assets/formPdf-DPksIWUh.js","./assets/markdown-DUEm62NT.js","./assets/path-Cns9AkoZ.js","./assets/pdfmake-BEt1PCHX.js","./assets/vfs_fonts-Cl4Ht7YW.js","./assets/webview-D1u8QTii.js","./assets/window-DBcGdsKm.js","./assets/index-Cy19S--d.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./manifest.webmanifest","./ikon-192.png","./ikon-256.png","./ikon-512.png"];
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
