'use client'

import { useEffect, useState } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Table, TableHead, TableBody, TableRow, TableHeader, TableCell } from '@/components/ui/Table'
import { Modal } from '@/components/ui/Modal'
import { getAllSubscriptions, updateSubscriptionStatus, getDeliveryHistory } from '@/lib/database'
import { Subscription, SubscriptionStatus, DeliveryHistory } from '@/lib/types'

export default function AdminSubscriptionsPage() {
  const [loading, setLoading] = useState(true)
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([])
  const [filterStatus, setFilterStatus] = useState<SubscriptionStatus | 'all'>('all')
  const [selectedSub, setSelectedSub] = useState<Subscription | null>(null)
  const [deliveries, setDeliveries] = useState<DeliveryHistory[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    loadSubscriptions()
  }, [filterStatus])

  const loadSubscriptions = async () => {
    setLoading(true)
    try {
      const filter = filterStatus === 'all' ? undefined : filterStatus
      const { data } = await getAllSubscriptions(filter)
      if (data) setSubscriptions(data)
    } catch (error) {
      console.error('구독 로딩 오류:', error)
    }
    setLoading(false)
  }

  const handleStatusChange = async (subscriptionId: string, newStatus: SubscriptionStatus) => {
    const confirmMsg = {
      active: '이 구독을 승인하시겠습니까?',
      paused: '이 구독을 일시정지하시겠습니까?',
      cancelled: '이 구독을 취소하시겠습니까?',
      pending: '이 구독을 대기 상태로 변경하시겠습니까?',
    }

    if (!confirm(confirmMsg[newStatus])) return

    const { error } = await updateSubscriptionStatus(subscriptionId, newStatus)
    
    if (error) {
      alert('상태 변경 중 오류가 발생했습니다.')
    } else {
      loadSubscriptions()
      if (selectedSub?.id === subscriptionId) {
        setIsModalOpen(false)
      }
    }
  }

  const openDetailModal = async (sub: Subscription) => {
    setSelectedSub(sub)
    
    // 배송 히스토리 가져오기
    const { data } = await getDeliveryHistory(sub.id)
    if (data) setDeliveries(data)
    
    setIsModalOpen(true)
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 bg-coffee-50 py-12">
        <div className="container mx-auto px-4 max-w-7xl">
          <h1 className="text-3xl font-bold text-coffee-900 mb-8">
            구독 관리
          </h1>

          {/* 필터 */}
          <Card padding="md" className="mb-6">
            <div className="flex flex-wrap gap-2">
              <Button
                variant={filterStatus === 'all' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setFilterStatus('all')}
              >
                전체
              </Button>
              <Button
                variant={filterStatus === 'pending' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setFilterStatus('pending')}
              >
                승인 대기
              </Button>
              <Button
                variant={filterStatus === 'active' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setFilterStatus('active')}
              >
                활성
              </Button>
              <Button
                variant={filterStatus === 'paused' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setFilterStatus('paused')}
              >
                일시정지
              </Button>
              <Button
                variant={filterStatus === 'cancelled' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setFilterStatus('cancelled')}
              >
                취소됨
              </Button>
            </div>
          </Card>

          {/* 구독 목록 */}
          <Card>
            {loading ? (
              <div className="text-center py-12 text-coffee-600">로딩 중...</div>
            ) : subscriptions.length === 0 ? (
              <div className="text-center py-12 text-coffee-600">
                구독 신청이 없습니다.
              </div>
            ) : (
              <Table>
                <TableHead>
                  <TableRow>
                    <TableHeader>사용자</TableHeader>
                    <TableHeader>이메일</TableHeader>
                    <TableHeader>플랜</TableHeader>
                    <TableHeader>상태</TableHeader>
                    <TableHeader>신청일</TableHeader>
                    <TableHeader>액션</TableHeader>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {subscriptions.map((sub) => (
                    <TableRow key={sub.id}>
                      <TableCell>{sub.profile?.name || '알 수 없음'}</TableCell>
                      <TableCell>{sub.profile?.email || ''}</TableCell>
                      <TableCell>{sub.plan?.name || '비즐리 월간 구독'}</TableCell>
                      <TableCell>
                        <Badge status={sub.status} />
                      </TableCell>
                      <TableCell>
                        {new Date(sub.requested_at).toLocaleDateString('ko-KR')}
                      </TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openDetailModal(sub)}
                        >
                          상세
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </Card>
        </div>
      </main>

      {/* 상세 정보 모달 */}
      {selectedSub && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="구독 상세 정보"
          size="lg"
        >
          <div className="space-y-6">
            {/* 사용자 정보 */}
            <div>
              <h3 className="text-lg font-semibold text-coffee-900 mb-3">사용자 정보</h3>
              <div className="space-y-2 text-coffee-700">
                <p><strong>이름:</strong> {selectedSub.profile?.name}</p>
                <p><strong>이메일:</strong> {selectedSub.profile?.email}</p>
                <p><strong>전화번호:</strong> {selectedSub.profile?.phone || '미등록'}</p>
              </div>
            </div>

            {/* 구독 정보 */}
            <div>
              <h3 className="text-lg font-semibold text-coffee-900 mb-3">구독 정보</h3>
              <div className="space-y-2 text-coffee-700">
                <p><strong>플랜:</strong> {selectedSub.plan?.name}</p>
                <p><strong>상태:</strong> <Badge status={selectedSub.status} /></p>
                <p><strong>신청일:</strong> {new Date(selectedSub.requested_at).toLocaleDateString('ko-KR')}</p>
                {selectedSub.approved_at && (
                  <p><strong>승인일:</strong> {new Date(selectedSub.approved_at).toLocaleDateString('ko-KR')}</p>
                )}
              </div>
            </div>

            {/* 배송 정보 */}
            <div>
              <h3 className="text-lg font-semibold text-coffee-900 mb-3">배송 정보</h3>
              <div className="space-y-2 text-coffee-700">
                <p><strong>배송지:</strong> {selectedSub.delivery_address}</p>
                {selectedSub.delivery_note && (
                  <p><strong>배송 메모:</strong> {selectedSub.delivery_note}</p>
                )}
              </div>
            </div>

            {/* 배송 히스토리 */}
            {deliveries.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-coffee-900 mb-3">배송 히스토리</h3>
                <div className="space-y-2">
                  {deliveries.map((delivery) => (
                    <div key={delivery.id} className="flex items-center justify-between border-b border-coffee-100 pb-2">
                      <div>
                        <p className="text-coffee-900">
                          {new Date(delivery.delivery_date).toLocaleDateString('ko-KR')}
                        </p>
                        {delivery.tracking_number && (
                          <p className="text-sm text-coffee-600">송장: {delivery.tracking_number}</p>
                        )}
                      </div>
                      <Badge status={delivery.status} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 액션 버튼 */}
            <div className="border-t border-coffee-200 pt-4">
              <h3 className="text-lg font-semibold text-coffee-900 mb-3">상태 변경</h3>
              <div className="flex flex-wrap gap-2">
                {selectedSub.status === 'pending' && (
                  <Button
                    onClick={() => handleStatusChange(selectedSub.id, 'active')}
                    variant="primary"
                  >
                    승인
                  </Button>
                )}
                {selectedSub.status === 'active' && (
                  <Button
                    onClick={() => handleStatusChange(selectedSub.id, 'paused')}
                    variant="secondary"
                  >
                    일시정지
                  </Button>
                )}
                {selectedSub.status === 'paused' && (
                  <Button
                    onClick={() => handleStatusChange(selectedSub.id, 'active')}
                    variant="primary"
                  >
                    재개
                  </Button>
                )}
                {(selectedSub.status === 'active' || selectedSub.status === 'paused') && (
                  <Button
                    onClick={() => handleStatusChange(selectedSub.id, 'cancelled')}
                    variant="danger"
                  >
                    취소
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Modal>
      )}

      <Footer />
    </div>
  )
}

