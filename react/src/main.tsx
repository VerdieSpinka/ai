import { SocketProvider } from '@/contexts/socket'
import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { PostHogProvider } from 'posthog-js/react'
import '@/assets/style/index.css'
import '@/assets/style/globals.css'
import { ThemeProvider } from 'next-themes'

const options = {
  api_host: import.meta.env.VITE_PUBLIC_POSTHOG_HOST,
}

const rootElement = document.getElementById('root')!
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <StrictMode>
      <PostHogProvider apiKey={import.meta.env.VITE_PUBLIC_POSTHOG_KEY} options={options}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <SocketProvider>
            <App />
          </SocketProvider>
        </ThemeProvider>
      </PostHogProvider>
    </StrictMode>
  )
}
