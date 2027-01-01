# StipendioNetto

Calcolatore dello **stipendio netto 2027** (con il 2026 selezionabile) per lavoratori dipendenti in Italia, pensato per la Gen Z: UI dark neon, risultato in tempo reale, zero pubblicità.

## Funzioni

- **Lordo → Netto**: dalla RAL al netto mensile e annuo.
- **Netto → Lordo**: dal netto desiderato alla RAL da chiedere al colloquio.
- **Dettaglio**: grafico a ciambella (netto, INPS, IRPEF, addizionali) e calcolo passo passo.
- **Vibe check**: paga oraria e giornaliera, Tax Freedom Day, netto in caffè, spritz, pizze e streaming.
- **Tabella RAL** da 15.000 a 100.000 € con le impostazioni scelte (clic su una riga per caricarla).
- **FAQ** con dati strutturati `FAQPage`.
- **Link condivisibili**: RAL, mensilità, regione e modalità restano nell'URL (`?ral=30000&m=13&reg=lombardia`).
- **Mobile**: barra fissa col risultato quando la card non è visibile.

## Comandi

```bash
npm install
npm run dev       # sviluppo su http://localhost:5173
npm test          # test del motore di calcolo (Vitest)
npm run build     # build + prerender HTML in dist/
npm run preview   # anteprima della build
```

## Struttura

| Percorso | Contenuto |
|---|---|
| `src/lib/stipendio.ts` | Motore di calcolo: IRPEF, INPS, detrazioni, cuneo, trattamento integrativo, calcolo inverso |
| `src/lib/regioni.ts` | Aliquote delle addizionali regionali |
| `src/lib/urlState.ts` | Lettura e scrittura dei parametri nell'URL |
| `src/content/faq.ts` | Testi delle FAQ (le cifre di esempio sono calcolate dal motore) |
| `src/components/` | Componenti dell'interfaccia |
| `src/i18n/` | Lingue: `it.tsx` è il riferimento (tipo `Testi`), `en.tsx`, `es.tsx`, `de.tsx` le traduzioni; `lingue.ts` gli URL per lingua |
| `src/entry-server.tsx`, `scripts/prerender.mjs` | Prerender dell'HTML in build, per SEO e crawler AI |
| `public/` | `robots.txt`, `sitemap.xml`, `llms.txt`, favicon |

## SEO e GEO

