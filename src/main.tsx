import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { ThemeProvider } from './app/ThemeProvider'
import './index.css'
import './styles/tokens.css'

createRoot(document.getElementById("root")!).render(<ThemeProvider><App /></ThemeProvider>);
