# L'ARC EN CIEL 소문설계 1~4주차

라르크앙씨엘의 브랜딩 과제를 한눈에 볼 수 있도록 정리한 반응형 아카이브입니다.

- 1주차: 경험 주선자 시장과 욕구 정의
- 2주차: 가치선언문, 소문문장, MEMORY CARD
- 3주차: MASS · ON · 콘텐츠 지시서
- 4주차: 자기선언, 소문 저장소, 반복 가능한 콘텐츠 시스템

## 공개 페이지

GitHub Pages는 `main` 브랜치의 `/docs` 폴더를 사용합니다.

## 로컬 실행

```bash
npm ci
npm run dev
```

## 검증 및 정적 페이지 생성

```bash
npm test
```

명령이 성공하면 GitHub Pages용 파일이 `docs/`에 생성됩니다.

## 주요 파일

- `app/page.tsx`: 페이지 콘텐츠와 구조
- `app/globals.css`: 반응형 디자인
- `scripts/export-static.mjs`: GitHub Pages용 정적 파일 생성
- `tests/rendered-html.test.mjs`: 콘텐츠와 배포 산출물 검증

