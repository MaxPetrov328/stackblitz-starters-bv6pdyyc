import '../styles/globals.css'
import { useEffect } from 'react'

export default function App({ Component, pageProps }) {
  useEffect(() => {
    // Optional: set dark theme class for tailwind dark mode support
    document.documentElement.classList.add('dark')
  }, [])

  return <Component {...pageProps} />
}