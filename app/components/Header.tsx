import Link from 'next/link'
import { Home, Bell, Mail, User, Search } from 'lucide-react'

export default function Header() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-blue-500">
          FoodSpot
        </Link>
        <nav>
          <ul className="flex space-x-6">
            <li>
              <Link href="/" className="text-gray-700 hover:text-blue-500">
                <Home size={24} />
              </Link>
            </li>
            <li>
              <Link href="/explore" className="text-gray-700 hover:text-blue-500">
                <Search size={24} />
              </Link>
            </li>
            <li>
              <Link href="/notifications" className="text-gray-700 hover:text-blue-500">
                <Bell size={24} />
              </Link>
            </li>
            <li>
              <Link href="/messages" className="text-gray-700 hover:text-blue-500">
                <Mail size={24} />
              </Link>
            </li>
            <li>
              <Link href="/profile" className="text-gray-700 hover:text-blue-500">
                <User size={24} />
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

