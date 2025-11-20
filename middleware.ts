// 보호된 라우트 설정 - 간단한 버전
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  // 미들웨어는 기본적으로 통과시키고, 각 페이지에서 클라이언트 사이드로 체크
  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/subscribe/:path*', '/admin/:path*'],
}

