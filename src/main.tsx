import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { paginaDaPath } from './lib/pagine'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App pagina={paginaDaPath(window.location.pathname)} />
  </StrictMode>
)

// In produzione l'HTML è già prerenderizzato: lo idratiamo. In sviluppo partiamo da zero.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
