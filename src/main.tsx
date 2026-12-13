import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { infoLingua, linguaDaPath } from './i18n/lingue'
import { impostaLocale } from './lib/format'
import { paginaDaPath, type Pagina } from './lib/pagine'
import { paginaEnDaPath } from './lib/pagineEn'
import { avviaTracciamentoClic } from './lib/tracciamento'

const lingua = linguaDaPath(window.location.pathname)
impostaLocale(infoLingua(lingua).locale)

const path = window.location.pathname
const pagina: Pagina = lingua === 'it' ? paginaDaPath(path) : lingua === 'en' ? paginaEnDaPath(path) : { tipo: 'home' }

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App pagina={pagina} lingua={lingua} />
  </StrictMode>
)

// In produzione l'HTML è già prerenderizzato: lo idratiamo. In sviluppo partiamo da zero.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)

// Contatore dei clic senza cookie (vedi src/lib/tracciamento.ts)
avviaTracciamentoClic()
