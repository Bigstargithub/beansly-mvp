# 배포 가이드

이 문서는 비즐리 커피 구독 서비스 MVP를 Vercel에 배포하는 방법을 안내합니다.

## 📋 사전 준비

배포 전에 다음을 완료해야 합니다:

1. ✅ Supabase 프로젝트 설정 완료
2. ✅ 로컬에서 정상 작동 확인
3. ✅ GitHub 계정 (또는 GitLab, Bitbucket)
4. ✅ Vercel 계정 (무료)

## 🚀 Vercel 배포 (권장)

Vercel은 Next.js를 만든 회사에서 제공하는 배포 플랫폼으로, Next.js 프로젝트에 최적화되어 있습니다.

### 1단계: GitHub에 코드 푸시

```bash
# Git 초기화 (아직 안 했다면)
git init

# 모든 파일 추가
git add .

# 커밋
git commit -m "Initial commit: 비즐리 MVP"

# GitHub 리포지토리 생성 후 연결
git remote add origin https://github.com/your-username/beansly-mvp.git

# 푸시
git push -u origin main
```

### 2단계: Vercel에서 프로젝트 Import

1. [Vercel](https://vercel.com)에 로그인
2. "Add New" → "Project" 클릭
3. GitHub 리포지토리 선택
4. Import 클릭

### 3단계: 환경 변수 설정

**중요**: Vercel에 환경 변수를 추가해야 합니다.

1. "Environment Variables" 섹션에서:
   ```
   Name: NEXT_PUBLIC_SUPABASE_URL
   Value: your-supabase-url
   ```

2. 다음 변수 추가:
   ```
   Name: NEXT_PUBLIC_SUPABASE_ANON_KEY
   Value: your-supabase-anon-key
   ```

3. "All" (Production, Preview, Development) 선택

### 4단계: 배포

1. "Deploy" 버튼 클릭
2. 2-3분 기다리면 배포 완료
3. 제공된 URL로 접속

예시: `https://beansly-mvp.vercel.app`

### 5단계: 도메인 연결 (선택사항)

1. Vercel 프로젝트 > Settings > Domains
2. 원하는 도메인 입력
3. DNS 설정 안내에 따라 도메인 연결

## 🔧 Supabase 프로덕션 설정

### URL 업데이트

배포 후 Supabase에서 허용된 URL을 추가해야 합니다:

1. Supabase 대시보드 > Authentication > URL Configuration
2. "Site URL"에 Vercel URL 추가: `https://your-app.vercel.app`
3. "Redirect URLs"에 다음 추가:
   - `https://your-app.vercel.app/**`
   - `https://your-app.vercel.app/auth/callback`

### RLS 정책 확인

프로덕션에서는 Row Level Security가 필수입니다:

1. Supabase > Database > Tables
2. 모든 테이블의 RLS가 활성화되어 있는지 확인
3. `database-schema.sql`에 정의된 정책이 모두 적용되었는지 확인

## 📱 배포 후 체크리스트

배포가 완료되면 다음을 확인하세요:

- [ ] 홈페이지가 정상적으로 로드되는가?
- [ ] 회원가입이 작동하는가?
- [ ] 로그인이 작동하는가?
- [ ] 구독 신청이 가능한가?
- [ ] 관리자 페이지에 접근 가능한가?
- [ ] 모바일에서도 잘 보이는가?

## 🐛 배포 후 문제 해결

### 환경 변수 오류

**문제**: "Supabase URL과 Anon Key를 설정해주세요" 에러

**해결**:
1. Vercel > Settings > Environment Variables 확인
2. 변수 이름이 정확한지 확인 (NEXT_PUBLIC_ 접두사 필수)
3. 변수를 수정한 경우, 재배포 필요 (Deployments > Redeploy)

### 인증 오류

**문제**: 로그인/회원가입이 안 됨

**해결**:
1. Supabase > Authentication > URL Configuration 확인
2. Redirect URLs에 배포된 URL이 추가되었는지 확인
3. Site URL이 정확한지 확인

### 데이터베이스 연결 오류

**문제**: 데이터를 불러올 수 없음

**해결**:
1. Supabase 프로젝트가 일시 정지되지 않았는지 확인
2. RLS 정책이 올바르게 설정되었는지 확인
3. Vercel 로그에서 에러 메시지 확인

### 빌드 오류

**문제**: Vercel에서 빌드가 실패함

**해결**:
1. 로컬에서 `npm run build` 실행해서 에러 확인
2. TypeScript 에러가 있다면 수정
3. Git push 후 Vercel에서 자동 재배포

## 📊 모니터링

### Vercel Analytics

Vercel은 기본적으로 간단한 분석 기능을 제공합니다:
- 페이지 뷰
- 고유 방문자
- 지역별 트래픽

### Supabase Dashboard

데이터베이스 사용량 모니터링:
1. Supabase > Reports
2. Database 사용량, API 요청 수 확인
3. 무료 플랜 한도 확인

## 🔄 업데이트 배포

코드를 수정하고 배포하는 방법:

```bash
# 코드 수정 후
git add .
git commit -m "Update: 기능 설명"
git push

# Vercel이 자동으로 감지하고 재배포
```

## 💰 비용

### 무료 플랜으로 가능한 것

**Vercel 무료 플랫**:
- 무제한 개인 프로젝트
- 월 100GB 대역폭
- 자동 HTTPS
- 충분히 MVP 테스트 가능

**Supabase 무료 플랜**:
- 500MB 데이터베이스
- 5GB 파일 저장소
- 월 50,000 MAU (활성 사용자)
- 충분히 초기 단계 운영 가능

### 유료 업그레이드 시점

다음과 같을 때 유료 플랜 고려:
- 월 방문자 10,000명 이상
- 데이터베이스 500MB 이상
- 커스텀 도메인 + 팀 협업 필요

**Vercel Pro**: $20/월
**Supabase Pro**: $25/월

## 🔐 보안 권장사항

### 프로덕션 환경에서:

1. **환경 변수 보호**
   - `.env.local`은 Git에 커밋하지 마세요
   - Vercel 환경 변수만 사용

2. **Supabase RLS 활성화**
   - 모든 테이블에 RLS 필수
   - 정책을 꼼꼼히 검토

3. **Rate Limiting**
   - Supabase는 기본적으로 rate limit 제공
   - 필요시 Vercel에서 추가 설정

4. **HTTPS 사용**
   - Vercel은 자동으로 HTTPS 제공
   - HTTP는 리다이렉트됨

## 📧 지원

배포 중 문제가 발생하면:

- [Vercel 문서](https://vercel.com/docs)
- [Supabase 문서](https://supabase.com/docs)
- [Next.js 문서](https://nextjs.org/docs)

---

**축하합니다! 🎉**

이제 비즐리 MVP가 전 세계에 공개되었습니다.
URL을 친구들과 공유하고 피드백을 받아보세요!

