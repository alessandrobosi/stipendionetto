import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { infoLingua, linguaDaPath } from './i18n/lingue'
import { impostaLocale } from './lib/format'
import { paginaDaPath } from './lib/pagine'

const lingua = linguaDaPath(window.location.pathname)
impostaLocale(infoLingua(lingua).locale)

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App pagina={lingua === 'it' ? paginaDaPath(window.location.pathname) : { tipo: 'home' }} lingua={lingua} />
  </StrictMode>
)

// In produzione l'HTML è già prerenderizzato: lo idratiamo. In sviluppo partiamo da zero.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
