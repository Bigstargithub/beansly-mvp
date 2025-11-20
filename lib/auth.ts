// 인증 관련 함수들
import { supabase } from './supabase'
import { Profile } from './types'

// 회원가입
export async function signUp(email: string, password: string, name: string, phone: string, address: string) {
  try {
    // 1. Supabase Auth에 사용자 생성
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name, // 트리거에서 사용
        },
      },
    })

    if (authError) throw authError
    if (!authData.user) throw new Error('사용자 생성에 실패했습니다.')

    // 2. profiles 테이블에 추가 정보 업데이트 (트리거로 이미 생성됨)
    const { error: profileError } = await supabase
      .from('profiles')
      .update({
        name,
        phone,
        address,
      })
      .eq('id', authData.user.id)

    if (profileError) throw profileError

    return { user: authData.user, error: null }
  } catch (error: any) {
    return { user: null, error: error.message }
  }
}

// 로그인
export async function signIn(email: string, password: string) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) throw error

    return { user: data.user, error: null }
  } catch (error: any) {
    return { user: null, error: error.message }
  }
}

// 로그아웃
export async function signOut() {
  try {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
    return { error: null }
  } catch (error: any) {
    return { error: error.message }
  }
}

// 현재 사용자 세션 확인
export async function getCurrentUser() {
  try {
    const { data: { session }, error } = await supabase.auth.getSession()
    if (error) throw error
    return { user: session?.user || null, error: null }
  } catch (error: any) {
    return { user: null, error: error.message }
  }
}

// 현재 사용자 프로필 가져오기
export async function getCurrentProfile(): Promise<{ profile: Profile | null; error: string | null }> {
  try {
    const { user, error: userError } = await getCurrentUser()
    if (userError || !user) {
      return { profile: null, error: userError || '사용자를 찾을 수 없습니다.' }
    }

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()

    if (error) throw error

    return { profile: data, error: null }
  } catch (error: any) {
    return { profile: null, error: error.message }
  }
}

// 사용자가 관리자인지 확인
export async function isAdmin(): Promise<boolean> {
  try {
    const { profile, error } = await getCurrentProfile()
    if (error || !profile) return false
    return profile.role === 'admin'
  } catch {
    return false
  }
}

