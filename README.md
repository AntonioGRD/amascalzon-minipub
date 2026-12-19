# AMASCALZON – Burger House, Pub & Franchising 🍔🍺

Sito web ufficiale e portale interattivo per **AMASCALZON** (Sant'Antonio Abate, NA) — Hamburgeria gourmet artigianale, prenotazione tavoli, asporto rapido e format franchising ad alta redditività senza canna fumaria.

---

## ✨ Funzionalità Principali

- **🍔 Menù Digitale Interattivo**:
  - Catalogo completo con panini d'autore, burger classici, pizze, sfizi e bevande.
  - Personalizzazione ingredienti in tempo reale (rimozioni ed extra a pagamento con ricalcolo immediato del prezzo).
  - Indicazione trasparente di allergeni, valori nutrizionali/calorie e descrizioni dettagliate.
- **📅 Prenotazione Tavoli Online**:
  - Modulo dedicato con scelta intuitiva di data, fascia oraria, numero di persone e richieste particolari.
- **🛒 Asporto & Checkout WhatsApp**:
  - Carrello dinamico per ordini take-away con riepilogo automatico formattato e invio diretto via WhatsApp al locale.
- **🤝 Portale Franchising Mini Pub**:
  - Tabella comparativa dei vantaggi operativi (*Paninoteca Tradizionale* vs *Mini Pub AMASCALZON*).
  - Presentazione del modello di business a servizio rapido (20 secondi, zero canna fumaria).
  - Modulo di candidatura integrato.
- **🛡️ Conformità Privacy & Cookie (GDPR)**:
  - Banner cookie interattivo con consenso granulare (Tecnici/Necessari, Analitici, Marketing/Social).
  - Salvataggio delle preferenze in `localStorage` e possibilità di modifica in qualsiasi momento dal footer.
  - Pagina legale completa dedicata: [`privacy-cookie-policy.html`](file:///e:/Amascalzon%20sito%20Web/privacy-cookie-policy.html).
- **🚀 SEO Avanzata & PWA Ready**:
  - Dati strutturati Schema.org (`Restaurant` / `LocalBusiness`) in formato JSON-LD.
  - Tag Open Graph e Twitter Card completi per la condivisione social.
  - `site.webmanifest` e set completo di icone per installazione come app (PWA) e visualizzazione ottimale su Google SERP e dispositivi mobili (iOS/Android).

---

## 📁 Struttura del Progetto

```
├── index.html                     # Landing page principale (SPA con viste Menu, Prenotazioni, Franchising, Contatti)
├── privacy-cookie-policy.html     # Informativa legale Privacy e Cookie Policy conforme GDPR
├── site.webmanifest               # Configurazione Progressive Web App (icone, tema e nome app)
├── favicon.ico                    # Favicon multipiattaforma
├── README.md                      # Documentazione del progetto
└── assets/
    ├── css/
    │   └── main.css               # Stili CSS personalizzati (Dark theme, glassmorphism, responsive design)
    ├── js/
    │   ├── menu-data.js           # Database catalogo prodotti, categorie, ingredienti ed allergeni
    │   ├── booking.js             # Gestione prenotazioni tavoli e logica carrello / ordini
    │   ├── cookie-banner.js       # Gestione banner cookie e preferenze utente (GDPR)
    │   └── main.js                # Routing SPA, navigazione mobile, animazioni e gestione form
    └── images/                    # Asset grafici (loghi, foto piatti, interni locale, icone PWA)
```

---

## 🛠️ Tecnologie Utilizzate

- **HTML5 Semantico** & **CSS3 Moderno** (Flexbox, Grid, Variabili CSS, Animazioni fluide e Glassmorphism).
- **JavaScript Moderno (ES6+)** modulare senza dipendenze o framework esterni pesanti.
- **Google Fonts**: *Montserrat* per i titoli & *Plus Jakarta Sans* per il testo.
- **Iconografia Vettoriale (SVG)** ultra-leggera e nitida su tutti i display retina.

---

## 🚀 Avvio Locale

1. Clona o scarica la cartella del progetto:
   ```bash
   git clone https://github.com/AntonioGRD/amascalzon-minipub.git
   ```
2. Apri `index.html` in qualsiasi browser oppure avvia un server locale (es. estensione *Live Server* su VS Code, `npx serve .`, o `python -m http.server`).

---

## 📍 Informazioni sul Locale

- **Ragione Sociale**: Amascalzon.com S.R.L.S.
- **P.IVA**: 08465231218
- **Indirizzo**: Via Stabia 210, 80057 Sant'Antonio Abate (NA)
- **Telefono**: +39 351 592 8003
- **WhatsApp**: +39 329 327 2738
- **Social**: [Instagram (@amascalzonburgerhouse)](https://www.instagram.com/amascalzonburgerhouse/) | [TikTok (@amascalzonburgerhouse)](https://www.tiktok.com/@amascalzonburgerhouse)

---

## 👨‍💻 Sviluppo & Crediti

Progettato e sviluppato da [Dev. Antonio Giordano](https://www.linkedin.com/in/antonio-giordano-285a5a39b/).

© 2026 **AMASCALZON**. Tutti i diritti riservati.
