import './globals.css'
import { Inter } from 'next/font/google'
import Header from './components/Header'
import Navigation from './components/Navigation'
import { FirebaseProvider } from './context/FirebaseContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'FoodSpot Social',
  description: 'Discover and share great food spots',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <FirebaseProvider>
          <Header />
          <main className="container mx-auto px-4 pb-8 mb-20">
            {children}
          </main>
          <Navigation />
        </FirebaseProvider>
      </body>
    </html>
  )
}

