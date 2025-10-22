import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import DniScannerUI from './pages/DniScannerUI.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DniScannerUI />
  </StrictMode>,
)
