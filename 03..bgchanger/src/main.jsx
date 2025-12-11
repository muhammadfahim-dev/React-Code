import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ColorChanger from './Colors/Color.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ColorChanger />
  </StrictMode>,
)
