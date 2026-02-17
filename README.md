# Camera Community

장비 중심 사진/카메라 커뮤니티 모노레포입니다.

## 구조

- `frontend`: Next.js + shadcn/ui 기반 클라이언트
- `backend`: API 서버 + Neon(PostgreSQL) 스키마/도메인 라우트

## 핵심 설계

- 프론트/백엔드 분리
- 장비 DB 중심 도메인 모델
- 갤러리/커뮤니티 등록 직후 AI 1빠 댓글 비동기 처리
- Vercel Blob 업로드 시 고유 파일명 생성

## 시작

```bash
npm install
npm run dev:frontend
npm run dev:backend
```
