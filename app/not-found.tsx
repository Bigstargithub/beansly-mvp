import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-coffee-50 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <div className="text-6xl font-bold text-coffee-700 mb-4">404</div>
        <h2 className="text-2xl font-bold text-coffee-900 mb-2">
          페이지를 찾을 수 없습니다
        </h2>
        <p className="text-coffee-600 mb-6">
          요청하신 페이지가 존재하지 않거나 이동되었습니다.
        </p>
        <Link href="/">
          <Button size="lg" className="w-full">
            홈으로 돌아가기
          </Button>
        </Link>
      </div>
    </div>
  )
}

