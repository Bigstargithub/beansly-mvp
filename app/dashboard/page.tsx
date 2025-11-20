'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { getCurrentProfile } from '@/lib/auth'
import { getMySubscriptions, getDeliveryHistory, updateMySubscriptionStatus } from '@/lib/database'
import { Subscription, DeliveryHistory } from '@/lib/types'

export default function DashboardPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([])
  const [deliveries, setDeliveries] = useState<DeliveryHistory[]>([])
  const [userName, setUserName] = useState('')

  useEffect(() => {
    loadDashboard()
  }, [])

  const loadDashboard = async () => {
    try {
      // 프로필 가져오기
      const { profile, error: profileError } = await getCurrentProfile()
      if (profileError || !profile) {
        router.push('/login')
        return
      }

      setUserName(profile.name)

      // 구독 정보 가져오기
      const { data: subs } = await getMySubscriptions(profile.id)
      if (subs) {
        setSubscriptions(subs)

        // 활성 구독이 있으면 배송 히스토리 가져오기
        const activeSub = subs.find(s => s.status === 'active' || s.status === 'pending' || s.status === 'paused')
        if (activeSub) {
          const { data: delivs } = await getDeliveryHistory(activeSub.id)
          if (delivs) setDeliveries(delivs)
        }
      }

      setLoading(false)
    } catch (error) {
      console.error('대시보드 로딩 오류:', error)
      setLoading(false)
    }
  }

  const handlePauseResume = async (subscriptionId: string, currentStatus: string) => {
    const newStatus = currentStatus === 'active' ? 'paused' : 'active'
    const { error } = await updateMySubscriptionStatus(subscriptionId, newStatus)
    
    if (error) {
      alert('상태 변경 중 오류가 발생했습니다.')
    } else {
      loadDashboard() // 새로고침
    }
  }

  const handleCancel = async (subscriptionId: string) => {
    if (!confirm('정말로 구독을 취소하시겠습니까?')) return
    
    const { error } = await updateMySubscriptionStatus(subscriptionId, 'cancelled')
    
    if (error) {
      alert('취소 중 오류가 발생했습니다.')
    } else {
      loadDashboard()
    }
  }

  const activeSubscription = subscriptions.find(s => s.status === 'active' || s.status === 'pending' || s.status === 'paused')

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
            안녕하세요, {userName}님! ☕
          </h1>

          {/* 구독 상태 */}
          {activeSubscription ? (
            <Card padding="lg" className="mb-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-2xl font-bold text-coffee-900">내 구독</h2>
                    <Badge status={activeSubscription.status} />
                  </div>
                  <p className="text-coffee-600 mb-4">
                    {activeSubscription.plan?.name || '비즐리 월간 구독'}
                  </p>
                  <div className="space-y-2 text-coffee-700">
                    <p><strong>배송지:</strong> {activeSubscription.delivery_address}</p>
                    {activeSubscription.delivery_note && (
                      <p><strong>배송 메모:</strong> {activeSubscription.delivery_note}</p>
                    )}
                    <p><strong>신청일:</strong> {new Date(activeSubscription.requested_at).toLocaleDateString('ko-KR')}</p>
                    {activeSubscription.approved_at && (
                      <p><strong>승인일:</strong> {new Date(activeSubscription.approved_at).toLocaleDateString('ko-KR')}</p>
                    )}
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  {activeSubscription.status === 'pending' && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-yellow-800">
                      관리자 승인 대기 중입니다
                    </div>
                  )}
                  {activeSubscription.status === 'active' && (
                    <>
                      <Button
                        onClick={() => handlePauseResume(activeSubscription.id, activeSubscription.status)}
                        variant="secondary"
                      >
                        일시정지
                      </Button>
                      <Button
                        onClick={() => handleCancel(activeSubscription.id)}
                        variant="danger"
                      >
                        구독 취소
                      </Button>
                    </>
                  )}
                  {activeSubscription.status === 'paused' && (
                    <>
                      <Button
                        onClick={() => handlePauseResume(activeSubscription.id, activeSubscription.status)}
                        variant="primary"
                      >
                        재개하기
                      </Button>
                      <Button
                        onClick={() => handleCancel(activeSubscription.id)}
                        variant="danger"
                      >
                        구독 취소
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </Card>
          ) : (
            <Card padding="lg" className="mb-8 text-center">
              <h2 className="text-xl font-bold text-coffee-900 mb-4">
                아직 활성 구독이 없습니다
              </h2>
              <p className="text-coffee-600 mb-6">
                매주 신선한 원두를 받아보세요!
              </p>
              <Link href="/subscribe">
                <Button size="lg">구독 신청하기</Button>
              </Link>
            </Card>
          )}

          {/* 배송 히스토리 */}
          {deliveries.length > 0 && (
            <Card padding="lg">
              <h2 className="text-xl font-bold text-coffee-900 mb-6">배송 히스토리</h2>
              <div className="space-y-4">
                {deliveries.map((delivery) => (
                  <div
                    key={delivery.id}
                    className="flex items-center justify-between border-b border-coffee-100 pb-4 last:border-0"
                  >
                    <div>
                      <p className="font-medium text-coffee-900">
                        {new Date(delivery.delivery_date).toLocaleDateString('ko-KR')}
                      </p>
                      {delivery.tracking_number && (
                        <p className="text-sm text-coffee-600">
                          송장번호: {delivery.tracking_number}
                        </p>
                      )}
                      {delivery.notes && (
                        <p className="text-sm text-coffee-600">{delivery.notes}</p>
                      )}
                    </div>
                    <Badge status={delivery.status} />
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

