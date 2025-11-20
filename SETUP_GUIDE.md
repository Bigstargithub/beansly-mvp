# 🚀 비개발자를 위한 상세 설정 가이드

이 문서는 코딩 경험이 없는 분들도 비즐리 MVP를 실행할 수 있도록 자세히 안내합니다.

## 📚 목차

1. [필요한 프로그램 설치](#1-필요한-프로그램-설치)
2. [프로젝트 다운로드](#2-프로젝트-다운로드)
3. [Supabase 설정](#3-supabase-설정)
4. [프로젝트 실행](#4-프로젝트-실행)
5. [관리자 계정 만들기](#5-관리자-계정-만들기)

---

## 1. 필요한 프로그램 설치

### Node.js 설치

Node.js는 JavaScript를 실행하는 프로그램입니다.

1. [Node.js 공식 웹사이트](https://nodejs.org/)에 접속
2. "LTS" 버전 다운로드 (추천)
3. 다운로드한 파일 실행하여 설치
4. 설치 완료 확인:
   - Windows: 시작 메뉴에서 "명령 프롬프트" 또는 "PowerShell" 실행
   - Mac: "터미널" 앱 실행
   - 다음 명령어 입력:
   ```bash
   node --version
   ```
   버전 번호가 나오면 성공! (예: v20.10.0)

### 코드 에디터 설치 (선택사항)

코드를 보거나 수정하려면 에디터가 필요합니다.

**VS Code 추천**:
1. [VS Code 다운로드](https://code.visualstudio.com/)
2. 설치 후 실행
3. "File" > "Open Folder"로 프로젝트 열기

---

## 2. 프로젝트 다운로드

### 방법 1: GitHub에서 다운로드

1. GitHub 리포지토리 페이지로 이동
2. 초록색 "Code" 버튼 클릭
3. "Download ZIP" 클릭
4. 다운로드한 ZIP 파일 압축 해제
5. 폴더 이름 확인 (예: `AI_beansly_mvp`)

### 방법 2: Git 사용 (개발자용)

```bash
git clone https://github.com/your-username/beansly-mvp.git
cd beansly-mvp
```

---

## 3. Supabase 설정

Supabase는 데이터베이스를 쉽게 사용할 수 있게 해주는 서비스입니다.

### 3.1 Supabase 계정 만들기

1. [Supabase.com](https://supabase.com) 접속
2. "Start your project" 클릭
3. GitHub 계정으로 로그인 (또는 이메일로 가입)

### 3.2 새 프로젝트 만들기

1. 로그인 후 "New Project" 클릭
2. 다음 정보 입력:
   - **Name**: beansly-mvp (원하는 이름)
   - **Database Password**: 안전한 비밀번호 입력 (꼭 기억하세요!)
   - **Region**: Northeast Asia (Seoul) 선택 (가장 가까운 지역)
   - **Pricing Plan**: Free 선택
3. "Create new project" 클릭
4. 2-3분 기다리기 (프로젝트 생성 중...)

### 3.3 API 키 복사하기

프로젝트가 생성되면:

1. 왼쪽 메뉴에서 "Settings" (톱니바퀴 아이콘) 클릭
2. "API" 클릭
3. 두 가지 값을 복사해야 합니다:

**Project URL**:
```
https://abcdefghijk.supabase.co
```
(예시입니다. 여러분의 URL은 다를 거예요!)

**anon public 키**:
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```
(매우 긴 문자열입니다)

### 3.4 환경 변수 파일 만들기

1. 프로젝트 폴더를 엽니다
2. `.env.local` 이름의 새 파일을 만듭니다
   - Windows: 메모장으로 만들고 "다른 이름으로 저장" > 파일 이름을 `.env.local`로, 파일 형식을 "모든 파일"로 선택
   - Mac: TextEdit 사용
3. 다음 내용을 붙여넣고 여러분의 값으로 교체:

```
NEXT_PUBLIC_SUPABASE_URL=여기에_Project_URL_붙여넣기
NEXT_PUBLIC_SUPABASE_ANON_KEY=여기에_anon_public_키_붙여넣기
```

**예시**:
```
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijk.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

4. 파일 저장

### 3.5 데이터베이스 테이블 만들기

1. Supabase 대시보드로 돌아가기
2. 왼쪽 메뉴에서 "SQL Editor" 클릭
3. "New query" 클릭
4. 프로젝트 폴더에서 `database-schema.sql` 파일 열기
5. 파일 내용을 **전체 복사**
6. Supabase SQL Editor에 **붙여넣기**
7. 오른쪽 아래 "Run" 버튼 클릭
8. 초록색 "Success" 메시지가 나오면 완료!

---

## 4. 프로젝트 실행

### 4.1 터미널/명령 프롬프트 열기

**Windows**:
1. 프로젝트 폴더를 파일 탐색기에서 엽니다
2. 주소창에 `cmd` 입력하고 Enter
3. 명령 프롬프트가 해당 폴더에서 열립니다

**Mac**:
1. Finder에서 프로젝트 폴더 열기
2. 폴더에서 우클릭 > "서비스" > "폴더에서 새로운 터미널"
   또는
3. 터미널 열고 `cd /프로젝트/경로` 입력

### 4.2 패키지 설치

터미널에서 다음 명령어 입력:

```bash
npm install
```

- 2-3분 정도 걸립니다
- 많은 텍스트가 스크롤됩니다 (정상입니다!)
- "added XXX packages" 메시지가 나오면 완료

### 4.3 개발 서버 실행

```bash
npm run dev
```

다음과 같은 메시지가 나타나면 성공:
```
  ▲ Next.js 15.0.0
  - Local:        http://localhost:3000
  - Ready in XXXms
```

### 4.4 웹사이트 열기

1. 웹 브라우저 (Chrome, Safari 등) 열기
2. 주소창에 입력: `http://localhost:3000`
3. 비즐리 홈페이지가 보이면 성공! 🎉

---

## 5. 관리자 계정 만들기

### 5.1 일반 사용자로 회원가입

1. 웹사이트에서 "회원가입" 클릭
2. 정보 입력:
   - 이름: 여러분의 이름
   - 이메일: 실제 이메일 주소
   - 비밀번호: 안전한 비밀번호
   - 전화번호, 주소: 원하는 대로
3. "회원가입" 버튼 클릭
4. 자동으로 로그인됩니다

### 5.2 관리자 권한 부여

1. Supabase 대시보드로 돌아가기
2. 왼쪽 메뉴에서 "Table Editor" 클릭
3. `profiles` 테이블 클릭
4. 방금 가입한 계정 찾기 (이메일로 확인)
5. `role` 컬럼을 더블클릭
6. `user`를 `admin`으로 변경
7. Enter 키 눌러서 저장

### 5.3 관리자 페이지 접속

1. 웹사이트로 돌아가기
2. 페이지 새로고침 (F5)
3. 상단 메뉴에 "관리자" 버튼이 나타나면 성공!
4. "관리자" 클릭하여 관리자 대시보드 접속

---

## 🎉 완료!

이제 비즐리 MVP를 로컬에서 실행할 수 있습니다!

### 다음 단계

1. **테스트해보기**
   - 일반 사용자로 구독 신청
   - 관리자로 승인
   - 배송 등록

2. **배포하기**
   - `DEPLOYMENT.md` 파일 참고
   - Vercel에 배포하면 인터넷에 공개됩니다

3. **커스터마이징**
   - 색상 변경: `tailwind.config.ts`
   - 텍스트 수정: 각 페이지 파일
   - 기능 추가: 개발자에게 문의

---

## ❓ 자주 묻는 질문

### Q: npm install이 실패해요

**A**: Node.js 버전을 확인하세요. 최소 v18 이상 필요합니다.
```bash
node --version
```

### Q: 3000번 포트가 이미 사용 중이라고 나와요

**A**: 다른 포트 사용:
```bash
npm run dev -- -p 3001
```
그리고 `http://localhost:3001`로 접속

### Q: 로그인이 안 돼요

**A**: 
1. `.env.local` 파일이 프로젝트 루트에 있는지 확인
2. Supabase URL과 Key가 정확한지 확인
3. 브라우저를 새로고침 (Ctrl+F5)

### Q: 데이터베이스 오류가 나요

**A**: 
1. Supabase에서 `database-schema.sql`을 다시 실행
2. Supabase 프로젝트가 정지되지 않았는지 확인

---

## 📞 도움이 필요하신가요?

- GitHub Issues에 질문 남기기
- IDEA.md와 AGENTS.md 참고
- README.md의 문제 해결 섹션 확인

**즐거운 개발 되세요! ☕**

