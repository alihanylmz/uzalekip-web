// UZAL Ekip servis çalışanı (vite.web.config.ts üretir). Uygulama dosyalarını saklar: sinyal yokken de sayfa açılır.
// Supabase istekleri buradan geçmez; veriler uygulamanın kendi telefon deposunda tutulur.
const SURUM = "0.15.0-1797199266586";
const DOSYALAR = ["./","./assets/index-DNcT0aqS.js","./assets/ArrowLeft.es-BOvlB95O.js","./assets/ArrowSquareOut.es-DWbGrg3G.js","./assets/AyarlarEkrani-Dd_-KPwV.js","./assets/BellRinging.es-EaUrqIHY.js","./assets/CaretLeft.es-DH9IAb8q.js","./assets/ChatText.es-fQ3hsXCT.js","./assets/Check.es-X_gyyf5w.js","./assets/CheckCircle.es-Bu3GLCPB.js","./assets/Copy.es-DnWONXX4.js","./assets/DosyaEki-wQMrztvR.js","./assets/FilePdf.es-B_pFxZhS.js","./assets/FolderSimple.es-B6c53cs0.js","./assets/Globe.es-DQ_k13UE.js","./assets/GoogleDriveLogo.es-DYw7lrgP.js","./assets/GorevSatiri-DqRWyzqQ.js","./assets/GorevlerEkrani-DwlhQl8i.js","./assets/IslerEkrani-Ck4zu9SA.js","./assets/KisiSecici-GJA2COKz.js","./assets/ListBullets.es-6Vrf6w6N.js","./assets/MapPin.es-mmEvp8me.js","./assets/NotlarEkrani-SvN0FEvN.js","./assets/PaperPlaneRight.es-kYPFLRSM.js","./assets/Paperclip.es-CI2lCaC0.js","./assets/PaylasimEkrani-C5vdzT9b.js","./assets/Plus.es-BaTiXmfJ.js","./assets/PortfoyEkrani-15D3poLt.js","./assets/Power.es-Bv0P9noP.js","./assets/ProjeDosyalariEkrani-CIgpxbgA.js","./assets/PushPin.es-B1d2hUCX.js","./assets/Square.es-nhyZSJCd.js","./assets/TakvimEkrani-BU2d50L6.js","./assets/TarihsizSerit-DDTzOXQ1.js","./assets/UploadSimple.es-CUBl5ett.js","./assets/Users.es-DncWAC-H.js","./assets/Warning.es-Be5u1vo5.js","./assets/YedekEkrani-weQ1TZN8.js","./assets/cevrimdisiIslem-DQ-krKUJ.js","./assets/dist-js-BWm12eF8.js","./assets/dist-js-BY2mBroq.js","./assets/dist-js-Bb_jHzIb.js","./assets/dist-js-CtzgDpYC.js","./assets/dist-js-DK5gLDgq.js","./assets/dist-js-v4R57rOb.js","./assets/event-6wxSww6N.js","./assets/formPdf-0OQz-Rbf.js","./assets/markdown-DUEm62NT.js","./assets/path-UpyOdtqO.js","./assets/pdfmake-CET8rhAV.js","./assets/vfs_fonts-Cfzu1cSo.js","./assets/webview-BoznEelw.js","./assets/window-Bi_bP1OW.js","./assets/index-gK2AVJVc.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./manifest.webmanifest","./ikon-192.png","./ikon-256.png","./ikon-512.png"];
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
