// 이 파일만 고치면 사이트 내용이 바뀝니다.
window.SITE = {
  title: "칸스의 한글패치 보관소",          // 사이트 이름
  intro: "정식 발매판이라 해도 믿을 만큼, 작은 부분까지 한글로 옮깁니다.",
  author: "",                        // 제작자 이름(비우면 표시 안 함)
  contact: "",                       // 쓰지 않음(주소가 그대로 드러남)
  contactCode: "=02bj5iclZXYuBEeuF2a",   // 제보 이메일을 가려 적은 것. 만드는 법은 README
  // 후원 계좌: account 를 비워 두면 "준비 중"으로 나옵니다. 세 칸은 직접 적어 넣으세요.
  support: {
    bank: "토스뱅크",      // 은행 이름
    account: "1001-1387-5766",   // 계좌번호
    holder: "김*현",    // 예금주
    tiers: [
      { name: "커피 한 잔", amount: 2000 },
      { name: "커피 다섯 잔", amount: 10000 },
      { name: "든든한 한 끼", amount: 30000 }
    ]
  }
};

// status: "배포 중" | "준비 중" | "작업 중"
// video: 소개 영상 주소(있으면 대표 그림을 눌러 영상으로 감).
// gallery: 그림 여러 장(대표 그림 아래 작은 그림 줄, 누르면 바뀜).
// image: 대표 그림(img 폴더, 비우면 그림 없이 나옴).
// report: 오류 제보 주소(비우면 링크가 안 나옴).
// files: 단추. url 이 비면 나오지 않습니다. plain: true 는 테두리만 있는 단추.
window.PATCHES = [
  {
    title: "전국BASARA HD 컬렉션 한글 패치",
    image: "img/basara-hd.jpg",
    platform: "PS3",
    version: "v1.1",
    date: "2026-12-27",
    status: "배포 중",
    summary: "전국 바사라, 2, 2 영웅외전 세 편의 대사·메뉴·그림 글자·음성 자막을 한글로 옮겼습니다. RPCS3용과 PS3 실기용을 골라 만듭니다.",
    needs: "PS3 일본판 원본 (BLJM-60488)",
    howto: [],
    files: [
      { name: "패치 받기", url: "https://github.com/kanx030/sengoku-basara-hd-ps3-kr/releases/latest" },
      { name: "설명·적용 방법", url: "https://github.com/kanx030/sengoku-basara-hd-ps3-kr#readme", plain: true }
    ],
    report: "https://github.com/kanx030/sengoku-basara-hd-ps3-kr/issues/new",
    notes: []
  },
  {
    title: "전국BASARA 사나다 유키무라전 한글 패치",
    image: "img/sanada.jpg",
    platform: "PS3",
    version: "v1.2",
    date: "2026-12-27",
    status: "배포 중",
    summary: "대사·메뉴·그림 글자·동영상·컷신 음성 자막까지 한글로 옮겼습니다.",
    needs: "PS3 일본판 원본 (BLJM-61332)",
    howto: [],
    files: [
      { name: "패치 받기", url: "https://github.com/kanx030/sengoku-basara-sanada-ps3-kr/releases/latest" },
      { name: "설명·적용 방법", url: "https://github.com/kanx030/sengoku-basara-sanada-ps3-kr#readme", plain: true }
    ],
    report: "https://github.com/kanx030/sengoku-basara-sanada-ps3-kr/issues/new",
    notes: []
  },
  {
    title: "월하의 야상곡 얼티메이트 개조판 절망의 하모니",
    image: "img/sotn-hod.jpg",
    platform: "PS1",
    version: "v1.0.2",
    date: "2026-12-25",
    status: "배포 중",
    summary: "얼티메이트 한글판에 하모니 오브 디스페어의 영웅 다섯 자리와 시리즈 보스 55를 더한 한글 개조판. 에뮬레이터 전용(8MB RAM 필수).",
    needs: "SOTN Ultimate v1.5 원본 또는 기본 한글판 (v2.0~v2.3)",
    howto: [],
    files: [
      { name: "패치 받기", url: "https://github.com/kanx030/sotn-ultimate-hod-ps1-kr/releases/latest" },
      { name: "설명·적용 방법", url: "https://github.com/kanx030/sotn-ultimate-hod-ps1-kr#readme", plain: true }
    ],
    report: "https://github.com/kanx030/sotn-ultimate-hod-ps1-kr/issues/new",
    notes: []
  },
  {
    title: "악마성 드라큘라 X 월하의 야상곡 얼티메이트 한글 패치",
    image: "img/sotn-ult.jpg",
    platform: "PS1",
    version: "v2.3",
    date: "2026-11-22",
    status: "배포 중",
    summary: "팬 개조판 SOTN Ultimate v1.5 의 대사·메뉴·아이템·지역 이름·화면 그림을 한글로 옮겼습니다. 음성 설정마다 대본을 따로 맞췄습니다.",
    needs: "SOTN Ultimate (PS1 Version) v1.5",
    howto: [],
    files: [
      { name: "패치 받기", url: "https://github.com/kanx030/sotn-ultimate-ps1-kr/releases/latest" },
      { name: "설명·적용 방법", url: "https://github.com/kanx030/sotn-ultimate-ps1-kr#readme", plain: true }
    ],
    report: "https://github.com/kanx030/sotn-ultimate-ps1-kr/issues/new",
    notes: []
  },
  {
    title: "창궁홍련대 황무출격 한글 패치",
    image: "img/soukyuu.jpg",
    platform: "PS1",
    version: "v1.0",
    date: "2026-11-14",
    status: "배포 중",
    summary: "메뉴·신문·동영상 속 글자를 모두 한글로 옮기고, 무전과 동영상 음성을 한국어로 새로 녹음했습니다. 모든 음성에 한글 자막이 나옵니다.",
    needs: "PS1 일본판 원본 (SLPS-01172)",
    howto: [],
    files: [
      { name: "패치 받기", url: "https://github.com/kanx030/soukyuu-gurentai-ps1-kr/releases/latest" },
      { name: "설명·적용 방법", url: "https://github.com/kanx030/soukyuu-gurentai-ps1-kr#readme", plain: true }
    ],
    report: "https://github.com/kanx030/soukyuu-gurentai-ps1-kr/issues/new",
    notes: []
  }
];

