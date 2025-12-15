import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import SimpleQRGenerator from './SimpleQRGenerator.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SimpleQRGenerator />
  </StrictMode>,
)
