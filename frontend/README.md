# Frontend

Next.js + shadcn/ui(vega style) 기반 클라이언트입니다.

## 구조

- `app/`: 페이지 및 API route
- `components/`: UI/섹션/레이아웃 컴포넌트
- `lib/`: 공통 유틸 (`createUniqueFileName` 포함)

## 파일 업로드

`POST /api/upload`
- FormData key: `file`
- Vercel Blob에 업로드
- 파일명은 `timestamp_uuid.ext` 형식으로 고유 생성

## AI 댓글

`POST /api/ai-comment`
- body: `{ "prompt": "..." }`
- Gemini 호출 결과를 댓글 텍스트로 반환
