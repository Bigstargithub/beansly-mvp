// 데이터베이스 CRUD 함수들
import { supabase } from './supabase'
import { SubscriptionPlan, Subscription, DeliveryHistory, SubscriptionStatus } from './types'

// ============================================
// Subscription Plans (구독 플랜)
// ============================================

// 활성화된 구독 플랜 가져오기
export async function getSubscriptionPlans() {
  try {
    const { data, error } = await supabase
      .from('subscription_plans')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false })

    if (error) throw error
    return { data: data as SubscriptionPlan[], error: null }
  } catch (error: any) {
    return { data: null, error: error.message }
  }
}

// ============================================
// Subscriptions (구독)
// ============================================

// 구독 생성 (사용자)
export async function createSubscription(
  userId: string,
  planId: string,
  deliveryAddress: string,
  deliveryNote?: string
) {
  try {
    const { data, error } = await supabase
      .from('subscriptions')
      .insert({
        user_id: userId,
        plan_id: planId,
        status: 'pending',
        delivery_address: deliveryAddress,
        delivery_note: deliveryNote,
        requested_at: new Date().toISOString(),
      })
      .select()
      .single()

    if (error) throw error
    return { data: data as Subscription, error: null }
  } catch (error: any) {
    return { data: null, error: error.message }
  }
}

// 내 구독 목록 가져오기
export async function getMySubscriptions(userId: string) {
  try {
    const { data, error } = await supabase
      .from('subscriptions')
      .select(`
        *,
        plan:subscription_plans(*)
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) throw error
    return { data: data as Subscription[], error: null }
  } catch (error: any) {
    return { data: null, error: error.message }
  }
}

// 특정 구독 정보 가져오기
export async function getSubscriptionById(subscriptionId: string) {
  try {
    const { data, error } = await supabase
      .from('subscriptions')
      .select(`
        *,
        plan:subscription_plans(*),
        profile:profiles(*)
      `)
      .eq('id', subscriptionId)
      .single()

    if (error) throw error
    return { data: data as Subscription, error: null }
  } catch (error: any) {
    return { data: null, error: error.message }
  }
}

// 구독 상태 변경 (사용자: pause/resume)
export async function updateMySubscriptionStatus(
  subscriptionId: string,
  status: SubscriptionStatus
) {
  try {
    const { data, error } = await supabase
      .from('subscriptions')
      .update({ status })
      .eq('id', subscriptionId)
      .select()
      .single()

    if (error) throw error
    return { data: data as Subscription, error: null }
  } catch (error: any) {
    return { data: null, error: error.message }
  }
}

// ============================================
// Admin Functions (관리자 전용)
// ============================================

// 모든 구독 가져오기 (관리자)
export async function getAllSubscriptions(statusFilter?: SubscriptionStatus) {
  try {
    let query = supabase
      .from('subscriptions')
      .select(`
        *,
        plan:subscription_plans(*),
        profile:profiles(*)
      `)

    if (statusFilter) {
      query = query.eq('status', statusFilter)
    }

    const { data, error } = await query.order('requested_at', { ascending: false })

    if (error) throw error
    return { data: data as Subscription[], error: null }
  } catch (error: any) {
    return { data: null, error: error.message }
  }
}

// 구독 승인 (관리자)
export async function approveSubscription(subscriptionId: string) {
  try {
    const { data, error } = await supabase
      .from('subscriptions')
      .update({
        status: 'active',
        approved_at: new Date().toISOString(),
      })
      .eq('id', subscriptionId)
      .select()
      .single()

    if (error) throw error
    return { data: data as Subscription, error: null }
  } catch (error: any) {
    return { data: null, error: error.message }
  }
}

// 구독 상태 변경 (관리자)
export async function updateSubscriptionStatus(
  subscriptionId: string,
  status: SubscriptionStatus
) {
  try {
    const updateData: any = { status }
    
    // active로 변경할 때는 approved_at도 설정
    if (status === 'active') {
      updateData.approved_at = new Date().toISOString()
    }

    const { data, error } = await supabase
      .from('subscriptions')
      .update(updateData)
      .eq('id', subscriptionId)
      .select()
      .single()

    if (error) throw error
    return { data: data as Subscription, error: null }
  } catch (error: any) {
    return { data: null, error: error.message }
  }
}

// 구독 통계 (관리자)
export async function getSubscriptionStats() {
  try {
    const { data: allSubs, error: allError } = await supabase
      .from('subscriptions')
      .select('status')

    if (allError) throw allError

    const stats = {
      total: allSubs?.length || 0,
      pending: allSubs?.filter((s) => s.status === 'pending').length || 0,
      active: allSubs?.filter((s) => s.status === 'active').length || 0,
      paused: allSubs?.filter((s) => s.status === 'paused').length || 0,
      cancelled: allSubs?.filter((s) => s.status === 'cancelled').length || 0,
    }

    return { data: stats, error: null }
  } catch (error: any) {
    return { data: null, error: error.message }
  }
}

// ============================================
// Delivery History (배송 기록)
// ============================================

// 구독의 배송 기록 가져오기
export async function getDeliveryHistory(subscriptionId: string) {
  try {
    const { data, error } = await supabase
      .from('delivery_history')
      .select('*')
      .eq('subscription_id', subscriptionId)
      .order('delivery_date', { ascending: false })
      .limit(10)

    if (error) throw error
    return { data: data as DeliveryHistory[], error: null }
  } catch (error: any) {
    return { data: null, error: error.message }
  }
}

// 배송 기록 생성 (관리자)
export async function createDeliveryRecord(
  subscriptionId: string,
  deliveryDate: string,
  trackingNumber?: string,
  notes?: string
) {
  try {
    const { data, error } = await supabase
      .from('delivery_history')
      .insert({
        subscription_id: subscriptionId,
        delivery_date: deliveryDate,
        status: 'scheduled',
        tracking_number: trackingNumber,
        notes: notes,
      })
      .select()
      .single()

    if (error) throw error
    return { data: data as DeliveryHistory, error: null }
  } catch (error: any) {
    return { data: null, error: error.message }
  }
}

// 배송 상태 업데이트 (관리자)
export async function updateDeliveryStatus(
  deliveryId: string,
  status: 'scheduled' | 'delivered' | 'failed',
  trackingNumber?: string
) {
  try {
    const updateData: any = { status }
    if (trackingNumber) {
      updateData.tracking_number = trackingNumber
    }

    const { data, error } = await supabase
      .from('delivery_history')
      .update(updateData)
      .eq('id', deliveryId)
      .select()
      .single()

    if (error) throw error
    return { data: data as DeliveryHistory, error: null }
  } catch (error: any) {
    return { data: null, error: error.message }
  }
}

// 모든 배송 예정 목록 가져오기 (관리자)
export async function getScheduledDeliveries() {
  try {
    const { data, error } = await supabase
      .from('delivery_history')
      .select(`
        *,
        subscription:subscriptions(
          *,
          profile:profiles(*),
          plan:subscription_plans(*)
        )
      `)
      .eq('status', 'scheduled')
      .order('delivery_date', { ascending: true })

    if (error) throw error
    return { data: data as DeliveryHistory[], error: null }
  } catch (error: any) {
    return { data: null, error: error.message }
  }
}

