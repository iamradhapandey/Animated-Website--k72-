import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import Stairs from './components/common/ Stairs.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Stairs />
  <App/>
  
  </BrowserRouter>
  
)
