# 도서출판 금고 (GEUMGO) — 공식 홈페이지 시안

`books.rohtaerim.com` (예정)에 올릴 **단일 정적 사이트** 시안입니다. 외부 저장소·배포는 아직 하지 않았습니다.

## 폴더 구조

```
geumgo-books/
├── index.html          # 첫 화면 전체 (히어로 · 도서 · 제작 의뢰 · 이야기금고 · 출판 노트 · 소개 · 문의)
├── styles.css          # 디자인 시스템 (아이보리·크림 · 차콜 · 브론즈 · 딥 포레스트 그린, 반응형)
├── app.js              # 모바일 메뉴 · 노트 필터 · 글 상세 모달 · 딥링크(?note=<id>)
├── posts/
│   ├── posts.js        # 출판 노트 글 데이터 (새 글은 여기 맨 앞에 추가)
│   └── README.md       # 글 객체·블록 작성법
└── assets/             # 실제 이미지 (원본을 웹용으로 최적화 + WebP)
    ├── diff-cover.png/.webp            # 《다르지만 괜찮아》 앞표지 (860px · 실물 펼침 표지 오른쪽 절반)
    ├── diff-page02.jpg/.webp           # 《다르지만 괜찮아》 본문 미리보기 ① (800px)
    ├── diff-page03.jpg/.webp           # 《다르지만 괜찮아》 본문 미리보기 ②
    ├── diff-page04.jpg/.webp           # 《다르지만 괜찮아》 본문 미리보기 ③
    ├── diff-page05.jpg/.webp           # 《다르지만 괜찮아》 본문 미리보기 ④
    ├── mekkomi-book4-cover.png/.webp   # 《메꼼아, 도형·시계 찾아줘!》 표지 (860px)
    ├── mekkomi-book4-cover-thumb.jpg   # 노트 카드용 표지 썸네일
    ├── preview-bakery.jpg/.webp        # 1장 동네 빵집 숨은그림 미리보기
    ├── preview-workbook.jpg/.webp      # 1장 짝꿍 워크북 미리보기
    ├── iyagi-geumgo-logo.png/.webp     # 이야기금고 확정 로고 (720px, #academy 섹션)
    ├── iyagi-geumgo-mark.png/.webp     # 이야기금고 마크 (이전 푸터용, 현재 미사용)
    ├── geumgo-logo.png/.webp           # 도서출판 금고 공식 로고(3번 가로형, 투명 배경) — 헤더
    ├── geumgo-logo-light.png/.webp     # 딥 그린 푸터용 밝은 크림+골드 로고
    ├── geumgo-logo-mark.png/.webp      # 책등 아치 + 열쇠구멍 심볼 단독 (256px)
    ├── favicon.png                     # 파비콘 (딥 그린 타일 + 밝은 마크, 512px)
    └── apple-touch-icon.png            # iOS 홈 화면 아이콘 (180px)
```

## 로컬에서 보기

```bash
cd geumgo-books
python3 -m http.server 8765
# 브라우저에서 http://127.0.0.1:8765/ 열기
```

`index.html`을 파일로 직접 열어도 동작합니다(글 데이터는 `posts/posts.js`로 로드).

## 글 상세 모달 바로 열기

`/?note=mekkomi-book4` · `/?note=pod-binding-guide` · `/?note=good-childrens-book`

## 참고

- 외부 폰트: Google Fonts(`Noto Serif KR`, `Cormorant Garamond`) + Pretendard CDN(jsDelivr).
- 외부 링크: 네이버 스마트스토어 마케팅 링크(`https://mkt.shopping.naver.com/link/6b363bb5d5ca0b1a215da456`) · 카카오톡 1:1 오픈채팅(`https://open.kakao.com/o/ssf4mB3i`) · 크몽(`https://kmong.com/gig/731831`) · 네이버 블로그 · 네이버 카페 (모두 새 창 `target="_blank" rel="noopener noreferrer"`).
- 제작 의뢰 채널: `#commission` 카드와 푸터 CTA는 **네이버 스마트스토어(골드) + 카카오톡(라이트)** 두 버튼이 중심이고, 크몽은 카드 아래 작은 링크(`.kmong-more`)와 푸터 링크 그리드에 보조로 남깁니다. 푸터 링크 그리드는 스마트스토어 카드(`.footer-link--smartstore`, 2열 전체 폭) + 기존 4장(2×2) 구조입니다.
- 크몽 제작 패키지 구성(1권 50P / 2권 50P / 50~200P)은 2026-12-29 실제 크몽 페이지(`https://kmong.com/gig/731831`) 기준이며, 홈페이지에는 가격을 표시하지 않고 크몽 서비스 페이지에서 확인하도록 안내합니다.
- 《다르지만 괜찮아》 출판 정보(ISBN 979-11-999040-1-9 · 정가 15,500원 · 지은이 노희옥)는 2026-12-29 실제 출간 표지 펼침(뒷표지)에서 확인한 내용입니다.
- 배포 전 남은 일: GitHub 저장소 생성 → push → Vercel(무료) 또는 GitHub Pages 연결 → 가비아 DNS에 `books.rohtaerim.com` CNAME 추가.
