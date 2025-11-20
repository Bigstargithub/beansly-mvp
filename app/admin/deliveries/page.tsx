'use client'

import { useEffect, useState } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Table, TableHead, TableBody, TableRow, TableHeader, TableCell } from '@/components/ui/Table'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { getAllSubscriptions, createDeliveryRecord, updateDeliveryStatus, getScheduledDeliveries } from '@/lib/database'
import { Subscription, DeliveryHistory } from '@/lib/types'

export default function AdminDeliveriesPage() {
  const [loading, setLoading] = useState(true)
  const [activeSubscriptions, setActiveSubscriptions] = useState<Subscription[]>([])
  const [scheduledDeliveries, setScheduledDeliveries] = useState<DeliveryHistory[]>([])
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false)
  const [selectedSubscription, setSelectedSubscription] = useState<Subscription | null>(null)
  const [selectedDelivery, setSelectedDelivery] = useState<DeliveryHistory | null>(null)
  const [formData, setFormData] = useState({
    deliveryDate: '',
    trackingNumber: '',
    notes: '',
  })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    try {
      // 활성 구독 가져오기
      const { data: subs } = await getAllSubscriptions('active')
      if (subs) setActiveSubscriptions(subs)

      // 배송 예정 목록
      const { data: delivs } = await getScheduledDeliveries()
      if (delivs) setScheduledDeliveries(delivs)
    } catch (error) {
      console.error('데이터 로딩 오류:', error)
    }
    setLoading(false)
  }

  const handleCreateDelivery = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedSubscription) return

    const { error } = await createDeliveryRecord(
      selectedSubscription.id,
      formData.deliveryDate,
      formData.trackingNumber || undefined,
      formData.notes || undefined
    )

    if (error) {
      alert('배송 기록 생성 중 오류가 발생했습니다.')
    } else {
      setIsCreateModalOpen(false)
      setFormData({ deliveryDate: '', trackingNumber: '', notes: '' })
      loadData()
    }
  }

  const handleUpdateDeliveryStatus = async (deliveryId: string, status: 'delivered' | 'failed') => {
    const { error } = await updateDeliveryStatus(deliveryId, status, formData.trackingNumber || undefined)

    if (error) {
      alert('배송 상태 업데이트 중 오류가 발생했습니다.')
    } else {
      setIsUpdateModalOpen(false)
      setFormData({ deliveryDate: '', trackingNumber: '', notes: '' })
      loadData()
    }
  }

  const openCreateModal = (sub: Subscription) => {
    setSelectedSubscription(sub)
    // 기본값: 오늘 날짜
    setFormData({
      deliveryDate: new Date().toISOString().split('T')[0],
      trackingNumber: '',
      notes: '',
    })
    setIsCreateModalOpen(true)
  }

  const openUpdateModal = (delivery: DeliveryHistory) => {
    setSelectedDelivery(delivery)
    setFormData({
      deliveryDate: '',
      trackingNumber: delivery.tracking_number || '',
      notes: '',
    })
    setIsUpdateModalOpen(true)
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 bg-coffee-50 py-12">
        <div className="container mx-auto px-4 max-w-7xl">
          <h1 className="text-3xl font-bold text-coffee-900 mb-8">
            배송 관리
          </h1>

          {/* 배송 예정 목록 */}
          <Card className="mb-8">
            <div className="p-6">
              <h2 className="text-xl font-bold text-coffee-900 mb-4">배송 예정</h2>
              {loading ? (
                <div className="text-center py-8 text-coffee-600">로딩 중...</div>
              ) : scheduledDeliveries.length === 0 ? (
                <div className="text-center py-8 text-coffee-600">
                  예정된 배송이 없습니다.
                </div>
              ) : (
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableHeader>배송일</TableHeader>
                      <TableHeader>사용자</TableHeader>
                      <TableHeader>배송지</TableHeader>
                      <TableHeader>송장번호</TableHeader>
                      <TableHeader>상태</TableHeader>
                      <TableHeader>액션</TableHeader>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {scheduledDeliveries.map((delivery) => (
                      <TableRow key={delivery.id}>
                        <TableCell>
                          {new Date(delivery.delivery_date).toLocaleDateString('ko-KR')}
                        </TableCell>
                        <TableCell>
                          {delivery.subscription?.profile?.name || '알 수 없음'}
                        </TableCell>
                        <TableCell className="max-w-xs truncate">
                          {delivery.subscription?.delivery_address || ''}
                        </TableCell>
                        <TableCell>
                          {delivery.tracking_number || '-'}
                        </TableCell>
                        <TableCell>
                          <Badge status={delivery.status} />
                        </TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => openUpdateModal(delivery)}
                          >
                            관리
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </div>
          </Card>

          {/* 활성 구독 목록 */}
          <Card>
            <div className="p-6">
              <h2 className="text-xl font-bold text-coffee-900 mb-4">활성 구독 (배송 등록)</h2>
              {loading ? (
                <div className="text-center py-8 text-coffee-600">로딩 중...</div>
              ) : activeSubscriptions.length === 0 ? (
                <div className="text-center py-8 text-coffee-600">
                  활성 구독이 없습니다.
                </div>
              ) : (
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableHeader>사용자</TableHeader>
                      <TableHeader>이메일</TableHeader>
                      <TableHeader>배송지</TableHeader>
                      <TableHeader>액션</TableHeader>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {activeSubscriptions.map((sub) => (
                      <TableRow key={sub.id}>
                        <TableCell>{sub.profile?.name || '알 수 없음'}</TableCell>
                        <TableCell>{sub.profile?.email || ''}</TableCell>
                        <TableCell className="max-w-md truncate">
                          {sub.delivery_address}
                        </TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            onClick={() => openCreateModal(sub)}
                          >
                            배송 등록
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </div>
          </Card>
        </div>
      </main>

      {/* 배송 등록 모달 */}
      {selectedSubscription && (
        <Modal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          title="새 배송 등록"
        >
          <form onSubmit={handleCreateDelivery} className="space-y-4">
            <div>
              <p className="text-coffee-700 mb-4">
                <strong>사용자:</strong> {selectedSubscription.profile?.name}
              </p>
              <p className="text-coffee-700 mb-4">
                <strong>배송지:</strong> {selectedSubscription.delivery_address}
              </p>
            </div>

            <Input
              label="배송 예정일"
              type="date"
              required
              value={formData.deliveryDate}
              onChange={(e) => setFormData({ ...formData, deliveryDate: e.target.value })}
            />

            <Input
              label="송장번호 (선택)"
              type="text"
              value={formData.trackingNumber}
              onChange={(e) => setFormData({ ...formData, trackingNumber: e.target.value })}
              placeholder="1234567890"
            />

            <div>
              <label className="block text-sm font-medium text-coffee-700 mb-2">
                메모 (선택)
              </label>
              <textarea
                rows={2}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent"
                placeholder="추가 메모"
              />
            </div>

            <div className="flex gap-2">
              <Button type="submit" className="flex-1">
                등록
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsCreateModalOpen(false)}
                className="flex-1"
              >
                취소
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {/* 배송 상태 업데이트 모달 */}
      {selectedDelivery && (
        <Modal
          isOpen={isUpdateModalOpen}
          onClose={() => setIsUpdateModalOpen(false)}
          title="배송 상태 업데이트"
        >
          <div className="space-y-4">
            <div>
              <p className="text-coffee-700">
                <strong>배송일:</strong> {new Date(selectedDelivery.delivery_date).toLocaleDateString('ko-KR')}
              </p>
              <p className="text-coffee-700">
                <strong>현재 상태:</strong> <Badge status={selectedDelivery.status} />
              </p>
            </div>

            <Input
              label="송장번호 (선택)"
              type="text"
              value={formData.trackingNumber}
              onChange={(e) => setFormData({ ...formData, trackingNumber: e.target.value })}
              placeholder="송장번호 입력"
            />

            <div className="flex gap-2">
              <Button
                onClick={() => handleUpdateDeliveryStatus(selectedDelivery.id, 'delivered')}
                variant="primary"
                className="flex-1"
              >
                배송 완료
              </Button>
              <Button
                onClick={() => handleUpdateDeliveryStatus(selectedDelivery.id, 'failed')}
                variant="danger"
                className="flex-1"
              >
                배송 실패
              </Button>
            </div>
          </div>
        </Modal>
      )}

      <Footer />
    </div>
  )
}

