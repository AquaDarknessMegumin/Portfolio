import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { watchFrames } from './lib/lite'
import { makeGrain } from './lib/grain'
import { drawScreens } from './lib/screens'
import { warmUp } from './lib/warmup'

makeGrain()
drawScreens()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

watchFrames()
warmUp()
