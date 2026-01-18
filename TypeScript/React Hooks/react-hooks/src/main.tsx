import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css';
import AppUseState from './AppUseState';
// import AppUseContext from './AppUseContext'
// import AppUseReducer from './AppUseReducer'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <AppUseContext /> */}
    {/* <AppUseReducer /> */}
    <AppUseState />
  </StrictMode>,
)
