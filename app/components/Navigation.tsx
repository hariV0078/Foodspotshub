'use client'

import Link from 'next/link'
import { Home, Map, User, Bot } from 'lucide-react'
import { usePathname } from 'next/navigation'

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white shadow-md">
      <div className="container mx-auto px-4 py-3">
        <ul className="flex justify-around">
          <li>
            <Link href="/" className={`flex flex-col items-center ${pathname === '/' ? 'text-orange-500' : 'text-gray-600'}`}>
              <Home size={24} />
              <span className="text-xs mt-1">Feed</span>
            </Link>
          </li>
          <li>
            <Link href="/map" className={`flex flex-col items-center ${pathname === '/map' ? 'text-orange-500' : 'text-gray-600'}`}>
              <Map size={24} />
              <span className="text-xs mt-1">Map</span>
            </Link>
          </li>
          <li>
            <Link href="/ai-agent" className={`flex flex-col items-center ${pathname === '/ai-agent' ? 'text-orange-500' : 'text-gray-600'}`}>
              <Bot size={24} />
              <span className="text-xs mt-1">AI Agent</span>
            </Link>
          </li>
          <li>
            <Link href="/profile" className={`flex flex-col items-center ${pathname === '/profile' ? 'text-orange-500' : 'text-gray-600'}`}>
              <User size={24} />
              <span className="text-xs mt-1">Profile</span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

