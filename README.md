# 예은라이프

This is a code bundle for 예은라이프. The original project is available at [Figma](https://www.figma.com/design/BiH9acuIzuI4huinD3Odbe/%EC%98%88%EC%9D%80%EB%9D%BC%EC%9D%B4%ED%94%84).

## Running the code

Run `npm i` to install the dependencies.

Run `npm run dev` to start the development server.

## Supabase 문의 기능 설정

문의 등록은 이제 Supabase Edge Function을 통해 처리됩니다.

### 1. 관리자 계정 만들기

1. Supabase Dashboard → `Authentication` → `Users`
2. 관리자 이메일/비밀번호 계정을 생성합니다.
3. 생성된 사용자의 `UUID`를 확인합니다.

### 2. 시크릿 설정

아래 값을 Supabase 프로젝트 시크릿에 설정합니다.

- `ADMIN_USER_IDS` 또는 `ADMIN_USER_EMAILS`
- `ADMIN_NOTIFICATION_EMAILS`
- `ADMIN_FROM_EMAIL`
- `RESEND_API_KEY`
- `SUPABASE_FUNCTIONS_ADMIN_TOKEN` (기존 `make-server-60b87be0` 보호용)
- `PUBLIC_SITE_ORIGIN` (예: `https://shinkiki.github.io`)

예시:

- `ADMIN_USER_IDS=11111111-2222-3333-4444-555555555555`
- `ADMIN_NOTIFICATION_EMAILS=admin@example.com`
- `ADMIN_FROM_EMAIL=예은라이프 <onboarding@resend.dev>`
- `SUPABASE_FUNCTIONS_ADMIN_TOKEN=충분히-긴-랜덤-토큰`
- `PUBLIC_SITE_ORIGIN=https://shinkiki.github.io`

### 3. Edge Function 배포

아래 두 함수를 배포해야 합니다.

- `inquiry-submit`
- `admin-inquiries`

또한 기존에 활성화된 `make-server-60b87be0`를 계속 사용할 경우, 하드닝된 코드를 다시 배포해야 합니다.

### 3-1. 관리자 화면 노출 정책

- 공개 배포에서는 `/admin` 화면이 자동으로 비활성화됩니다.
- 로컬 개발 환경(`npm run dev`)에서만 관리자 화면 링크와 라우트가 열립니다.

### 4. Resend 주의사항

- 개발 단계에서는 `onboarding@resend.dev`를 사용할 수 있습니다.
- 운영 환경에서는 Resend에서 검증한 발신 도메인/주소를 `ADMIN_FROM_EMAIL`에 넣어야 합니다.
  