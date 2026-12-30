import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { trackSelection } from './utils/tracking'

const root = document.getElementById('root')!
const slug = root.dataset.page ?? location.pathname.split('/')[1]
const app = (
  <StrictMode>
    <App slug={slug} />
  </StrictMode>
)
document.addEventListener('click', trackSelection)
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
