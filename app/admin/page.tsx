'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { getSubscriptionStats, getAllSubscriptions } from '@/lib/database'
import { Subscription } from '@/lib/types'

export default function AdminDashboardPage() {
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    active: 0,
    paused: 0,
    cancelled: 0,
  })
  const [recentSubscriptions, setRecentSubscriptions] = useState<Subscription[]>([])

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      // 통계 가져오기
      const { data: statsData } = await getSubscriptionStats()
      if (statsData) setStats(statsData)

      // 최근 신청 목록 (pending 우선)
      const { data: subs } = await getAllSubscriptions()
      if (subs) {
        const sortedSubs = subs
          .sort((a, b) => {
            // pending이 먼저 오도록
            if (a.status === 'pending' && b.status !== 'pending') return -1
            if (a.status !== 'pending' && b.status === 'pending') return 1
            return new Date(b.requested_at).getTime() - new Date(a.requested_at).getTime()
          })
          .slice(0, 10) // 최근 10개만
        setRecentSubscriptions(sortedSubs)
      }

      setLoading(false)
    } catch (error) {
      console.error('데이터 로딩 오류:', error)
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-coffee-600 text-xl">로딩 중...</div>
        </main>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 bg-coffee-50 py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <h1 className="text-3xl font-bold text-coffee-900 mb-8">
            관리자 대시보드
          </h1>

          {/* 통계 요약 */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
            <Card>
              <div className="text-center">
                <div className="text-3xl font-bold text-coffee-900">{stats.total}</div>
                <div className="text-sm text-coffee-600 mt-1">총 구독</div>
              </div>
            </Card>
            <Card>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-600">{stats.pending}</div>
                <div className="text-sm text-coffee-600 mt-1">승인 대기</div>
              </div>
            </Card>
            <Card>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">{stats.active}</div>
                <div className="text-sm text-coffee-600 mt-1">활성</div>
              </div>
            </Card>
            <Card>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-600">{stats.paused}</div>
                <div className="text-sm text-coffee-600 mt-1">일시정지</div>
              </div>
            </Card>
            <Card>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-600">{stats.cancelled}</div>
                <div className="text-sm text-coffee-600 mt-1">취소됨</div>
              </div>
            </Card>
          </div>

          {/* 빠른 액션 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <Link href="/admin/subscriptions">
              <Card padding="lg" className="hover:shadow-lg transition-shadow cursor-pointer">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-coffee-900 mb-2">구독 관리</h3>
                    <p className="text-coffee-600">구독 신청 승인 및 상태 관리</p>
                  </div>
                  <svg className="w-8 h-8 text-coffee-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Card>
            </Link>

            <Link href="/admin/deliveries">
              <Card padding="lg" className="hover:shadow-lg transition-shadow cursor-pointer">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-coffee-900 mb-2">배송 관리</h3>
                    <p className="text-coffee-600">배송 예정 및 배송 기록 관리</p>
                  </div>
                  <svg className="w-8 h-8 text-coffee-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Card>
            </Link>
          </div>

          {/* 최근 구독 신청 */}
          <Card padding="lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-coffee-900">최근 구독 신청</h2>
              <Link href="/admin/subscriptions">
                <Button variant="outline" size="sm">전체 보기</Button>
              </Link>
            </div>

            {recentSubscriptions.length === 0 ? (
              <p className="text-coffee-600 text-center py-8">아직 구독 신청이 없습니다.</p>
            ) : (
              <div className="space-y-4">
                {recentSubscriptions.map((sub) => (
                  <div
                    key={sub.id}
                    className="flex items-center justify-between border-b border-coffee-100 pb-4 last:border-0"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <p className="font-medium text-coffee-900">
                          {sub.profile?.name || '사용자'}
                        </p>
                        <Badge status={sub.status} />
                      </div>
                      <p className="text-sm text-coffee-600">
                        {sub.profile?.email || ''}
                      </p>
                      <p className="text-sm text-coffee-600">
                        신청일: {new Date(sub.requested_at).toLocaleDateString('ko-KR')}
                      </p>
                    </div>
                    <Link href="/admin/subscriptions">
                      <Button size="sm">상세보기</Button>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}

