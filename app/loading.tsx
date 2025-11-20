export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-coffee-50">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-coffee-200 border-t-coffee-600 rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-coffee-600 text-lg">로딩 중...</p>
      </div>
    </div>
  )
}

