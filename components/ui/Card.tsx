// 재사용 가능한 Card 컴포넌트
import React from 'react'

interface CardProps {
  children: React.ReactNode
  className?: string
  padding?: 'sm' | 'md' | 'lg'
}

export function Card({ children, className = '', padding = 'md' }: CardProps) {
  const paddingStyles = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  }

  return (
    <div className={`bg-white rounded-lg shadow-md border border-coffee-100 ${paddingStyles[padding]} ${className}`}>
      {children}
    </div>
  )
}

