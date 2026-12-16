import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { ErrorBoundary, PageFallback } from './components/layout/ErrorBoundary'
import './styles/index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary name="App" fallback={<PageFallback />}>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)
