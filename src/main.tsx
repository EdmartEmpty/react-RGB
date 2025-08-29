import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
 
 
import FormColor from "./components/FormColor/FormColor.tsx";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FormColor/>
  </StrictMode>,
)
