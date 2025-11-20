// 데이터베이스 타입 정의

export type UserRole = 'user' | 'admin'

export interface Profile {
  id: string
  email: string
  name: string
  phone: string
  address: string
  role: UserRole
  created_at: string
}

export interface SubscriptionPlan {
  id: string
  name: string
  description: string
  price: number
  delivery_frequency: string
  bean_amount: string
  is_active: boolean
  created_at: string
}

export type SubscriptionStatus = 'pending' | 'active' | 'paused' | 'cancelled'

export interface Subscription {
  id: string
  user_id: string
  plan_id: string
  status: SubscriptionStatus
  delivery_address: string
  delivery_note: string
  requested_at: string
  approved_at: string | null
  created_at: string
  // 조인된 데이터
  profile?: Profile
  plan?: SubscriptionPlan
}

export type DeliveryStatus = 'scheduled' | 'delivered' | 'failed'

export interface DeliveryHistory {
  id: string
  subscription_id: string
  delivery_date: string
  status: DeliveryStatus
  tracking_number: string | null
  notes: string | null
  created_at: string
  // 조인된 데이터
  subscription?: Subscription
}

