# 비즐리 - 커피 원두 정기 구독 서비스 MVP

커피를 사랑하는 사람들에게 매주 엄선된 신선한 원두를 배송하여, 집에서도 최고 품질의 커피를 편리하게 즐길 수 있게 하는 구독 서비스입니다.

## 📌 프로젝트 개요

이 프로젝트는 IDEA.md에 정의된 아이디어를 기반으로 자동 생성된 MVP(Minimum Viable Product)입니다.

**핵심 가치**: 매주 새로운 원두를 받는 설렘과 기대감, 집에서도 카페 같은 고품질 커피를 마시는 만족감

## 🛠 기술 스택

- **프레임워크**: Next.js 15 (App Router)
- **언어**: TypeScript
- **스타일링**: Tailwind CSS (커피 브라운 계열 커스텀 테마)
- **데이터베이스**: Supabase (PostgreSQL)
- **인증**: Supabase Auth
- **배포**: Vercel (권장)

## 🚀 빠른 시작

### 1. 의존성 설치

```bash
npm install
```

### 2. Supabase 설정

#### 2.1 Supabase 프로젝트 생성
1. [Supabase](https://supabase.com)에 접속하여 로그인
2. "New Project" 클릭
3. 프로젝트 이름, 데이터베이스 비밀번호, 리전 설정
4. 프로젝트 생성 완료 대기 (약 2분)

#### 2.2 환경 변수 설정
1. Supabase 프로젝트 대시보드 > Settings > API로 이동
2. "Project URL"과 "anon public" 키를 복사
3. 프로젝트 루트에 `.env.local` 파일 생성:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

#### 2.3 데이터베이스 스키마 생성
1. Supabase 대시보드 > SQL Editor로 이동
2. "New Query" 클릭
3. `database-schema.sql` 파일의 내용을 복사하여 붙여넣기
4. "Run" 버튼 클릭하여 실행

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 열기

### 4. 관리자 계정 설정

1. 웹사이트에서 회원가입
2. Supabase 대시보드 > Table Editor > profiles 테이블로 이동
3. 방금 가입한 계정의 `role` 컬럼을 `'admin'`으로 변경
4. 새로고침 후 관리자 메뉴 접근 가능

## 📋 주요 기능

### 👤 사용자 기능
- ✅ 회원가입 / 로그인 (이메일 + 비밀번호)
- ✅ 구독 플랜 확인
- ✅ 구독 신청 (배송지, 배송 메모 입력)
- ✅ 내 구독 상태 확인
- ✅ 구독 일시정지/재개/취소
- ✅ 배송 히스토리 조회

### 🔐 관리자 기능
- ✅ 대시보드 (구독 통계 요약)
- ✅ 구독 신청 승인/거부
- ✅ 구독 상태 관리 (활성/일시정지/취소)
- ✅ 배송 등록 및 관리
- ✅ 배송 완료/실패 처리
- ✅ 송장번호 입력

## 📁 프로젝트 구조

```
/
├── app/                      # Next.js App Router
│   ├── page.tsx             # 랜딩 페이지
│   ├── login/               # 로그인 페이지
│   ├── signup/              # 회원가입 페이지
│   ├── dashboard/           # 사용자 대시보드
│   ├── subscribe/           # 구독 신청 페이지
│   ├── admin/               # 관리자 페이지
│   │   ├── page.tsx        # 관리자 대시보드
│   │   ├── subscriptions/  # 구독 관리
│   │   └── deliveries/     # 배송 관리
│   ├── layout.tsx           # 루트 레이아웃
│   ├── error.tsx            # 에러 페이지
│   ├── loading.tsx          # 로딩 상태
│   └── not-found.tsx        # 404 페이지
├── components/
│   ├── ui/                  # 재사용 UI 컴포넌트
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   ├── Table.tsx
│   │   └── Modal.tsx
│   └── layout/              # 레이아웃 컴포넌트
│       ├── Navbar.tsx
│       └── Footer.tsx
├── lib/
│   ├── supabase.ts         # Supabase 클라이언트
│   ├── auth.ts             # 인증 함수
│   ├── database.ts         # 데이터베이스 CRUD 함수
│   ├── types.ts            # TypeScript 타입 정의
│   └── utils.ts            # 유틸리티 함수
├── middleware.ts            # 보호된 라우트 설정
├── database-schema.sql      # 데이터베이스 스키마
├── .env.local.example       # 환경 변수 템플릿
├── IDEA.md                  # 프로젝트 아이디어 정의
├── AGENTS.md                # Agent 정의
└── README.md                # 이 파일
```

## 🗄️ 데이터베이스 스키마

### profiles
사용자 프로필 정보 (Supabase Auth 확장)
- id, email, name, phone, address, role, created_at

### subscription_plans
구독 플랜 정보
- id, name, description, price, delivery_frequency, bean_amount, is_active

### subscriptions
구독 신청 및 관리
- id, user_id, plan_id, status, delivery_address, delivery_note, requested_at, approved_at

### delivery_history
배송 기록
- id, subscription_id, delivery_date, status, tracking_number, notes

## 🎯 MVP 범위

### ✅ 포함된 기능
- 사용자 인증 (회원가입/로그인)
- 구독 신청 (단일 플랜)
- 관리자 승인 시스템
- 구독 상태 관리 (pending/active/paused/cancelled)
- 배송 관리 (등록/완료/실패)
- 반응형 디자인

### ❌ 제외된 기능 (향후 추가 가능)
- 실제 결제 연동 (토스페이먼츠, 아임포트 등)
- 이메일 알림 (구독 승인, 배송 알림 등)
- 원두 재고 관리
- 정기 배송 자동화
- 다양한 구독 플랜 (현재는 단일 플랜)
- 소셜 로그인 (구글, 카카오 등)

## 🧪 테스트 가이드

### 사용자 플로우 테스트
1. 랜딩 페이지 접속
2. "회원가입" 클릭
3. 정보 입력 후 가입
4. 로그인
5. "구독 신청하기" 클릭
6. 배송지 입력 후 신청
7. 대시보드에서 "승인 대기" 상태 확인

### 관리자 플로우 테스트
1. 관리자 계정으로 로그인
2. 상단 메뉴에서 "관리자" 클릭
3. 대시보드에서 통계 확인
4. "구독 관리" 클릭
5. pending 상태인 구독을 승인
6. "배송 관리" 클릭
7. 활성 구독에 배송 등록

## 🚢 배포

자세한 배포 가이드는 [DEPLOYMENT.md](./DEPLOYMENT.md)를 참조하세요.

간단 배포 (Vercel):
1. GitHub에 코드 푸시
2. [Vercel](https://vercel.com)에서 Import
3. 환경 변수 설정
4. 배포 완료!

## 🐛 문제 해결

### 로그인이 안 돼요
- `.env.local` 파일의 Supabase URL과 Key가 정확한지 확인
- Supabase 프로젝트가 활성 상태인지 확인
- 브라우저 콘솔에서 에러 메시지 확인

### 관리자 페이지에 접근할 수 없어요
- Supabase Table Editor에서 profiles 테이블의 role이 'admin'인지 확인
- 로그아웃 후 다시 로그인

### 데이터베이스 오류가 발생해요
- `database-schema.sql` 전체를 다시 실행
- RLS 정책이 제대로 설정되었는지 확인

## 📞 문의

프로젝트 관련 문의사항이 있으시면 이슈를 등록해주세요.

## 📄 라이센스

MIT License

---

**Made with ❤️ using IDEA.md and AGENTS.md**

