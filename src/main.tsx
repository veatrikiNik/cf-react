import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  //   to StrictMode χρησιμοποιείται για να εντοπιστούν όσα Components δεν είναι pure
  <StrictMode>
    <App />
  </StrictMode>,
)
