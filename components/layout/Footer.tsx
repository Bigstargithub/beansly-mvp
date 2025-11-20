export function Footer() {
  return (
    <footer className="bg-coffee-800 text-white py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 회사 정보 */}
          <div>
            <h3 className="text-lg font-bold mb-4">비즐리</h3>
            <p className="text-coffee-200">
              매주 엄선된 신선한 원두를 배송받으세요.
              <br />
              집에서도 카페 같은 커피를 즐기세요.
            </p>
          </div>

          {/* 링크 */}
          <div>
            <h3 className="text-lg font-bold mb-4">서비스</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-coffee-200 hover:text-white transition-colors">
                  구독 플랜
                </a>
              </li>
              <li>
                <a href="#" className="text-coffee-200 hover:text-white transition-colors">
                  원두 소개
                </a>
              </li>
              <li>
                <a href="#" className="text-coffee-200 hover:text-white transition-colors">
                  자주 묻는 질문
                </a>
              </li>
            </ul>
          </div>

          {/* 연락처 */}
          <div>
            <h3 className="text-lg font-bold mb-4">연락처</h3>
            <ul className="space-y-2 text-coffee-200">
              <li>이메일: hello@beansly.com</li>
              <li>고객센터: 1234-5678</li>
              <li>운영시간: 평일 09:00 - 18:00</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-coffee-700 mt-8 pt-6 text-center text-coffee-300">
          <p>&copy; 2025 비즐리. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

