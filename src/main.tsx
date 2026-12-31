import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { makeGrain } from './lib/grain'

makeGrain()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