- Title, description, Open Graph e schema `WebApplication` in `index.html`; schema `FAQPage` aggiunto in build.
- L'HTML è prerenderizzato: anche i crawler che non eseguono JavaScript (molti bot AI) leggono tutti i contenuti.
- `llms.txt` riassume regole e pagine per i motori generativi, con le tabelle complete netto per RAL e RAL per netto.
- **Pagine programmatiche** (`src/lib/pagine.ts`, `src/components/PagineSeo.tsx`): `/stipendio-netto/{RAL}` (ogni 1.000 € da 10.000 a 100.000, poi ogni 5.000 € fino a 200.000) e `/ral-per-netto/{netto}` (ogni 100 € da 1.000 a 5.000), più gli indici `/stipendio-netto/` e `/ral-per-netto/`. Ognuna ha title, description, canonical e JSON-LD propri (FAQPage, BreadcrumbList, WebPage) e una risposta diretta in apertura.
- **Classifica per regione e metodo** (`src/lib/classifica.ts`, `src/components/PagineRiferimento.tsx`): `/stipendio-netto-per-regione/` (anche in inglese, `/en/net-salary-by-region/`) con CSV scaricabile in `/dati/`, e `/metodo/` con fonti e limiti, collegata da ogni risultato. `DATA_VERIFICA` si aggiorna a mano, solo dopo aver riletto le fonti ufficiali.
- **2027 e guide** (`src/lib/guide.ts`, `src/components/PagineGuide.tsx`): `/stipendio-netto-2027/`, `/guide/` e le guide sugli aumenti (`/guide/aumento-{importo}-euro-lordi-netto`), i confronti tra due RAL (`/guide/{a}-o-{b}-euro-ral-differenza-netto`) e "13 o 14 mensilità". Il calcolatore ha la scelta dell'anno (`?a=2027`). Le pagine per RAL non sono duplicate per il 2027, perché fino a circa 55.100 € i numeri sono identici.
- **Passaggio al 2027**: fatto il 1/1/2027 (`ANNO = 2027`, L. 242/2026). Mancano soglia INPS (circolare di solito a fine gennaio) e addizionali regionali (tabelle MEF, dopo il 15/2/2027): quando escono rendere per anno `INPS.sogliaAggiuntiva` e `regioni.ts`, così il calcolo 2026 resta corretto, e togliere `NOTA_DATI_2026` e le altre frasi "soglia 2026" e "tabelle 2026".
- **Pagine indicizzate** (`src/lib/indicizzate.ts`): il 30/12/2026 Google aveva scartato 230 pagine su 279 perché quasi uguali tra loro. In sitemap ci sono solo gli importi più cercati; le altre pagine per RAL e netto restano online con `noindex, follow` e non ricevono link interni. Per riaprirne una si aggiunge l'importo all'elenco.
- **Contesto per RAL** (`src/lib/contestoRal.ts`): confronto con gli stipendi italiani (JobPricing, da aggiornare a ogni nuova edizione), regole che contano in quella fascia, casi particolari.
- `scripts/prerender.mjs` genera un file HTML per pagina, `sitemap.xml` e `404.html`. `lastmod` e `dateModified` usano `DATA_CONTENUTI` (`src/lib/sito.ts`), da aggiornare a mano quando i contenuti cambiano davvero (per esempio al passaggio di `ANNO`).
- **Lingue**: la home è tradotta in inglese, spagnolo e tedesco sotto `/en/`, `/es/`, `/de/`, per stranieri che lavorano in Italia (il calcolo resta quello del fisco italiano, e la pagina lo dice). Lingua solo da URL, niente cookie; `hreflang` tra le quattro home (x-default = italiano) anche nella sitemap. Le pagine per RAL (e il loro indice) esistono anche in inglese: `/en/net-salary/{RAL}` e `/en/net-salary/` (`src/lib/pagineEn.ts`, `src/components/PagineEn.tsx`), collegate con `hreflang` alle pagine italiane. Le pagine netto → lordo e l'informativa privacy restano in italiano. Per cambiare un testo: stessa chiave in tutti e quattro i file di `src/i18n/` (TypeScript segnala le chiavi mancanti).
- `robots.txt` consente esplicitamente i crawler AI (GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, Google-Extended...). La chiave IndexNow è in `public/a6c6cccabdaa4f4ac65a8b2dddbeb53a.txt`.

## Da fare prima del lancio

- [ ] Scegliere il dominio definitivo e cambiare `VITE_SITE_URL` in `.env` (aggiorna da solo canonical, Open Graph, JSON-LD, `sitemap.xml`, `robots.txt` e `llms.txt`).
- [ ] **Verificare le aliquote**: IRPEF 2026 (33% nel secondo scaglione), soglia INPS 2026 per l'1% aggiuntivo (stimata a 56.224 €) e addizionali regionali in `src/lib/regioni.ts` (valori indicativi, da confrontare con le tabelle del Dipartimento Finanze).
- [x] Immagine Open Graph 1200×630 in `public/og-image.png` (sorgente: `scripts/og/og-image.html`).
- [ ] Self-hosting dei font (oggi da Google Fonts) per privacy e velocità.
- [ ] Analytics rispettosi della privacy (es. Plausible) e banner cookie se necessario.

## Limiti del calcolo

È una stima per un lavoratore dipendente con un solo reddito. Non considera CCNL specifici, conguagli, oneri deducibili/detraibili, altri redditi, né le agevolazioni regionali particolari (es. detrazioni specifiche di alcune province autonome).
