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
4. SQL Editor 또는 테이블 편집기에서 `public.profiles.role` 값을 `admin` 으로 설정합니다.

예시 SQL:

```sql
update public.profiles
set role = 'admin'
where id = '11111111-2222-3333-4444-555555555555';
```

### 2. 시크릿 설정

아래 값은 문의 메일/기존 레거시 관리자 판정 호환용으로 사용됩니다.

- `ADMIN_USER_IDS` 또는 `ADMIN_USER_EMAILS` (선택 사항, 기존 방식 호환용)
- `ADMIN_NOTIFICATION_EMAILS` (선택 사항, `profiles.role='admin'` 이메일 조회 실패 시 fallback)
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

### 2-1. 문의 메일 수신 대상

- 문의 메일은 기본적으로 `public.profiles.role = 'admin'` 인 모든 사용자 이메일로 발송됩니다.
- `profiles.email` 값은 `auth.users.email` 과 동기화됩니다.
- 관리자 role 이메일을 조회할 수 없거나 비어 있을 때만 `ADMIN_NOTIFICATION_EMAILS` 를 fallback 으로 사용합니다.

### 3. Edge Function 배포

아래 두 함수를 배포해야 합니다.

- `inquiry-submit`
- `admin-inquiries`

또한 기존에 활성화된 `make-server-60b87be0`를 계속 사용할 경우, 하드닝된 코드를 다시 배포해야 합니다.

### 3-1. 관리자 화면 노출 정책

- `/admin` 화면은 배포 환경에서도 직접 URL로 접근할 수 있습니다.
- 실제 조회/수정 권한은 Supabase 로그인 세션과 `public.profiles.role = 'admin'` 여부로 제어됩니다.
- 상단 네비게이션에는 관리자 링크를 노출하지 않으며, 필요한 경우 직접 `/admin` URL로 접근합니다.

### 4. Resend 주의사항

- 개발 단계에서는 `onboarding@resend.dev`를 사용할 수 있습니다.
- 운영 환경에서는 Resend에서 검증한 발신 도메인/주소를 `ADMIN_FROM_EMAIL`에 넣어야 합니다.
  