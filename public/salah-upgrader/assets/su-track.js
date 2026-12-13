/**
 * Salah Upgrader landing tracker.
 * This file mirrors lib/tracking.ts for the static /salah-upgrader document,
 * which is served outside the React root layout. Keep the event contract in sync.
 */
(function () {
  var CLICK_KEYS = [
    "fbclid",
    "gclid",
    "gbraid",
    "wbraid",
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
  ];
  var MAX_AGE = 60 * 60 * 24 * 90;
  var config = {
    metaPixelId: "1732195611569756",
    gaId: "G-C8JB2JC41C",
    googleAdsId: "",
    googleAdsPlayClickLabel: "",
  };
  var ready = false;
  var primePromise = null;

  function cookieSuffix() {
    var secure = location.protocol === "https:" ? "; Secure" : "";
    return "; Max-Age=" + MAX_AGE + "; Path=/; SameSite=Lax" + secure;
  }

  function readCookie(name) {
    var parts = document.cookie ? document.cookie.split(";") : [];
    for (var i = 0; i < parts.length; i++) {
      var trimmed = parts[i].replace(/^\s+/, "");
      var idx = trimmed.indexOf("=");
      if (idx === -1 || trimmed.slice(0, idx) !== name) continue;
      try {
        return decodeURIComponent(trimmed.slice(idx + 1));
      } catch (err) {
        return "";
      }
    }
    return "";
  }

  function writeCookie(name, value) {
    document.cookie = name + "=" + encodeURIComponent(value) + cookieSuffix();
  }

  function validPixel(value) {
    return typeof value === "string" && /^\d{6,20}$/.test(value) ? value : "";
  }
  function validGa(value) {
    return typeof value === "string" && /^G-[A-Z0-9]+$/i.test(value) ? value : "";
  }
  function validAds(value) {
    return typeof value === "string" && /^AW-\d{6,20}$/.test(value) ? value : "";
  }
  function validLabel(value) {
    return typeof value === "string" && /^[A-Za-z0-9_-]{1,80}$/.test(value) ? value : "";
  }

  function applyConfig(data) {
    if (!data || typeof data !== "object") return;
    var pixel = validPixel(data.metaPixelId);
    var ga = validGa(data.gaId);
    if (pixel && !window.__suPixelInit) config.metaPixelId = pixel;
    if (ga && !window.__suGtagInit) config.gaId = ga;
    config.googleAdsId = validAds(data.googleAdsId);
    config.googleAdsPlayClickLabel = validLabel(data.googleAdsPlayClickLabel);
  }

  function maybeConfigureAds() {
    if (!config.googleAdsId || !window.gtag || window.__suAdsConfigured) return;
    window.__suAdsConfigured = true;
    window.gtag("config", config.googleAdsId);
  }

  function prime() {
    if (ready) return Promise.resolve();
    if (primePromise) return primePromise;
    primePromise = new Promise(function (resolve) {
      var settled = false;
      function finish() {
        if (settled) return;
        settled = true;
        ready = true;
        resolve();
      }
      var timer = setTimeout(finish, 1200);
      fetch("/api/tracking-config", { credentials: "same-origin", cache: "no-store" })
        .then(function (res) {
          return res.ok ? res.json() : null;
        })
        .then(function (data) {
          applyConfig(data);
          clearTimeout(timer);
          maybeConfigureAds();
          finish();
        })
        .catch(function () {
          clearTimeout(timer);
          finish();
        });
    });
    return primePromise;
  }

  function createEventId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID();
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (ch) {
      var rand = Math.floor(Math.random() * 16);
      var value = ch === "x" ? rand : (rand & 0x3) | 0x8;
      return value.toString(16);
    });
  }

  function randomDigits(len) {
    var out = "";
    for (var i = 0; i < len; i++) out += Math.floor(Math.random() * 10);
    return out;
  }

  function persistClickIds() {
    var params = new URLSearchParams(location.search);
    for (var i = 0; i < CLICK_KEYS.length; i++) {
      var key = CLICK_KEYS[i];
      var value = (params.get(key) || "").replace(/^\s+|\s+$/g, "");
      if (value) writeCookie(key, value.slice(0, 512));
    }
    var fbclid = (params.get("fbclid") || "").replace(/^\s+|\s+$/g, "") || readCookie("fbclid");
    if (fbclid) {
      var existing = readCookie("_fbc");
      var suffix = "." + fbclid;
      if (existing.slice(-suffix.length) !== suffix) writeCookie("_fbc", "fb.1." + Date.now() + "." + fbclid);
      else if (params.get("fbclid")) writeCookie("_fbc", existing);
    }
    if (!readCookie("_fbp")) writeCookie("_fbp", "fb.1." + Date.now() + "." + randomDigits(10));
  }

  function readAttribution() {
    var out = {};
    for (var i = 0; i < CLICK_KEYS.length; i++) {
      var value = readCookie(CLICK_KEYS[i]);
      if (value) out[CLICK_KEYS[i]] = value;
    }
    return out;
  }

  function initMetaPixel() {
    if (window.__suPixelInit) return;
    window.__suPixelInit = true;
    var inline = document.createElement("script");
    inline.id = "meta-pixel";
    inline.textContent =
      "!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init'," +
      JSON.stringify(config.metaPixelId) +
      ");";
    document.head.appendChild(inline);
  }

  function initGoogleTags() {
    if (window.__suGtagInit) {
      maybeConfigureAds();
      return;
    }
    window.__suGtagInit = true;
    if (config.googleAdsId) window.__suAdsConfigured = true;
    var adsLine = config.googleAdsId ? "gtag('config'," + JSON.stringify(config.googleAdsId) + ");" : "";
    var inline = document.createElement("script");
    inline.id = "ga4-init";
    inline.textContent =
      "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config'," +
      JSON.stringify(config.gaId) +
      ");" +
      adsLine;
    document.head.appendChild(inline);
    var ext = document.createElement("script");
    ext.async = true;
    ext.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(config.gaId);
    document.head.appendChild(ext);
  }

  function ensureClientId() {
    var ga = readCookie("_ga");
    var parts = ga.split(".");
    if (parts.length >= 4 && /^\d+$/.test(parts[2] || "") && /^\d+$/.test(parts[3] || "")) {
      return parts[2] + "." + parts[3];
    }
    var cid = readCookie("su_cid");
    if (!/^\d+\.\d+$/.test(cid)) {
      cid = Math.floor(Math.random() * 1e9) + "." + Math.floor(Date.now() / 1000);
      writeCookie("su_cid", cid);
    }
    if (!ga) writeCookie("_ga", "GA1.1." + cid);
    return cid;
  }

  function ensureSessionId() {
    var existing = readCookie("su_sid");
    if (/^\d{10,13}$/.test(existing)) return existing;
    var sid = String(Math.floor(Date.now() / 1000));
    document.cookie = "su_sid=" + sid + "; Path=/; SameSite=Lax";
    return sid;
  }

  function copyProps(target, source) {
    var key;
    for (key in source) {
      if (Object.prototype.hasOwnProperty.call(source, key) && source[key] !== "") target[key] = source[key];
    }
    return target;
  }

  function sendMeta(eventName, customData, custom) {
    initMetaPixel();
    var eventId = createEventId();
    var payload = customData || {};
    if (window.fbq) {
      if (custom) window.fbq("trackCustom", eventName, payload, { eventID: eventId });
      else window.fbq("track", eventName, payload, { eventID: eventId });
    }
    var body = {
      event_name: eventName,
      event_id: eventId,
      event_source_url: location.href,
    };
    if (customData && Object.keys(customData).length) body.custom_data = customData;
    var fbp = readCookie("_fbp");
    var fbc = readCookie("_fbc");
    if (fbp) body.fbp = fbp;
    if (fbc) body.fbc = fbc;
    fetch("/api/meta-capi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      keepalive: true,
    }).catch(function () {});
  }

  function sendGa(name, params) {
    initGoogleTags();
    var merged = copyProps(readAttribution(), params || {});
    if (window.gtag) window.gtag("event", name, merged);
    var gaParams = copyProps({}, merged);
    gaParams.session_id = Number(ensureSessionId());
    gaParams.engagement_time_msec = 100;
    fetch("/api/ga-event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ client_id: ensureClientId(), name: name, params: gaParams }),
      keepalive: true,
    }).catch(function () {});
  }

  function whenReady(run) {
    if (ready) run();
    else prime().then(run);
  }

  function trackGoogleAdsConversion() {
    if (!config.googleAdsId || !config.googleAdsPlayClickLabel) return;
    initGoogleTags();
    if (window.gtag) {
      window.gtag("event", "conversion", {
        send_to: config.googleAdsId + "/" + config.googleAdsPlayClickLabel,
      });
    }
  }

  function trackPlayStoreClick(placement) {
    var customData = {
      content_name: "Salah Upgrader",
      content_category: "Android App",
      placement: String(placement || "play_store").slice(0, 80),
    };
    persistClickIds();
    whenReady(function () {
      sendMeta("Lead", customData, false);
      sendMeta("GooglePlayClick", customData, true);
      trackGoogleAdsConversion();
      sendGa("google_play_click", { placement: customData.placement });
    });
  }

  function trackSupportQrDownload() {
    var customData = {
      content_name: "Salah Upgrader Support QR",
      content_category: "Android App",
    };
    persistClickIds();
    whenReady(function () {
      sendMeta("SupportQRDownload", customData, true);
      sendGa("support_qr_download", { content_name: customData.content_name });
    });
  }

  function trackSalahLandingView() {
    if (window.__suLandingView) return;
    window.__suLandingView = true;
    persistClickIds();
    whenReady(function () {
      sendMeta("PageView", null, false);
      sendMeta("ViewContent", {
        content_name: "Salah Upgrader Landing Page",
        content_category: "Android App",
      }, false);
      sendGa("salah_upgrader_view", { content_name: "Salah Upgrader Landing Page" });
    });
  }

  function anchorFrom(target) {
    var node = target;
    while (node && node !== document) {
      if (node.tagName && String(node.tagName).toUpperCase() === "A") return node;
      node = node.parentElement || node.parentNode;
    }
    return null;
  }

  document.addEventListener(
    "click",
    function (event) {
      var anchor = anchorFrom(event.target);
      if (!anchor) return;
      if (anchor.id === "spDl" || anchor.getAttribute("data-su-event") === "support-qr") {
        trackSupportQrDownload();
        return;
      }
      var href = anchor.getAttribute("href") || "";
      if (href.indexOf("play.google.com") !== -1) {
        trackPlayStoreClick(anchor.getAttribute("data-su-placement") || "play_store");
      }
    },
    true,
  );

  trackSalahLandingView();
})();
