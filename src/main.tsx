import React, { lazy, Suspense } from 'react'
import ReactDOM from 'react-dom/client'
import ProjectPreview from './pages/ProjectPreview'
import './index.css'

const backendConfigured = Boolean(
  import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY,
)
const App = lazy(() => import('./App'))

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Suspense fallback={<p className="p-8 text-foreground">Loading UniVault Fusion…</p>}>
      {backendConfigured ? <App /> : <ProjectPreview />}
    </Suspense>
  </React.StrictMode>,
)
