
const GA_MEASUREMENT_ID = "G-11HM1QCT1J";

(function () {
  const STORAGE_KEY = "service_shop_cookie_consent";

  function leggiConsenso() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY));
    } catch {
      return null;
    }
  }

  // Google Analytics viene caricato solo con consenso statistico.
  function caricaGoogleAnalytics() {
    if (!GA_MEASUREMENT_ID || window.googleAnalyticsCaricato) return;

    window.googleAnalyticsCaricato = true;

    const script = document.createElement("script");
    script.async = true;
    script.src =
      "https://www.googletagmanager.com/gtag/js?id=" +
      encodeURIComponent(GA_MEASUREMENT_ID);

    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];

    function gtag() {
      window.dataLayer.push(arguments);
    }

    window.gtag = gtag;

    gtag("js", new Date());
    gtag("config", GA_MEASUREMENT_ID);
  }
function eliminaCookieGoogleAnalytics() {
  const nomi = ["_ga", "_gid", "_gat"];

  nomi.forEach(nome => {
    document.cookie =
nome + "=; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.serviceshop685.github.io; SameSite=Lax";  });

  document.cookie.split(";").forEach(cookie => {
    const nome = cookie.split("=")[0].trim();

    if (nome.startsWith("_ga")) {
      document.cookie =
        nome + "=; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.serviceshop685.github.io; SameSite=Lax";
    }
  });
}
  function salvaConsenso(consenso) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      necessario: true,
      analytics: consenso.analytics,
      marketing: consenso.marketing,
      data: new Date().toISOString()
    }));
if (consenso.analytics !== true) {
  eliminaCookieGoogleAnalytics();
}
    location.reload();
  }

  function mostraBanner() {
    if (document.getElementById("cookie-banner")) return;

    const banner = document.createElement("div");
    banner.id = "cookie-banner";

    banner.innerHTML = `
      <div style="max-width:650px;margin:auto;">
        <h3 style="margin-top:0;color:#153e32;">La tua privacy conta 💚</h3>
        <p style="line-height:1.5;">
          Utilizziamo cookie tecnici necessari al funzionamento del sito.
          Con il tuo consenso possiamo utilizzare Google Analytics e Meta Pixel
          per statistiche e pubblicità.
        </p>

        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button id="cookie-accept">Accetta tutti</button>
          <button id="cookie-reject">Rifiuta</button>
          <button id="cookie-custom">Personalizza</button>
        </div>

        <div id="cookie-options" style="display:none;margin-top:15px;">
          <label style="display:block;margin:10px 0;">
            <input type="checkbox" checked disabled>
            Cookie tecnici necessari
          </label>
          <label style="display:block;margin:10px 0;">
            <input type="checkbox" id="cookie-analytics">
            Cookie statistici (Google Analytics)
          </label>
          <label style="display:block;margin:10px 0;">
            <input type="checkbox" id="cookie-marketing">
            Cookie marketing (Meta Pixel)
          </label>
          <button id="cookie-save">Salva preferenze</button>
        </div>

        <p style="font-size:12px;margin-bottom:0;">
          Puoi modificare le preferenze in qualsiasi momento.
        </p>
      </div>
    `;

    banner.style.cssText = `
      position:fixed;
      z-index:99999;
      bottom:0;
      left:0;
      width:100%;
      background:white;
      color:#20352d;
      padding:20px;
      box-shadow:0 -4px 20px rgba(0,0,0,.2);
      font-family:Arial,sans-serif;
    `;

    document.body.appendChild(banner);

    banner.querySelectorAll("button").forEach(button => {
      button.style.cssText = `
        padding:12px 15px;
        border:0;
        border-radius:8px;
        background:#153e32;
        color:white;
        font-weight:bold;
        cursor:pointer;
      `;
    });

    document.getElementById("cookie-accept").onclick = () =>
      salvaConsenso({ analytics: true, marketing: true });

    document.getElementById("cookie-reject").onclick = () =>
      salvaConsenso({ analytics: false, marketing: false });

    document.getElementById("cookie-custom").onclick = () => {
      document.getElementById("cookie-options").style.display = "block";
    };

    document.getElementById("cookie-save").onclick = () =>
      salvaConsenso({
        analytics: document.getElementById("cookie-analytics").checked,
        marketing: document.getElementById("cookie-marketing").checked
      });
  }

  function creaPulsantePreferenze() {
    if (document.getElementById("cookie-preferences")) return;

    const button = document.createElement("button");
    button.id = "cookie-preferences";
    button.textContent = "Preferenze cookie";
    button.style.cssText = `
      position:fixed;
      bottom:12px;
      left:12px;
      z-index:99998;
      padding:10px;
      border:0;
      border-radius:8px;
      background:#153e32;
      color:white;
      cursor:pointer;
    `;

    button.onclick = () => {
      localStorage.removeItem(STORAGE_KEY);
      location.reload();
    };

    document.body.appendChild(button);
  }

  const consenso = leggiConsenso();

  if (!consenso) {
    mostraBanner();
  } else {
    creaPulsantePreferenze();

    if (consenso.analytics === true) {
      caricaGoogleAnalytics();
    }
  }

  window.SERVICE_SHOP_COOKIE = {
    getConsent: leggiConsenso
  };
})();
