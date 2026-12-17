// UZAL servis çalışanı (vite.web.config.ts üretir). Uygulama dosyalarını saklar: sinyal yokken de sayfa açılır.
// Supabase istekleri buradan geçmez; veriler uygulamanın kendi telefon deposunda tutulur.
const SURUM = "0.19.0-1797532600721";
const DOSYALAR = ["./","./assets/index-BC4XUM5M.js","./assets/ArrowCounterClockwise.es-LNbhGZXi.js","./assets/ArrowLeft.es-CIagQlWb.js","./assets/ArrowSquareOut.es-4yPDd3n4.js","./assets/AyarlarEkrani-B-J-A8S1.js","./assets/BellRinging.es-DF2Jy0xv.js","./assets/CaretDown.es-OHjk7OHB.js","./assets/CaretLeft.es-H1PPjOZ-.js","./assets/ChatText.es-D3GFk90E.js","./assets/Check.es-BMesdYR1.js","./assets/CheckCircle.es-CduePvjI.js","./assets/Circle.es-D2BfFnm7.js","./assets/ClipboardText.es-BZK5CKyg.js","./assets/ClockCounterClockwise.es-Q0q9SpBh.js","./assets/Copy.es-B1pL9LB8.js","./assets/DosyaEki-bPYhCM_E.js","./assets/FilePdf.es-CeuICOPK.js","./assets/FolderSimple.es-NHph6_tC.js","./assets/Globe.es-C_NW0zd9.js","./assets/GoogleDriveLogo.es-BlNEqG1r.js","./assets/GorevSatiri-BWRLwHkt.js","./assets/GorevlerEkrani-BKD8KFgx.js","./assets/IslerEkrani-fXoKq-DG.js","./assets/KisiSecici-C6QL2FB-.js","./assets/ListBullets.es-BSwF64u_.js","./assets/MapPin.es-6YV5B6Br.js","./assets/NotlarEkrani-DOJKJCn7.js","./assets/PaperPlaneRight.es-CFyrzq77.js","./assets/Paperclip.es-D_9CdOJe.js","./assets/PaylasimEkrani-Bi2LpTQP.js","./assets/Plus.es-Dx8LzQnN.js","./assets/PortfoyEkrani-DBuoxkev.js","./assets/Power.es-DzXuZoWE.js","./assets/ProjeDosyalariEkrani-DAnYduR_.js","./assets/PushPin.es-Dm7CFQUp.js","./assets/RehberEkrani-BLWXMTmw.js","./assets/Square.es-C1ECVkgq.js","./assets/SquaresFour.es-B9REsU6W.js","./assets/StokEkrani-D7HMX1Ii.js","./assets/TakvimEkrani-LrZBW4Uo.js","./assets/TarihsizSerit-COe80Kgf.js","./assets/UploadSimple.es-DW6iW5tq.js","./assets/Users.es-DQyZwxvF.js","./assets/Warning.es-ChgMd-ye.js","./assets/Wrench.es-Ck3jJE5Y.js","./assets/YedekEkrani-D6rknapc.js","./assets/dist-js-B22tKxGm.js","./assets/dist-js-BEQD4O7Y.js","./assets/dist-js-D-gnihfq.js","./assets/dist-js-D7YNuNU5.js","./assets/dist-js-DIfhiPGl.js","./assets/dist-js-MleybC4m.js","./assets/esm-C3OhAclA.js","./assets/esm-DAg8Zty3.js","./assets/event-0m0wyofH.js","./assets/formPdf-DnkN5KC3.js","./assets/isListesiPdf-0rYxsIWL.js","./assets/isRaporuPdf-BeLX3UWP.js","./assets/markdown-DUEm62NT.js","./assets/path-DzguySOG.js","./assets/pdfAntet-DMPEGCQ9.js","./assets/pdfmake-B5BnwQiM.js","./assets/rehber-DSkTIIiv.js","./assets/stok-B6UDRqkg.js","./assets/uzal-logo-CTdg1uNc.js","./assets/vfs_fonts-D2vw7F-d.js","./assets/webview-DrzQAmyo.js","./assets/window-BSxw6Xp6.js","./assets/index-DJhSXlUO.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/uzal-simge-DCaHHw4y.svg","./manifest.webmanifest","./ikon-192.png","./ikon-256.png","./ikon-512.png"];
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
