'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { getCurrentProfile } from '@/lib/auth'
import { getSubscriptionPlans, createSubscription, getMySubscriptions } from '@/lib/database'
import { SubscriptionPlan } from '@/lib/types'

export default function SubscribePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [plan, setPlan] = useState<SubscriptionPlan | null>(null)
  const [userId, setUserId] = useState('')
  const [formData, setFormData] = useState({
    deliveryAddress: '',
    deliveryNote: '',
  })
  const [error, setError] = useState('')

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      // 프로필 확인
      const { profile, error: profileError } = await getCurrentProfile()
      if (profileError || !profile) {
        router.push('/login')
        return
      }

      setUserId(profile.id)

      // 기존 주소 정보 가져오기
      if (profile.address) {
        setFormData(prev => ({ ...prev, deliveryAddress: profile.address }))
      }

      // 이미 구독이 있는지 확인
      const { data: subs } = await getMySubscriptions(profile.id)
      const activeSub = subs?.find(s => s.status === 'active' || s.status === 'pending')
      if (activeSub) {
        router.push('/dashboard')
        return
      }

      // 구독 플랜 가져오기
      const { data: plans } = await getSubscriptionPlans()
      if (plans && plans.length > 0) {
        setPlan(plans[0]) // 첫 번째 플랜 사용
      }

      setLoading(false)
    } catch (error) {
      console.error('데이터 로딩 오류:', error)
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!formData.deliveryAddress.trim()) {
      setError('배송지를 입력해주세요.')
      return
    }

    if (!plan) {
      setError('구독 플랜을 찾을 수 없습니다.')
      return
    }

    setSubmitting(true)

    try {
      const { data, error } = await createSubscription(
        userId,
        plan.id,
        formData.deliveryAddress,
        formData.deliveryNote
      )

      if (error) {
        setError(error)
        setSubmitting(false)
        return
      }

      if (data) {
        // 성공 - 대시보드로 이동
        router.push('/dashboard')
      }
    } catch (err: any) {
      setError('구독 신청 중 오류가 발생했습니다.')
      setSubmitting(false)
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

  if (!plan) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <Card>
            <p className="text-coffee-600">현재 이용 가능한 구독 플랜이 없습니다.</p>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 bg-coffee-50 py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-3xl font-bold text-coffee-900 mb-8 text-center">
            구독 신청
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* 구독 플랜 정보 */}
            <Card padding="lg">
              <h2 className="text-xl font-bold text-coffee-900 mb-4">선택한 플랜</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-coffee-800">{plan.name}</h3>
                  <p className="text-coffee-600 mt-2">{plan.description}</p>
                </div>
                
                <div className="text-3xl font-bold text-coffee-700">
                  {plan.price.toLocaleString()}원
                  <span className="text-lg text-coffee-600 font-normal">/월</span>
                </div>

                <ul className="space-y-2 border-t border-coffee-200 pt-4">
                  <li className="flex items-center text-coffee-700">
                    <svg className="w-5 h-5 text-coffee-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {plan.delivery_frequency}
                  </li>
                  <li className="flex items-center text-coffee-700">
                    <svg className="w-5 h-5 text-coffee-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    회당 {plan.bean_amount} 신선한 원두
                  </li>
                  <li className="flex items-center text-coffee-700">
                    <svg className="w-5 h-5 text-coffee-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    무료 배송
                  </li>
                </ul>
              </div>
            </Card>

            {/* 배송 정보 입력 */}
            <Card padding="lg">
              <h2 className="text-xl font-bold text-coffee-900 mb-4">배송 정보</h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                    {error}
                  </div>
                )}

                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-coffee-700 mb-2">
                    배송지 주소 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="address"
                    required
                    rows={3}
                    value={formData.deliveryAddress}
                    onChange={(e) => setFormData({ ...formData, deliveryAddress: e.target.value })}
                    className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent text-coffee-900 bg-white"
                    placeholder="서울특별시 강남구 테헤란로 123, 101동 202호"
                  />
                </div>

                <div>
                  <label htmlFor="note" className="block text-sm font-medium text-coffee-700 mb-2">
                    배송 메모 (선택)
                  </label>
                  <textarea
                    id="note"
                    rows={2}
                    value={formData.deliveryNote}
                    onChange={(e) => setFormData({ ...formData, deliveryNote: e.target.value })}
                    className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent text-coffee-900 bg-white"
                    placeholder="문 앞에 놓아주세요"
                  />
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-sm text-yellow-800">
                    <strong>안내:</strong> 구독 신청 후 관리자 승인까지 1-2일 소요됩니다. 
                    승인 완료 시 첫 배송이 시작됩니다.
                  </p>
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  size="lg"
                  className="w-full"
                >
                  {submitting ? '신청 중...' : '구독 신청하기'}
                </Button>
              </form>
            </Card>
          </div>

          <div className="mt-8 text-center">
            <p className="text-coffee-600">
              궁금한 점이 있으신가요?{' '}
              <a href="mailto:hello@beansly.com" className="text-coffee-700 hover:underline">
                문의하기
              </a>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