// 지금 만들고 있는 것. 짜임은 위와 같습니다(내려받기 단추 없이 소개만).
window.WIP = [
  {
    title: "월하의 야상곡 얼티메이트 절망의 하모니 포팅",
    image: "img/sotn-pc.jpg",
    platform: "윈도우 · 안드로이드",
    version: "",
    date: "",
    status: "작업 중",
    summary: "PS1 개조판 절망의 하모니를 에뮬레이터 없이 윈도우 PC와 안드로이드에서 바로 실행되게 옮기는 작업. 16:9 와이드 화면, 고해상도 그림, 실시간 3D 컷신, 새 구역과 추가 보스를 넣고, 대사 전체를 한국어 음성으로 녹음했습니다. 1.0 준비 중.",
    needs: "",
    howto: [],
    video: "https://www.youtube.com/watch?v=MxQmj_UAddQ",
    files: [{ name: "▶ 소개 영상 보기", url: "https://www.youtube.com/watch?v=MxQmj_UAddQ" }],
    notes: []
  },
  {
    title: "파이널 판타지 VI HD-2D",
    image: "img/ff6/01.jpg",
    gallery: ["img/ff6/01.jpg", "img/ff6/02.jpg", "img/ff6/03.jpg", "img/ff6/04.jpg", "img/ff6/05.jpg"],
    platform: "윈도우 · 안드로이드",
    version: "",
    date: "",
    status: "작업 중",
    summary: "파이널 판타지 VI의 마을·던전·월드맵·전투 무대를 입체로 다시 세워 HD-2D 풍으로 바꾸는 작업입니다. 카메라를 돌려 볼 수 있고 여덟 방향으로 걸을 수 있습니다. 원작에 없던 한국어 풀더빙을 목표로 제작 중이며, 그 밖에도 여러 추가 요소를 계획하고 있습니다. 윈도우 PC와 안드로이드용으로 만들고 있습니다.",
    needs: "",
    howto: [],
    files: [],
    notes: []
  }
];

// 직접 만든 게임. 짜임은 위와 같습니다.
window.GAMES = [
  {
    title: "일루전 포스 (ILLUSION FORCE)",
    image: "img/illusion.jpg",
    platform: "윈도우 · 안드로이드",
    version: "베타 1.0.9",
    date: "2026-11-28",
    status: "배포 중",
    summary: "가로와 세로 스크롤을 오가는 오리지널 슈팅 게임. 15개 언어, 한국어 음성.",
    needs: "",
    howto: [],
    files: [
      { name: "게임 받기", url: "https://github.com/kanx030/illusion-force/releases" },
      { name: "소개", url: "https://github.com/kanx030/illusion-force#readme", plain: true }
    ],
    report: "https://github.com/kanx030/illusion-force/issues/new",
    notes: []
  }
];
