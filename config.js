/**
 * Nature Green Wedding Invitation Configuration
 *
 * 이 파일에서 청첩장의 모든 정보를 수정할 수 있습니다.
 * 이미지는 설정이 필요 없습니다. 아래 폴더에 순번 파일명으로 넣으면 자동 감지됩니다.
 *
 * 이미지 폴더 구조 (파일명 규칙):
 *   images/hero/1.jpg      - 메인 사진 (1장, 필수)
 *   images/story/1.jpg, 2.jpg, ...  - 스토리 사진들 (순번, 자동 감지)
 *   images/gallery/1.jpg, 2.jpg, ... - 갤러리 사진들 (순번, 자동 감지)
 *   images/location/1.jpg  - 약도/지도 이미지 (1장)
 *   images/og/1.jpg        - 카카오톡 공유 썸네일 (1장)
 */

const CONFIG = {
  // ── 초대장 열기 ──
  useCurtain: false,  // 초대장 열기 화면 사용 여부 (true: 사용, false: 바로 본문 표시)

  // ── 메인 (히어로) ──
  groom: {
    name: "홍승한",
    nameEn: "Groom",
    father: "홍종우",
    mother: "박혜숙",
    fatherDeceased: false,
    motherDeceased: false
  },

  bride: {
    name: "최유빈",
    nameEn: "Bride",
    father: "최기환",
    mother: "강미애",
    fatherDeceased: false,
    motherDeceased: false
  },

  wedding: {
    date: "2027-05-29",
    time: "11:00",
    venue: "여의도 웨딩컨벤션",
    hall: "",
    address: "서울특별시 영등포구 여의대로 14 KT빌딩",
    tel: "02-761-3800",
    mapLinks: {
      kakao: "https://map.kakao.com/place/8011957",
      naver: "https://map.naver.com/p/entry/place/11865877?c=15.00,0,0,0,dh&placePath=%2Fhome%3Ffrom%3Dmap%26fromPanelNum%3D1%26additionalHeight%3D76%26timestamp%3D202612261918%26locale%3Dko%26svcName%3Dmap_pcv5"
    }
  },

  // ── 인사말 ──
  greeting: {
    title: "소중한 분들을 초대합니다",
    content: "서로 다른 길을 걸어온 두 사람이\n이제 같은 길을 함께 걸어가려 합니다.\n\n저희의 새로운 시작을\n축복해 주시면 감사하겠습니다."
  },

  // ── 우리의 이야기 ──
  story: {
    title: "우리의 이야기",
    content: "함께 하는 열 세번째 봄,\n부부로서 새로운 시작을 맞이하게 됐습니다.\n\n따뜻한 마음으로 오셔서\n저희의 새로운 시작을\n축복해 주시면 감사하겠습니다."
  },

  // ── 오시는 길 ──
  // (mapLinks와 캘린더는 location 섹션 내에 포함)

  // ── 마음 전하실 곳 ──
  accounts: {
    groom: [
      { role: "신랑", name: "홍승한", bank: "농협은행", number: "302-1489-0438-31" },
      { role: "신랑 아버지", name: "홍종우", bank: "은행명", number: "계좌번호" },
    ],
    bride: [
      { role: "신부", name: "최유빈", bank: "국민은행", number: "457002-01-398573" },
{ role: "신부 아버지", name: "최기환", bank: "은행명", number: "계좌번호" },
{ role: "신부 어머니", name: "강미애", bank: "국민은행", number: "201502-04-020362" },
    
    ]
  },

  // ── 링크 공유 시 나타나는 문구 ──
  meta: {
    title: "신랑 ♥ 신부 결혼합니다",
    description: "2027년 5월 29일, 소중한 분들을 초대합니다."
  }
};
