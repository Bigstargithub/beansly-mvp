'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { getCurrentProfile, signOut } from '@/lib/auth'
import { Profile } from '@/lib/types'

export function Navbar() {
  const router = useRouter()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProfile()
  }, [])

  const loadProfile = async () => {
    const { profile } = await getCurrentProfile()
    setProfile(profile)
    setLoading(false)
  }

  const handleSignOut = async () => {
    await signOut()
    setProfile(null)
    router.push('/')
    router.refresh()
  }

  return (
    <nav className="bg-white shadow-md border-b border-coffee-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-coffee-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <span className="text-xl font-bold text-coffee-800">비즐리</span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center space-x-6">
            {loading ? (
              <div className="text-coffee-600">로딩 중...</div>
            ) : profile ? (
              <>
                <Link
                  href="/dashboard"
                  className="text-coffee-700 hover:text-coffee-900 font-medium transition-colors"
                >
                  내 구독
                </Link>
                {profile.role === 'admin' && (
                  <Link
                    href="/admin"
                    className="text-coffee-700 hover:text-coffee-900 font-medium transition-colors"
                  >
                    관리자
                  </Link>
                )}
                <div className="flex items-center space-x-4">
                  <span className="text-coffee-600">{profile.name}님</span>
                  <button
                    onClick={handleSignOut}
                    className="bg-coffee-600 hover:bg-coffee-700 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    로그아웃
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-coffee-700 hover:text-coffee-900 font-medium transition-colors"
                >
                  로그인
                </Link>
                <Link
                  href="/signup"
                  className="bg-coffee-600 hover:bg-coffee-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  회원가입
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

