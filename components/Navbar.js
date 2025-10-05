import Link from 'next/link'
import { Moon, Sun } from 'lucide-react'
import { useState } from 'react'

export default function Navbar(){
  const [theme, setTheme] = useState('dark')
  const toggle = () => {
    const html = document.documentElement
    if(theme === 'dark'){
      html.classList.remove('dark')
      setTheme('light')
    } else {
      html.classList.add('dark')
      setTheme('dark')
    }
  }

  return (
    <header className="w-full py-6 border-b border-white/6">
      <div className="container flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-neuro-600 to-neuro-500 rounded-full flex items-center justify-center shadow-lg">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2v20" stroke="#021124" strokeWidth="1.5"/><circle cx="12" cy="12" r="3" fill="#021124"/></svg>
            </div>
            <div>
              <div className="text-lg font-bold">NeuroShield</div>
              <div className="text-xs text-neuro-100/80 -mt-1">AI + Human Cyber Defense</div>
            </div>
          </a>
        </Link>

        <nav className="flex items-center gap-6">
          <Link href="#features"><a className="text-sm text-muted hover:text-white/90">Features</a></Link>
          <Link href="#how"><a className="text-sm text-muted hover:text-white/90">How it works</a></Link>
          <Link href="#pricing"><a className="text-sm text-muted hover:text-white/90">Pricing</a></Link>
          <button onClick={toggle} className="p-2 rounded-md bg-white/3">
            {theme === 'dark' ? <Sun size={16}/> : <Moon size={16}/>}
          </button>
          <a href="#cta" className="ml-2 inline-block px-4 py-2 bg-gradient-to-r from-neuro-600 to-neuro-500 rounded-md font-medium text-black">Get Early Access</a>
        </nav>
      </div>
    </header>
  )
}