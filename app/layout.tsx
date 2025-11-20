import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '비즐리 - 커피 원두 정기 구독 서비스',
  description: '매주 엄선된 신선한 원두를 배송받으세요. 집에서도 카페 같은 커피를 즐기세요.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

