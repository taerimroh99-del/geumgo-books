# posts/ — 출판 노트 · 소식 데이터

`posts.js` 하나에 글 목록이 배열로 들어 있습니다. 새 글은 배열 **맨 앞에 객체 하나를 추가**하면 홈페이지 `#notes` 섹션과 카테고리 필터에 자동으로 나타납니다. (`index.html` 수정 불필요)

## 글 객체 필드

| 필드 | 필수 | 설명 |
|---|---|---|
| `id` | ✔ | 글 주소에 쓰는 영문 식별자 (`?note=<id>`로 바로 열림) |
| `category` | ✔ | `신간 소식` / `출판 가이드` / `창작 노트` 중 하나 |
| `title` | ✔ | 제목 (목록 카드와 모달 제목) |
| `excerpt` | ✔ | 목록 카드와 모달 상단의 한 줄 요약 |
| `date` | ✔ | 표시 날짜 예: `2026.12.29` |
| `readTime` | ✔ | 예: `4분` |
| `thumb` | – | 카드 썸네일 이미지 경로 (없으면 아래 타입 배너로 표시) |
| `thumbAlt` | – | 썸네일 대체 텍스트 |
| `typeNo` / `typeMark` / `typeLabel` / `typeVariant` | – | 썸네일이 없을 때 보여 줄 대표 배너 (`typeVariant`: `cream` 또는 `green`) |
| `blocks` | ✔ | 본문 블록 배열 (아래) |

## 본문 블록(`blocks`) 종류

```js
{ type: "h2", text: "소제목" }
{ type: "h3", text: "작은 소제목" }
{ type: "p",  text: "문단. <strong>굵은 글씨</strong> 같은 간단한 HTML 가능" }
{ type: "ul", items: ["항목 1", "항목 2"] }
{ type: "quote", text: "인용 문장" }
{ type: "callout", title: "박스 제목", paragraphs: ["문단"], items: ["목록"] }   // paragraphs·items 둘 다 선택
{ type: "table", head: ["구분", "A", "B"], rows: [["행 제목", "값", "값"]] }
```

## 새 글 추가 예시

```js
window.GEUMGO_POSTS.unshift({
  id: "mekkomi-book5",
  category: "신간 소식",
  title: "《메꼼아, ...》 출간 소식",
  excerpt: "한 줄 요약",
  date: "2027.01.10",
  readTime: "3분",
  thumb: "assets/새-썸네일.jpg",
  thumbAlt: "썸네일 설명",
  blocks: [
    { type: "p", text: "본문 첫 문단." },
    { type: "h2", text: "소제목" },
    { type: "ul", items: ["항목 1", "항목 2"] }
  ]
});
```
