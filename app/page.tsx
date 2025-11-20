import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-coffee-50 to-coffee-100 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold text-coffee-900 mb-6">
                매주 새로운 원두를 받는 설렘
              </h1>
              <p className="text-xl text-coffee-700 mb-8">
                커피를 사랑하는 사람들에게 매주 엄선된 신선한 원두를 배송하여,
                <br className="hidden md:block" />
                집에서도 최고 품질의 커피를 편리하게 즐길 수 있게 합니다.
              </p>
              <div className="flex gap-4 justify-center">
                <Link href="/signup">
                  <Button size="lg" className="text-lg px-8">
                    지금 시작하기
                  </Button>
                </Link>
                <Link href="#plan">
                  <Button size="lg" variant="outline" className="text-lg px-8">
                    플랜 보기
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-coffee-900 mb-12">
              비즐리가 특별한 이유
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <Card>
                <div className="text-center">
                  <div className="w-16 h-16 bg-coffee-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-coffee-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-coffee-900 mb-3">엄선된 원두</h3>
                  <p className="text-coffee-600">
                    전문 바리스타가 직접 선별한 최고 품질의 원두만을 제공합니다.
                  </p>
                </div>
              </Card>

              <Card>
                <div className="text-center">
                  <div className="w-16 h-16 bg-coffee-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-coffee-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-coffee-900 mb-3">정기 배송</h3>
                  <p className="text-coffee-600">
                    매주 정기적으로 신선한 원두를 받아보세요. 번거로움은 없이 편리하게.
                  </p>
                </div>
              </Card>

              <Card>
                <div className="text-center">
                  <div className="w-16 h-16 bg-coffee-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-coffee-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-coffee-900 mb-3">홈카페 경험</h3>
                  <p className="text-coffee-600">
                    집에서도 카페 같은 고품질 커피를 마시는 만족감을 느껴보세요.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Subscription Plan Section */}
        <section id="plan" className="py-20 bg-coffee-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-coffee-900 mb-4">
              구독 플랜
            </h2>
            <p className="text-center text-coffee-600 mb-12 text-lg">
              간단하고 명확한 플랜으로 시작하세요
            </p>
            
            <div className="max-w-md mx-auto">
              <Card padding="lg" className="border-2 border-coffee-300">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-coffee-900 mb-2">
                    비즐리 월간 구독
                  </h3>
                  <div className="text-4xl font-bold text-coffee-700 mb-6">
                    39,000원
                    <span className="text-lg text-coffee-600 font-normal">/월</span>
                  </div>
                  
                  <ul className="text-left space-y-3 mb-8">
                    <li className="flex items-start">
                      <svg className="w-6 h-6 text-coffee-600 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-coffee-700">월 4회 정기 배송 (매주)</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-6 h-6 text-coffee-600 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-coffee-700">회당 200g 신선한 원두</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-6 h-6 text-coffee-600 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-coffee-700">전문 바리스타 선별 원두</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-6 h-6 text-coffee-600 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-coffee-700">무료 배송</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-6 h-6 text-coffee-600 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-coffee-700">언제든 일시정지/해지 가능</span>
                    </li>
                  </ul>

                  <Link href="/signup">
                    <Button size="lg" className="w-full">
                      구독 신청하기
                    </Button>
                  </Link>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-coffee-700 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              지금 바로 시작하세요
            </h2>
            <p className="text-xl text-coffee-100 mb-8">
              매주 새로운 원두를 받는 설렘과 기대감을 경험해보세요
            </p>
            <Link href="/signup">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                회원가입하고 구독하기
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

