/**
 * Gestione Banner Consenso Cookie e Privacy - Amascalzon Pub
 * Conforme GDPR (Regolamento UE 2016/679) e Linee Guida Garante Privacy 10 Giugno 2021
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'amascalzon_cookie_consent';

  function getConsent() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  function setConsent(level) {
    try {
      const consentData = {
        level: level, // 'all' oppure 'necessary'
        timestamp: new Date().toISOString()
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(consentData));

      // Notifica globale per eventuali script terzi / listener
      window.dispatchEvent(new CustomEvent('cookieConsentChanged', { detail: consentData }));
    } catch (e) {
      console.warn('Impossibile salvare il consenso cookie:', e);
    }
  }

  function createCookieBanner() {
    let banner = document.getElementById('amascalzon-cookie-banner');
    if (banner) return banner;

    banner = document.createElement('div');
    banner.id = 'amascalzon-cookie-banner';
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-modal', 'false');
    banner.setAttribute('aria-live', 'polite');
    banner.setAttribute('aria-label', 'Informativa e Consenso Cookie');

    banner.innerHTML = `
      <div class="cookie-banner-container">
        <!-- Pulsante di chiusura rapida X (conforme Garante: chiusura equivale a proseguire con soli cookie tecnici) -->
        <button type="button" class="btn-cookie-close" id="btn-cookie-close" aria-label="Chiudi e continua solo con i cookie tecnici">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div class="cookie-banner-content">
          <div class="cookie-icon-wrapper" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"></path>
              <path d="M8.5 8.5v.01"></path>
              <path d="M7 13v.01"></path>
              <path d="M11 16v.01"></path>
              <path d="M16 13v.01"></path>
            </svg>
          </div>
          <div class="cookie-text">
            <h4 class="cookie-title">Informativa su Cookie &amp; Privacy</h4>
            <p class="cookie-desc">
              Utilizziamo cookie tecnici e strumenti analoghi necessari al corretto funzionamento del sito (es. gestione carrello asporto e preferenze). Con il tuo consenso, utilizziamo risorse per migliorare l'esperienza di navigazione. Puoi accettare tutti i cookie, rifiutarli continuando con i soli necessari, oppure consultare la nostra <a href="privacy-cookie-policy.html" class="cookie-policy-link">Cookie &amp; Privacy Policy</a>.
            </p>
          </div>
        </div>

        <div class="cookie-actions">
          <button type="button" class="btn-cookie btn-cookie-secondary" id="btn-cookie-necessary">Rifiuta / Solo Necessari</button>
          <button type="button" class="btn-cookie btn-cookie-primary" id="btn-cookie-accept">Accetta Tutti</button>
        </div>
      </div>
    `;

    document.body.appendChild(banner);

    // Event Listeners
    const btnAccept = document.getElementById('btn-cookie-accept');
    const btnNecessary = document.getElementById('btn-cookie-necessary');
    const btnClose = document.getElementById('btn-cookie-close');

    if (btnAccept) {
      btnAccept.addEventListener('click', function () {
        setConsent('all');
        hideBanner();
      });
    }

    if (btnNecessary) {
      btnNecessary.addEventListener('click', function () {
        setConsent('necessary');
        hideBanner();
      });
    }

    if (btnClose) {
      btnClose.addEventListener('click', function () {
        setConsent('necessary');
        hideBanner();
      });
    }

    return banner;
  }

  function showBanner() {
    const banner = createCookieBanner();
    // Forza reflow per garantire l'animazione CSS
    void banner.offsetWidth;
    requestAnimationFrame(() => {
      banner.classList.add('is-visible');
    });
  }

  function hideBanner() {
    const banner = document.getElementById('amascalzon-cookie-banner');
    if (banner) {
      banner.classList.remove('is-visible');
      setTimeout(() => {
        if (banner && banner.parentNode) {
          banner.parentNode.removeChild(banner);
        }
      }, 350);
    }
  }

  // Funzione pubblica accessibile ovunque (Footer, Privacy Policy, ecc.)
  window.openCookieSettings = function () {
    showBanner();
  };

  // Inizializzazione al caricamento del DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    const consent = getConsent();
    if (!consent) {
      // Nessuna preferenza salvata: mostra il banner
      showBanner();
    }
  }
})();
