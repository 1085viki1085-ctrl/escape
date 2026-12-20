# The Great Escape · 아스트라호

대항해시대 해양 판타지 세계관·인물 소개 사이트.

## GitHub Pages로 올리기

1. 새 저장소를 만들고 이 폴더 안의 파일을 **그대로** 올립니다.
   (`index.html`이 저장소 맨 위에 있어야 합니다.)
2. 저장소의 **Settings → Pages**에서
   Source를 `Deploy from a branch`, Branch를 `main` / `/(root)`로 저장합니다.
3. 1~2분 뒤 `https://아이디.github.io/저장소이름/` 에서 열립니다.

## 파일 구성

```
index.html        페이지 본문
style.css         디자인
script.js         국가·섬·인물 데이터와 수배지/상세창
assets/img/       배경·지도·로고 이미지
assets/por/       인물 초상 (영문 파일명)
```

## 고치는 법

- 인물 정보(별칭, 현상금, 죄목, 소개): `script.js`의 `GROUPS`
- 국가·섬 설명: `script.js`의 `NATIONS`, `ISLES`
- 이미지 교체: 같은 파일명으로 `assets/` 안의 파일을 덮어쓰기
