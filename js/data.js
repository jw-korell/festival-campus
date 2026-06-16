// Festival Campus - Static Mockup Data

const festivalData = {
  // 1. 축제 행사 일정 데이터 (10개)
  events: [
    {
      id: "ev-1",
      title: "개막식 & 동아리 연합 공연",
      date: "Day 1 (6/24)",
      dateKey: "day1",
      time: "14:00 - 16:30",
      location: "민주광장 서브무대",
      locationId: "loc-2",
      description: "축제의 시작을 알리는 공식 개막 선언과 함께 교내 댄스, 밴드, 아카펠라 동아리들의 열정적인 오프닝 공연이 펼쳐집니다.",
      category: "공연"
    },
    {
      id: "ev-2",
      title: "대동제 합동 응원 오리엔테이션",
      date: "Day 1 (6/24)",
      dateKey: "day1",
      time: "17:00 - 18:30",
      location: "대운동장 메인무대",
      locationId: "loc-1",
      description: "웅장한 오케스트라 사운드와 함께하는 고려대학교 응원단의 응원 OT! 신입생과 재학생 모두가 하나 되는 뜨거운 응원 문화를 직접 체험하세요.",
      category: "응원제"
    },
    {
      id: "ev-3",
      title: "아티스트 전야제 콘서트 (1부)",
      date: "Day 1 (6/24)",
      dateKey: "day1",
      time: "19:30 - 21:30",
      location: "대운동장 메인무대",
      locationId: "loc-1",
      description: "축제 첫날의 밤을 뜨겁게 달굴 초청 아티스트들의 특별 라이브 무대! 감성 힙합과 파워풀한 보컬 퍼포먼스가 어우러집니다.",
      artistIds: ["art-5"], // 박재범
      category: "아티스트 공연"
    },
    {
      id: "ev-4",
      title: "낭만 한 스푼, 야간 돗자리 영화제",
      date: "Day 1 (6/24)",
      dateKey: "day1",
      time: "22:00 - 24:00",
      location: "애기능 동산 쉼터",
      locationId: "loc-4",
      description: "밤하늘의 별을 보며 잔디밭 위 돗자리에 누워 감상하는 감성 영화 상영회. 팝콘과 시원한 음료가 제공됩니다.",
      category: "이벤트"
    },
    {
      id: "ev-5",
      title: "다람쥐길 스트릿 버스킹 리그",
      date: "Day 2 (6/25)",
      dateKey: "day2",
      time: "13:00 - 15:30",
      location: "다람쥐길 푸드트럭존",
      locationId: "loc-5",
      description: "울창한 다람쥐길 나무 그늘 아래에서 펼쳐지는 인디 뮤지션들과 대학생 싱어송라이터들의 감성 버스킹 경연대회.",
      category: "공연"
    },
    {
      id: "ev-6",
      title: "KU e-스포츠 토너먼트 결승전",
      date: "Day 2 (6/25)",
      dateKey: "day2",
      time: "16:00 - 18:30",
      location: "민주광장 서브무대",
      locationId: "loc-2",
      description: "초대형 스크린으로 생중계되는 리그 오브 레전드 및 발로란트 교내 최강자전 결승! 프로 해설진의 중계와 풍성한 관객 경품이 함께합니다.",
      category: "이벤트"
    },
    {
      id: "ev-7",
      title: "아티스트 본행사 메인 스테이지 (2부)",
      date: "Day 2 (6/25)",
      dateKey: "day2",
      time: "19:00 - 21:30",
      location: "대운동장 메인무대",
      locationId: "loc-1",
      description: "가장 핫한 대세 아이돌과 감성 밴드가 출격하는 둘째 날 메인 공연! 잊지 못할 여름 밤의 추억을 선사합니다.",
      artistIds: ["art-1", "art-3"], // 네온세라핌, 잔나비
      category: "아티스트 공연"
    },
    {
      id: "ev-8",
      title: "Midnight EDM DJ 클럽 파티",
      date: "Day 2 (6/25)",
      dateKey: "day2",
      time: "21:30 - 23:30",
      location: "대운동장 메인무대",
      locationId: "loc-1",
      description: "글로벌 테크하우스 DJ와 함께 대운동장을 거대한 야외 클럽으로 탈바꿈시킬 광란의 레이브 파티! 화려한 레이저 쇼가 펼쳐집니다.",
      artistIds: ["art-6"], // 페기 구
      category: "아티스트 공연"
    },
    {
      id: "ev-9",
      title: "입실렌티 지·야의 함성 응원제",
      date: "Day 3 (6/26)",
      dateKey: "day3",
      time: "15:00 - 19:00",
      location: "녹지운동장 특설무대",
      locationId: "loc-1", // 지도상 메인무대와 동일 연동 처리
      description: "축제의 꽃, 붉은 함성으로 가득 차는 고려대학교 최고의 전통 대학 응원 축제! 지축을 박차고 포효하는 호랑이의 기상을 느껴보세요.",
      category: "응원제"
    },
    {
      id: "ev-10",
      title: "입실렌티 피날레 아티스트 콘서트 & 불꽃놀이",
      date: "Day 3 (6/26)",
      dateKey: "day3",
      time: "19:30 - 23:00",
      location: "녹지운동장 특설무대",
      locationId: "loc-1",
      description: "축제의 대단원을 장식할 국내 최정상급 아티스트들의 라이브 피날레 릴레이와 밤하늘을 수놓는 대형 음악 불꽃놀이 쇼.",
      artistIds: ["art-2", "art-4"], // 빈지노, 아이유
      category: "아티스트 공연"
    }
  ],

  // 2. 아티스트 데이터 (6명)
  artists: [
    {
      id: "art-1",
      name: "네온세라핌 (Neon Seraphim)",
      genre: "댄스 / K-POP",
      performanceTime: "Day 2 (6/25) 20:00",
      location: "대운동장 메인무대",
      image: "images/artist_neon_seraphim.png",
      description: "독보적인 퍼포먼스와 당당하고 트렌디한 콘셉트로 글로벌 음원 차트를 휩쓸고 있는 최고의 5인조 신인 걸그룹. 화려한 네온 조명 아래 숨막히는 칼군무를 선보입니다.",
      hits: ["UNFORGIVEN", "FEARLESS", "ANTIFRAGILE", "EASY"],
      instagram: "@neon_seraphim_mock"
    },
    {
      id: "art-2",
      name: "빈지노 (Beenzino)",
      genre: "힙합 / 랩",
      performanceTime: "Day 3 (6/26) 21:30",
      location: "녹지운동장 특설무대",
      image: "images/artist_beenzino.png",
      description: "감각적인 비트와 예술적이고 위트 넘치는 딜리버리로 한국 힙합 씬의 정점에 서 있는 래퍼. 깊이 있는 가사와 자유분방한 에너지를 관객들과 함께 나눕니다.",
      hits: ["Aqua Man", "Dali, Van, Picasso", "Travel Traveler", "Break"],
      instagram: "@realisshoman"
    },
    {
      id: "art-3",
      name: "잔나비 (Jannabi)",
      genre: "인디 / 모던 록",
      performanceTime: "Day 2 (6/25) 19:00",
      location: "대운동장 메인무대",
      image: "images/artist_jannabi.png",
      description: "아날로그 감성의 따스함과 청춘의 서정적인 면모를 멜로디에 실어 보내는 독보적인 밴드. 보컬 최정훈의 허스키하고 감성적인 보이스와 떼창 유발 명곡들이 대운동장을 가득 채웁니다.",
      hits: ["주저하는 연인들을 위해", "뜨거운 여름밤은 가고 남은 건 볼품없지만", "가을밤에 든 생각"],
      instagram: "@bandjannabi"
    },
    {
      id: "art-4",
      name: "아이유 (IU)",
      genre: "발라드 / 팝",
      performanceTime: "Day 3 (6/26) 20:30",
      location: "녹지운동장 특설무대",
      image: "images/artist_iu.png",
      description: "대한민국 음악계를 대표하는 최고의 여성 싱어송라이터이자 국민 가수. 폭넓은 음악적 스펙트럼과 마음을 어루만지는 맑고 깊은 음색으로 감동과 위로의 무대를 선물합니다.",
      hits: ["좋은 날", "밤편지", "Love wins all", "너랑 나", "에잇"],
      instagram: "@dlwlrma"
    },
    {
      id: "art-5",
      name: "박재범 (Jay Park)",
      genre: "R&B / 힙합 / 댄스",
      performanceTime: "Day 1 (6/24) 20:00",
      location: "대운동장 메인무대",
      image: "images/artist_jaypark.png",
      description: "무대 위의 절대 강자! 소울 가득한 알앤비 보컬부터 시선을 사로잡는 화려한 비보잉 댄스, 힙합 플로우까지 모두 소화하는 대체 불가능한 트렌드세터.",
      hits: ["몸매 (MOMMAE)", "All I Wanna Do", "좋아 (JOAH)", "Ganadara"],
      instagram: "@moresojuplease"
    },
    {
      id: "art-6",
      name: "페기 구 (Peggy Gou)",
      genre: "EDM / 하우스",
      performanceTime: "Day 2 (6/25) 22:00",
      location: "대운동장 메인무대",
      image: "images/artist_peggygou.png",
      description: "전 세계를 무대로 활약하며 테크 하우스 씬의 트렌드를 선도하는 글로벌 아이코닉 DJ 및 프로듀서. 감각적인 하우스 비트와 트로피컬한 무드로 대대적인 댄스 피버를 선사합니다.",
      hits: ["It Makes You Forget", "Starry Night", "(It Goes Like) Nanana"],
      instagram: "@peggygou_"
    }
  ],

  // 3. 주점 데이터 (8개)
  pubs: [
    {
      id: "pub-1",
      dept: "영어영문학과",
      title: "셰익스피어의 펍 (Shakespeare's Pub)",
      time: "17:00 - 02:00",
      location: "학생회관 앞 주점거리 A구역",
      locationId: "loc-3",
      status: "busy", // 'normal' (여유), 'busy' (혼잡), 'waiting' (대기중)
      statusText: "🔥 혼잡 (대기 약간)",
      introduction: "영국 고전 정통 펍 분위기에서 즐기는 트렌디한 퓨전 요리와 이색 시그니처 칵테일 전통주!",
      menu: [
        { name: "로미오의 바삭 치즈 감자전", price: "15,000원" },
        { name: "줄리엣의 달콤 꿀막걸리", price: "6,000원" },
        { name: "햄릿의 고뇌 어묵탕 (얼큰/맑은)", price: "13,000원" },
        { name: "베니스의 상인 모듬 소시지", price: "14,000원" }
      ]
    },
    {
      id: "pub-2",
      dept: "컴퓨터학과",
      title: "Stack Overflow (개발자 포차)",
      time: "18:00 - 03:00",
      location: "학생회관 앞 주점거리 B구역",
      locationId: "loc-3",
      status: "normal",
      statusText: "🟢 여유 (즉시 입장)",
      introduction: "코딩 에러와 시험 스트레스를 전부 리셋해줄 맛있는 튀김 안주와 무제한 얼음 생맥주가 대기 중!",
      menu: [
        { name: "404 Not Found 버팔로 윙&봉", price: "16,000원" },
        { name: "NullPointerException 소시지 채소볶음", price: "14,000원" },
        { name: "C언어 이 시원한 생맥주 (500cc)", price: "4,500원" },
        { name: "파이썬 허니버터 감자튀김", price: "10,000원" }
      ]
    },
    {
      id: "pub-3",
      dept: "경영학과",
      title: "블루칩 포차 (Blue Chip Pocha)",
      time: "17:00 - 02:00",
      location: "민주광장 주점거리 C구역",
      locationId: "loc-2",
      status: "waiting",
      statusText: "🚨 대기중 (웨이팅 5팀)",
      introduction: "이번 대동제 최고의 투자 수익률을 자랑하는 곳! 맛과 분위기, 가성비 모두 상한가를 뚫었습니다.",
      menu: [
        { name: "대주주 매콤 삼겹살 두부김치", price: "17,000원" },
        { name: "주주총회 새콤달콤 골뱅이소면", price: "15,000원" },
        { name: "상한가 쏘맥 피처 세트 (소주1+맥주2)", price: "10,000원" },
        { name: "코스피 상승 바삭 김치전", price: "12,000원" }
      ]
    },
    {
      id: "pub-4",
      dept: "미디어학부",
      title: "온에어(On-Air) 주막",
      time: "17:00 - 01:30",
      location: "민주광장 주점거리 D구역",
      locationId: "loc-2",
      status: "busy",
      statusText: "🔥 혼잡 (인기 핫플)",
      introduction: "실시간 라이브 방송 온에어 콘셉트의 화려한 네온사인과 신나는 음악이 함께하는 트렌디 주막.",
      menu: [
        { name: "[속보] 해물 가득 대왕 파전", price: "16,000원" },
        { name: "[특종] 화끈 불맛 제육볶음", price: "15,000원" },
        { name: "[단독] 상큼 청포도 막걸리 슬러시", price: "7,000원" },
        { name: "[기획] 미디어 스페셜 계란말이", price: "11,000원" }
      ]
    },
    {
      id: "pub-5",
      dept: "통계학과",
      title: "가우시안 분포 포차",
      time: "18:00 - 02:00",
      location: "학생회관 앞 주점거리 A구역",
      locationId: "loc-3",
      status: "normal",
      statusText: "🟢 여유 (테이블 있음)",
      introduction: "안주 맛의 신뢰구간이 99%를 상회하는 검증된 학과 포차! 황금 비율 안주를 맛보세요.",
      menu: [
        { name: "정규분포 닭꼬치 (5pcs)", price: "13,000원" },
        { name: "유의수준 5% 매콤 치즈 떡볶이", price: "12,000원" },
        { name: "분산 분석 쿨황도", price: "8,000원" },
        { name: "표본 오차 제로 칵테일 소주", price: "7,000원" }
      ]
    },
    {
      id: "pub-6",
      dept: "생명과학부",
      title: "유전자 조작 포차 (Genetic Bistro)",
      time: "17:30 - 02:30",
      location: "애기능 동산 주점거리 E구역",
      locationId: "loc-4",
      status: "busy",
      statusText: "🔥 혼잡 (테이블 1개 남음)",
      introduction: "이공대 감성이 폭발한다! 실험실 콘셉트 비커에 담긴 형광 칵테일 소주와 환상의 안주 조합.",
      menu: [
        { name: "더블 헬릭스 회오리 감자 & 소시지", price: "12,000원" },
        { name: "복제양 돌리 오돌뼈 & 주먹밥", price: "15,000원" },
        { name: "광합성 네온 블루레몬 칵테일 (비커)", price: "7,500원" },
        { name: "미토콘드리아 에너지 콘치즈", price: "9,000원" }
      ]
    },
    {
      id: "pub-7",
      dept: "심리학과",
      title: "마음의 소리 주막",
      time: "18:00 - 02:00",
      location: "민주광장 주점거리 C구역",
      locationId: "loc-2",
      status: "waiting",
      statusText: "🚨 대기중 (웨이팅 3팀)",
      introduction: "오늘 밤, 당신의 무의식 속에 숨겨진 스트레스를 진단하고 맛있는 안주로 힐링해드립니다.",
      menu: [
        { name: "자아 탐색 화끈 뼈없는 닭발", price: "16,000원" },
        { name: "페르소나 달달 고소 콘버터", price: "10,000원" },
        { name: "무의식 정포도 꿀 슬러시 주", price: "8,000원" },
        { name: "방어기제 차단 바삭 치즈볼 (8개)", price: "11,000원" }
      ]
    },
    {
      id: "pub-8",
      dept: "디자인조형학부",
      title: "RGB 포차 (Art & Color)",
      time: "17:00 - 03:00",
      location: "애기능 동산 주점거리 E구역",
      locationId: "loc-4",
      status: "normal",
      statusText: "🟢 여유 (공간 넓음)",
      introduction: "알록달록 오감을 자극하는 색채 가득한 데코레이션 요리와 눈이 즐거워지는 화려한 시그니처 칵테일.",
      menu: [
        { name: "Red: 매운 불닭 야채볶음", price: "17,000원" },
        { name: "Green: 바삭 미나리 해물전", price: "14,000원" },
        { name: "Blue: 달콤 소다 하이볼 (블루레몬)", price: "8,000원" },
        { name: "Color Palette 모둠 과일 플레이트", price: "18,000원" }
      ]
    }
  ],

  // 4. 지도 마커 데이터 (6개)
  locations: [
    {
      id: "loc-1",
      name: "대운동장 메인무대 (Main Stage)",
      type: "stage",
      icon: "🎭",
      x: 48, // 지도 SVG/컨테이너 가로 기준 %
      y: 32, // 지도 SVG/컨테이너 세로 기준 %
      description: "개막식, 응원제, 대세 아티스트 초청 공연이 펼쳐지는 중심 구역.",
      tags: ["대형 콘서트", "합동응원", "메인 스크린"]
    },
    {
      id: "loc-2",
      name: "민주광장 서브무대 & 주막 (Sub Stage & Plaza)",
      type: "substage",
      icon: "🎸",
      x: 28,
      y: 58,
      description: "동아리 공연 및 e스포츠 결승이 열리며, 다양한 학과 주점(C, D구역)들이 밀집해 있는 광장.",
      tags: ["동아리 버스킹", "e스포츠", "경영/미디어 주점"]
    },
    {
      id: "loc-3",
      name: "학생회관 주점거리 (Main Pub Street)",
      type: "pub",
      icon: "🍻",
      x: 18,
      y: 42,
      description: "가장 전통이 깊은 학과 주점 밀집 구역 (A, B구역). 밤이 되면 화려한 전등이 켜집니다.",
      tags: ["영문/컴공 주점", "안내 부스", "단골 야시장"]
    },
    {
      id: "loc-4",
      name: "애기능 동산 쉼터 & 주막 (Science Hill)",
      type: "hill",
      icon: "🌿",
      x: 76,
      y: 68,
      description: "이공계 학과 주점(E구역)들과 함께 돗자리를 펴고 쉴 수 있는 힐링 숲속 광장. 야간 영화제가 열립니다.",
      tags: ["이공계 주점", "야간 돗자리 영화", "숲속 쉼터"]
    },
    {
      id: "loc-5",
      name: "다람쥐길 푸드트럭존 (Food Truck Zone)",
      type: "food",
      icon: "🚚",
      x: 46,
      y: 60,
      description: "캠퍼스 명물 길에 늘어선 다양한 푸드트럭들! 타코야끼, 큐브스테이크, 와플, 츄러스 등 판매.",
      tags: ["푸드트럭", "디저트", "길거리 버스킹"]
    },
    {
      id: "loc-6",
      name: "중앙광장 통합안내 & 의무실 (HQ & Safety)",
      type: "safety",
      icon: "🏥",
      x: 48,
      y: 84,
      description: "축제 운영 본부와 의료진이 상주하는 의무실. 미아 보호 및 분실물 센터 역할을 겸합니다.",
      tags: ["운영본부", "의료지원", "화장실 인접", "안전제일"]
    }
  ]
};
