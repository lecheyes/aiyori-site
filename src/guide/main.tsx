import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { I18nProvider } from '../i18n'
import Guide from './Guide'
import '../styles/index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider meta="guide.meta">
      <Guide />
    </I18nProvider>
  </StrictMode>,
)
