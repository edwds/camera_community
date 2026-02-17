# API Route Structure

Base: `/api`

- `POST /auth/signup`
- `POST /auth/login`

- `GET /gear/cameras`
- `GET /gear/cameras/:cameraId`
- `GET /gear/cameras/:cameraId/prices`
- `GET /gear/cameras/:cameraId/photos`
- `GET /gear/cameras/:cameraId/reviews`
- `GET /gear/lenses`
- `GET /gear/lenses/:lensId`
- `GET /gear/lenses/:lensId/photos`
- `GET /gear/films`
- `GET /gear/accessories`

- `GET /gallery/posts`
- `POST /gallery/posts`
- `GET /gallery/posts/:postId`
- `POST /gallery/posts/:postId/comments`

- `GET /community/threads`
- `POST /community/threads`
- `GET /community/threads/:threadId`
- `POST /community/threads/:threadId/posts`

- `GET /mypage/profile`
- `GET /mypage/gears`
- `GET /mypage/activities/gallery`
- `GET /mypage/activities/community`

- `GET /ai/personas`
- `POST /ai/comments/jobs`
- `POST /ai/comments/jobs/:jobId/process`

- `GET /market/prices`
- `POST /market/collect/:source`
