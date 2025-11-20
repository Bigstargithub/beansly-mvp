// 재사용 가능한 Badge 컴포넌트 (상태 표시용)
import React from 'react'
import { SubscriptionStatus, DeliveryStatus } from '@/lib/types'

interface BadgeProps {
  status: SubscriptionStatus | DeliveryStatus
  className?: string
}

export function Badge({ status, className = '' }: BadgeProps) {
  const statusStyles = {
    // Subscription Status
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    active: 'bg-green-100 text-green-800 border-green-200',
    paused: 'bg-gray-100 text-gray-800 border-gray-200',
    cancelled: 'bg-red-100 text-red-800 border-red-200',
    
    // Delivery Status
    scheduled: 'bg-blue-100 text-blue-800 border-blue-200',
    delivered: 'bg-green-100 text-green-800 border-green-200',
    failed: 'bg-red-100 text-red-800 border-red-200',
  }

  const statusLabels = {
    // Subscription Status
    pending: '승인 대기',
    active: '활성',
    paused: '일시정지',
    cancelled: '취소됨',
    
    // Delivery Status
    scheduled: '배송 예정',
    delivered: '배송 완료',
    failed: '배송 실패',
  }

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${statusStyles[status]} ${className}`}
    >
      {statusLabels[status]}
    </span>
  )
}

