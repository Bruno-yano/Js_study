import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import MyApp from './tutorial1.jsx'
import Profile from './tutorial2.jsx'
import ShoppingList from './tutorial3.jsx'
import MyApp2 from './tutorial4.jsx'
import MyApp3 from './tutorial5.jsx'
import './test.css'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MyApp3 />
  </StrictMode>,
)
