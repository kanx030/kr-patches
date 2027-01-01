# 패치 배포 사이트

빌드 없이 그대로 올리는 정적 사이트. 내용은 `patches.js` 만 고치면 된다.

## 내용 고치기
- 사이트 이름·소개·후원 계좌: `patches.js` 의 `window.SITE`. `support` 의 은행·계좌번호·예금주를 적으면 후원 칸이 나오고, 비워 두면 "준비 중"으로 나온다. 금액 단계는 `tiers`.
- 패치 추가: `window.PATCHES` 에 항목을 하나 더 넣는다. `files` 의 `url` 이 비면 내려받기 단추가 안 나온다.
- 만들고 있는 것: `window.WIP` 에 같은 짜임으로 넣는다(내려받기 없이 소개만).
- 자작 게임: `window.GAMES` 에 같은 짜임으로 넣는다. 비우면 그 칸이 안 나온다.
- 미리 보기: `index.html` 을 브라우저로 연다.

## GitHub Pages 에 올리기
1. GitHub 에 공개 저장소를 만든다(예: `patches`).
2. 이 폴더를 그 저장소에 push 한다.
3. 저장소 Settings → Pages → Branch 를 `main` / `(root)` 로 정한다. 주소는 `https://<아이디>.github.io/<저장소>/`.
4. 패치 파일은 저장소의 Releases 에 올리고(파일당 2GB 까지) 그 주소를 `files` 의 `url` 에 넣는다.

## 올리지 않는 것
- 게임 원본과 게임 자료가 통째로 든 묶음. 패치는 원본이 있어야 적용되는 차분 파일로 올린다.
- 게임 로고·화면 그림은 넣지 않았다. 넣을 때는 직접 찍은 화면 몇 장 정도로.

## 쓰는 것
- `qrcode.js`: QR Code Generator for JavaScript (Kazuhiko Arase, MIT).

## 고친 뒤 바로 보이게
- `index.html` 의 `?v=숫자` 네 곳을 새 숫자로 바꿔 올린다. 안 바꾸면 방문자 브라우저가 옛 파일을 10분쯤 더 쓴다.

## 제보 이메일 바꾸기
주소를 그대로 적지 않고 가려 적는다(`contactCode`). 브라우저 개발자 도구 콘솔에서 아래를 돌려 나온 글자를 넣는다.

```js
btoa("새주소").split("").reverse().join("")
```

## 영어·일본어판
- `en/index.html`, `ja/index.html` 은 `python tools/make_lang.py` 가 만든다. `index.html` 의 글을 고치면 그 안의 표도 고치고 다시 돌린다(빠진 글이 있으면 멈춤).
- 항목 글은 `patches.js` 각 항목의 `en`, `ja`. 없으면 한국어로 나온다. 단추·상태 글은 `i18n.js`.
- 해외 후원 창구: `patches.js` 의 `support.overseas.url`. 토스 후원과 따로 나온다.
