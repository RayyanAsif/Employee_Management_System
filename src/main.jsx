import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AuthData from './context/AuthData.jsx'

createRoot(document.getElementById('root')).render(
          <AuthData>
            <App />
          </AuthData>
)
