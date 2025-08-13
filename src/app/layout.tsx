import type { Metadata } from 'next'
import { Inter, Noto_Sans_JP } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })
const notoSansJP = Noto_Sans_JP({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '広島お好み焼きガイド',
  description: '広島の本格お好み焼きを愛するすべての人に、最高の店舗情報をお届けするWebアプリケーション',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body className={notoSansJP.className}>
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <h1 className="text-2xl font-bold text-primary">
                  広島お好み焼きガイド
                </h1>
              </div>
              <nav className="hidden md:flex space-x-8">
                <a href="/" className="text-gray-700 hover:text-primary transition-colors">
                  ホーム
                </a>
                <a href="/restaurants" className="text-gray-700 hover:text-primary transition-colors">
                  店舗一覧
                </a>
                <a href="#" className="text-gray-700 hover:text-primary transition-colors">
                  エリア
                </a>
              </nav>
            </div>
          </div>
        </header>
        
        <main className="min-h-screen">
          {children}
        </main>
        
        <footer className="bg-gray-50 border-t">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center text-gray-600">
              <p>&copy; 2024 広島お好み焼きガイド. Made with ❤️ for Hiroshima Okonomiyaki lovers</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}