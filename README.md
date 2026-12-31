# Morning Essay — 사유와 묵상을 기록하는 웹 에세이 아카이브

SPA 기반의 개인 에세이·묵상 블로그 포트폴리오 프로젝트입니다.  
`public/db/posts.json`의 로컬 JSON 데이터를 활용해 총 20편의 글을 4개 카테고리로 구조화하고, React Router v6와 Redux Toolkit으로 라우팅·필터링·검색·북마크 기능을 구현했습니다.

## 데모 페이지
- **Live Demo:** https://Zeke2533.github.io/morning-essay

## 주요 기능
- **에세이 아카이빙 (20편):** `일상의 묵상`, `신학·인문`, `내러티브`, `공동체·사역` 4개 카테고리 기반 JSON 데이터 연동
- **카테고리 필터링 & 통합 검색:** 카테고리 탭 전환 및 제목·요약·본문·태그 실시간 검색
- **상세 읽기 페이지 (`useParams`):** URL 파라미터 기반 동적 라우팅 (`/post/:id`), 줄바꿈(`pre-line`) 및 태그 렌더링
- **북마크 & 영속화 (`Redux Toolkit` + `localStorage`):** 관심 글 북마크 토글, 전용 모아보기 페이지(`/bookmarks`), 새로고침 및 재접속 후에도 데이터 유지

## 기술 스택
| 구분 | 기술 구성 |
| :--- | :--- |
| Frontend | React, React Router v6, Redux Toolkit, React-Redux |
| Style | CSS (`Noto Serif KR` / `Noto Sans KR` 기반 에세이 레이아웃) |
| Data & Storage | Local JSON (`public/db/posts.json`), `localStorage` |
| Deployment | GitHub Pages (`gh-pages`) |

## 폴더 구조
```text
morning-essay/
├── public/
│   └── db/
│       └── posts.json          # 20편의 에세이 JSON 데이터
└── src/
    ├── App.js                  # HashRouter 기반 라우팅
    ├── index.js                # Redux Provider 연결
    ├── index.css               # 브런치스토리 감성 스타일시트
    ├── store/
    │   ├── store.js            # Redux 스토어 설정
    │   └── bookmarkSlice.js    # 북마크 토글 및 localStorage 동기화
    └── pages/
        ├── Home.jsx            # 메인 목록, 카테고리 필터, 통합 검색
        ├── PostDetail.jsx      # 상세 읽기 및 북마크 토글
        └── Bookmarks.jsx       # 북마크 모아보기 페이지