// 기본 카드·가맹점 데이터. 앱에서 수정한 내용은 폰(localStorage)에 따로 저장되고,
// 설정 > 기본값으로 되돌리기를 누를 때만 이 파일 내용으로 돌아갑니다.
window.DEFAULT_DATA = {
  version: 1,
  settings: { fuelPrice: 1700 },
  cats: [
    { id: 'food', name: '식당' },
    { id: 'work', name: '회사 점심' },
    { id: 'cafe', name: '카페' },
    { id: 'cvs', name: '편의점' },
    { id: 'deliv', name: '배달' },
    { id: 'shop', name: '온라인쇼핑' },
    { id: 'etc', name: '기타' },
    { id: 'mart', name: '마트', hidden: true },
    { id: 'fuel', name: '주유', hidden: true },
    { id: 'sub', name: '구독·OTT', hidden: true },
    { id: 'transit', name: '대중교통', hidden: true },
    { id: 'bill', name: '관리비·공과금', hidden: true },
    { id: 'tel', name: '통신요금', hidden: true }
  ],
  merchants: [
    ['coupang', '쿠팡', 'shop'], ['musinsa', '무신사', 'shop'], ['kurly', '컬리', 'shop'], ['ohou', '오늘의집', 'shop'],
    ['kream', '크림', 'shop'], ['ably', '에이블리', 'shop'], ['zigzag', '지그재그', 'shop'],
    ['11st', '11번가', 'shop'], ['gmarket', 'G마켓', 'shop'], ['auction', '옥션', 'shop'],
    ['gshs', 'GS홈쇼핑', 'shop'], ['cjhs', 'CJ온스타일', 'shop'], ['hdhs', '현대홈쇼핑', 'shop'],
    ['lottedf', '롯데인터넷면세점', 'shop'], ['shilladf', '신라인터넷면세점', 'shop'],
    ['baemin', '배달의민족', 'deliv'], ['ceats', '쿠팡이츠', 'deliv'], ['yogiyo', '요기요', 'deliv'], ['bmart', 'B마트', 'deliv'],
    ['sbux', '스타벅스 사이렌오더', 'cafe'],
    ['cu', 'CU', 'cvs'], ['gs25', 'GS25', 'cvs'],
    ['emart', '이마트', 'mart'], ['homeplus', '홈플러스', 'mart'], ['lmart', '롯데마트', 'mart'],
    ['gsc', 'GS칼텍스', 'fuel'], ['skoil', 'SK에너지', 'fuel'],
    ['netflix', '넷플릭스', 'sub'], ['disney', '디즈니플러스', 'sub'], ['wavve', '웨이브', 'sub'],
    ['youtube', '유튜브 프리미엄', 'sub'], ['melon', '멜론', 'sub'], ['kurlypass', '컬리패스', 'sub'],
    ['apt', '아파트관리비', 'bill'], ['telpay', '휴대폰 요금 자동납부', 'tel'],
    ['webtoon', '네이버웹툰', 'etc'], ['series', '네이버시리즈', 'etc'], ['ridi', '리디', 'etc'], ['millie', '밀리의서재', 'etc'],
    ['riot', '라이엇게임즈', 'etc'], ['nexon', '넥슨', 'etc'], ['netmarble', '넷마블', 'etc'],
    ['appstore', '애플 앱스토어', 'etc'], ['playstore', '구글 플레이스토어', 'etc'],
    ['myreal', '마이리얼트립', 'etc'], ['nol', 'NOL', 'etc'], ['yeogi', '여기어때', 'etc'],
    ['interpark', '인터파크티켓', 'etc'], ['yes24t', 'YES24티켓', 'etc'], ['ticketlink', '티켓링크', 'etc'], ['melont', '멜론티켓', 'etc'],
    ['mega', '메가커피', 'cafe'], ['paik', '빽다방', 'cafe'], ['compose', '컴포즈커피', 'cafe'], ['mammoth', '매머드커피', 'cafe'],
    ['naverplus', '네이버플러스 멤버십', 'sub'], ['cwow', '쿠팡와우 멤버십', 'sub'], ['bclub', '배민클럽', 'sub'],
    ['daiso', '다이소', 'etc'], ['oliveyoung', '올리브영', 'etc'],
    ['market', '전통시장', 'etc'], ['gym', '헬스장', 'etc'], ['hospital', '병원', 'etc'], ['academy', '학원', 'etc'], ['pharmacy', '약국', 'etc'],
    ['kyobo', '교보문고', 'etc'], ['cgv', 'CGV', 'etc'],
    ['twosome', '투썸플레이스', 'cafe'], ['mcd', '맥도날드', 'food'], ['bk', '버거킹', 'food'], ['lotteria', '롯데리아', 'food'],
    ['saladie', '샐러디', 'food'], ['gsfresh', 'GS더프레시', 'mart'], ['lottedept', '롯데백화점', 'etc'], ['ssgdept', '신세계백화점', 'etc'],
    ['hddept', '현대백화점', 'etc'], ['ypbooks', '영풍문고', 'etc'], ['aladin', '알라딘', 'etc'], ['photoism', '포토이즘', 'etc'],
    ['photogray', '포토그레이', 'etc'], ['monomansion', '모노맨션', 'etc'], ['harufilm', '하루필름', 'etc'], ['photosig', '포토시그니처', 'etc'],
    ['life4cut', '인생네컷', 'etc'], ['dontlookup', '돈룩업', 'etc'], ['lottecinema', '롯데시네마', 'etc'], ['megabox', '메가박스', 'etc'],
    ['glasses', '안경점', 'etc'], ['langtest', '어학시험 (TOEIC, OPIc 등)', 'etc']
  ].map(([id, name, cat]) => ({ id, name, cat })),
  cards: [
    {
      id: 'toss', name: '[토스] 체크카드', bank: '토스뱅크 체크', tag: '온라인 · 해외', purpose: 'pub', apple: true, color: '#1b64f2', dark: false,
      intl: true, fee: 0, pointValue: 1, until: '', met: null, tier: null, ex: [], warn: '',
      info: ['온라인 캐시백 선택 중: 온라인 지정 가맹점 1만 원 이상 결제 시 건당 500원', '해외 결제 수수료 무료 (토스뱅크 외화통장)'],
      rules: [
        { id: 'toss1', label: '지정 가맹점 건당 500원', type: 'flat', value: 500, min: 10000, channel: 'on', region: 'dom', cap: '영역별 월 2,000원',
          merchants: ['coupang', 'musinsa', 'kurly', 'ohou', 'kream', 'ably', 'zigzag', 'baemin', 'ceats', 'yogiyo', 'webtoon', 'series', 'ridi', 'millie', 'riot', 'nexon', 'netmarble', 'appstore', 'playstore', 'netflix', 'disney', 'wavve', 'youtube', 'myreal', 'nol', 'yeogi'] },
        { id: 'toss2', label: '네이버페이 건당 500원', type: 'flat', value: 500, min: 10000, channel: 'on', region: 'dom', cap: '영역별 월 2,000원', pays: ['naver'] }
      ],
      // 혜택 1개 선택 (온라인 / 오프라인 / 어디서나). 기부 캐시백은 쓰지 않아 뺐다.
      optSel: 'online',
      opts: [
        { id: 'online', tag: '온라인 · 해외', label: '온라인', warn: '', info: ['온라인 캐시백: 온라인 지정 가맹점 1만 원 이상 결제 시 건당 500원', '해외 결제 수수료 무료 (토스뱅크 외화통장)'], rules: [
        { id: 'toss1', label: '지정 가맹점 건당 500원', type: 'flat', value: 500, min: 10000, channel: 'on', region: 'dom', cap: '영역별 월 2,000원',
          merchants: ['coupang', 'musinsa', 'kurly', 'ohou', 'kream', 'ably', 'zigzag', 'baemin', 'ceats', 'yogiyo', 'webtoon', 'series', 'ridi', 'millie', 'riot', 'nexon', 'netmarble', 'appstore', 'playstore', 'netflix', 'disney', 'wavve', 'youtube', 'myreal', 'nol', 'yeogi'] },
        { id: 'toss2', label: '네이버페이 건당 500원', type: 'flat', value: 500, min: 10000, channel: 'on', region: 'dom', cap: '영역별 월 2,000원', pays: ['naver'] }
        ] },
        { id: 'offline', tag: '편의점·카페 500원', label: '오프라인', warn: '', info: ['오프라인 캐시백: 7개 영역에서 1만 원 이상 500원, 3천~1만 원 100원', '편의점(GS25·CU), 대중교통(금액 제한 없음), 음식·음료, 마트·백화점, 서점, 즉석사진, 영화관', '매일 1회, 월 10회까지 (최대 월 5,000원)', '해외 결제 수수료 무료 (토스뱅크 외화통장)'], rules: [
          { id: 'toss4', label: '7개 영역 1만 원 이상 500원', type: 'flat', value: 500, min: 10000, region: 'dom', cap: '매일 1회, 월 10회까지', merchants: ['cu', 'gs25', 'sbux', 'twosome', 'mega', 'compose', 'paik', 'mcd', 'bk', 'lotteria', 'saladie', 'daiso', 'emart', 'gsfresh', 'lmart', 'lottedept', 'ssgdept', 'hddept', 'kyobo', 'ypbooks', 'aladin', 'photoism', 'photogray', 'monomansion', 'harufilm', 'photosig', 'life4cut', 'dontlookup', 'cgv', 'lottecinema', 'megabox'], cats: ['transit'] },
          { id: 'toss5', label: '7개 영역 3천~1만 원 100원', type: 'flat', value: 100, min: 3000, region: 'dom', cap: '매일 1회, 월 10회까지', merchants: ['cu', 'gs25', 'sbux', 'twosome', 'mega', 'compose', 'paik', 'mcd', 'bk', 'lotteria', 'saladie', 'daiso', 'emart', 'gsfresh', 'lmart', 'lottedept', 'ssgdept', 'hddept', 'kyobo', 'ypbooks', 'aladin', 'photoism', 'photogray', 'monomansion', 'harufilm', 'photosig', 'life4cut', 'dontlookup', 'cgv', 'lottecinema', 'megabox'] },
          { id: 'toss6', label: '대중교통 100원', type: 'flat', value: 100, region: 'dom', cap: '매일 1회, 월 10회까지', cats: ['transit'] }
        ] },
        { id: 'any', tag: '어디서나 0.3%', label: '어디서나', warn: '', info: ['어디서나 캐시백: 한도 없이 0.3%', '해외 결제 수수료 무료 (토스뱅크 외화통장)'], rules: [
          { id: 'toss3', label: '어디서나 0.3% 캐시백', type: 'pct', value: 0.3, region: 'dom', cap: '한도 없음' }
        ] }
      ]
    },
    {
      id: 'kbank', name: '[케이] ONE 체크카드', bank: '케이뱅크', tag: '회사 점심', purpose: 'pub', apple: false, color: '#2a2f8f', dark: false,
      intl: true, fee: 1.2, pointValue: 1, until: '2026-12-31', met: null, tier: null, ex: ['bill', 'transit'], warn: '같은 날 같은 가맹점은 첫 결제만 스탬프',
      info: ['회사 점심 전용으로 추천 (회사에 두고 쓰는 카드)', '369 캐시백: 국내 오프라인 1만 원 이상 결제마다 스탬프 1개, 3개마다 1,000원', '같은 날 같은 가맹점은 첫 결제만, 병원·약국 제외, 스탬프는 매월 1일 초기화', '온라인·해외는 혜택 없음. 2026년 12월 31일 종료'],
      rules: [
        { id: 'k369', label: '369 캐시백 · 3번째 결제마다 1,000원 (건당 평균 333원)', type: 'flat', value: 333, min: 10000, channel: 'off', region: 'dom', cap: '한도 없음', cats: ['work'] }
      ],
      // 3개 프로모션 중 1개 선택. 내 카드에서 바꾸면 rules/info/warn이 바뀐다.
      optSel: 'k369',
      opts: [
        { id: 'all', tag: '어디서나 0.6~1.1%', label: '모두 다 캐시백', warn: '', info: ['모두 다 캐시백: 국내 온라인 1.1%, 오프라인 0.6%', '실적 조건 없음. 2026년 12월 31일 종료'], rules: [
          { id: 'kbank1', label: '온라인 1.1% 캐시백', type: 'pct', value: 1.1, channel: 'on', region: 'dom', cap: '한도 없음' },
          { id: 'kbank2', label: '오프라인 0.6% 캐시백', type: 'pct', value: 0.6, channel: 'off', region: 'dom', cap: '한도 없음' }
        ] },
        { id: 'here', tag: '편의점·커피 5%', label: '여기서 더 캐시백', warn: '', info: ['여기서 더 캐시백: 편의점·커피 영역 등에서 5%', '다른 영역과 한도는 아직 확인 전이라 편의점·카페만 계산해요', '2026년 12월 31일 종료'], rules: [
          { id: 'khere', label: '여기서 더 캐시백 5%', type: 'pct', value: 5, region: 'dom', cap: '한도 확인 필요', cats: ['cvs', 'cafe'] }
        ] },
        { id: 'k369', tag: '회사 점심', label: '369 캐시백', warn: '같은 날 같은 가맹점은 첫 결제만 스탬프', info: ['회사 점심 전용으로 추천 (회사에 두고 쓰는 카드)', '369 캐시백: 국내 오프라인 1만 원 이상 결제마다 스탬프 1개, 3개마다 1,000원', '같은 날 같은 가맹점은 첫 결제만, 병원·약국 제외, 스탬프는 매월 1일 초기화', '온라인·해외는 혜택 없음. 2026년 12월 31일 종료'], rules: [
          { id: 'k369', label: '369 캐시백 · 3번째 결제마다 1,000원 (건당 평균 333원)', type: 'flat', value: 333, min: 10000, channel: 'off', region: 'dom', cap: '한도 없음', cats: ['work'] }
        ] }
      ]
    },
    {
      id: 'mcheck', name: '[현대] M 체크카드', bank: 'SC제일은행·현대카드', tag: '외식 · 0.5%', purpose: 'pub', apple: true, color: '#3a86c8', dark: false,
      intl: true, fee: 1.2, pointValue: 1, until: '', met: null, tier: { label: '전월 100만 원 이상 (1% 적립)', on: false }, ex: ['bill'], warn: '',
      info: ['전월 100만 원 미만 0.5%, 이상 1% M포인트', '공과금·관리비·상품권·통행료·무이자할부 적립 제외'],
      rules: [
        { id: 'm1', label: 'M포인트 적립', type: 'pct', value: 0.5, value2: 1, region: 'any', cap: '한도 없음' }
      ]
    },
    {
      id: 'lotte', name: '[롯데] 트래블엔로카', bank: '롯데카드', tag: '실적 충족 시 1%', purpose: 'pub', apple: false, color: '#c8102e', dark: false,
      intl: true, fee: 1.2, pointValue: 1, until: '', met: { label: '전월 50만 원 이상', on: false }, tier: null, ex: ['bill', 'transit'], warn: '',
      info: ['국내외 모든 가맹점 1% 트래블포인트, 한도 없음', '교통·택시·통행료·무이자할부 적립 제외'],
      rules: [
        { id: 'lotte1', label: '트래블포인트 1%', type: 'pct', value: 1, region: 'any', cap: '한도 없음' }
      ]
    },
    {
      id: 'kb', name: '[국민] 탄탄대로 올쇼핑 티타늄', bank: 'KB국민카드', tag: '쇼핑몰·마트 10%', purpose: 'pub', apple: false, color: '#5b4b3a', dark: false,
      intl: true, fee: 1.2, pointValue: 1, until: '', met: { label: '전월 40만 원 이상 (1구간)', on: true }, tier: null, ex: [],
      warn: '할인받은 결제는 다음 달 실적에서 빠져요',
      info: ['마트·홈쇼핑·온라인몰·면세점 10% (월 20만 원 이용분까지)', '통신요금·관리비 자동납부 10%, 주유·편의점·커피 5%'],
      rules: [
        { id: 'kb1', label: '쇼핑 10% 청구할인', type: 'pct', value: 10, max: 20000, region: 'dom', cap: '월 20만 원 이용분까지',
          merchants: ['emart', 'homeplus', 'lmart', 'gshs', 'cjhs', 'hdhs', 'gmarket', 'auction', '11st', 'lottedf', 'shilladf'] },
        { id: 'kb2', label: '자동납부 10% 청구할인', type: 'pct', value: 10, max: 10000, region: 'dom', cap: '월 10만 원 이용분까지', merchants: ['apt', 'telpay'] },
        { id: 'kb3', label: '주유 리터당 100원', type: 'fuel', value: 100, max: 10000, region: 'dom', cap: '생활 영역 월 1만 원', merchants: ['gsc', 'skoil'] },
        { id: 'kb4', label: '편의점·커피 5%', type: 'pct', value: 5, max: 10000, region: 'dom', cap: '생활 영역 월 1만 원', merchants: ['cu', 'gs25'], cats: ['cafe'] }
      ]
    },
    {
      id: 'kakao', name: '[카뱅] The 체크카드', bank: '카카오뱅크', tag: '어디서나 0.5%', purpose: 'own', apple: true, color: '#f7d80a', dark: true,
      intl: true, fee: 1.2, pointValue: 1, until: '', met: null, tier: null, ex: ['transit'], warn: '',
      info: ['혜택팩 어디서나: 국내 0.5% 즉시 캐시백', '월 2만 원, 일 1천 원 한도', '혜택팩은 하루 한 번 바꿀 수 있고 다음 결제부터 바로 적용'],
      rules: [
        { id: 'kakao1', label: '어디서나 0.5% 캐시백', type: 'pct', value: 0.5, max: 1000, region: 'dom', cap: '월 2만 원, 일 1천 원' }
      ],
      // 혜택팩 3개 중 1개 선택 (하루 한 번 변경 가능).
      optSel: 'any',
      opts: [
        { id: 'any', tag: '어디서나 0.5%', label: '어디서나', warn: '', info: ['혜택팩 어디서나: 국내 0.5% 즉시 캐시백', '월 2만 원, 일 1천 원 한도', '혜택팩은 하루 한 번 바꿀 수 있고 다음 결제부터 바로 적용'], rules: [
          { id: 'kakao1', label: '어디서나 0.5% 캐시백', type: 'pct', value: 0.5, max: 1000, region: 'dom', cap: '월 2만 원, 일 1천 원' }
        ] },
        { id: 'thrift', tag: '커피·다이소 5%', label: '알뜰하게', warn: '', info: ['혜택팩 알뜰하게: 가성비 브랜드 5%', 'GS25, 메가커피·빽다방·컴포즈·매머드, 네이버플러스·쿠팡와우·배민클럽, 다이소·올리브영', '한도는 확인 전이에요', '혜택팩은 하루 한 번 바꿀 수 있고 다음 결제부터 바로 적용'], rules: [
          { id: 'kakao2', label: '알뜰하게 가성비 브랜드 5%', type: 'pct', value: 5, region: 'dom', cap: '한도 확인 필요', merchants: ['gs25', 'mega', 'paik', 'compose', 'mammoth', 'naverplus', 'cwow', 'bclub', 'daiso', 'oliveyoung'] }
        ] },
        { id: 'tax', tag: '병원·약국 5%', label: '연말정산', warn: '', info: ['혜택팩 연말정산: 소득·세액공제 업종 5% (2027년 6월 30일까지)', '전통시장, 안경점, 헬스장, 병원, 학원, 약국, 교보문고, CGV', '한도는 확인 전이에요', '혜택팩은 하루 한 번 바꿀 수 있고 다음 결제부터 바로 적용'], rules: [
          { id: 'kakao3', label: '연말정산 소득·세액공제 업종 5%', type: 'pct', value: 5, region: 'dom', cap: '한도 확인 필요', merchants: ['market', 'glasses', 'gym', 'hospital', 'academy', 'pharmacy', 'kyobo', 'cgv'] }
        ] }
      ]
    },
    {
      id: 'woori', name: '[우리] NU 오늘하루 체크카드', bank: '우리카드', tag: '쿠팡·배민 5%', purpose: 'own', apple: false, color: '#2f8f9d', dark: false,
      intl: false, fee: 0, pointValue: 1, until: '', met: { label: '전월 20만 원 이상', on: false }, tier: null, ex: ['bill'], warn: '',
      info: ['지정 가맹점 5% 캐시백, 건당 최대 1천 원', '네이버페이·우리페이 결제는 제외 (간편결제 영역 제외)', 'BC 국내전용: 해외 결제 불가'],
      rules: [
        { id: 'w1', label: 'SHOPPING 5%', type: 'pct', value: 5, max: 1000, region: 'dom', cap: '건당 1천 원, 그룹별 월 한도', merchants: ['coupang', 'musinsa', 'zigzag'], nopays: ['naver'] },
        { id: 'w2', label: '간편결제 5%', type: 'pct', value: 5, max: 1000, channel: 'on', region: 'dom', cap: '건당 1천 원, 그룹별 월 한도', pays: ['naver'] },
        { id: 'w3', label: '안경점 5%', type: 'pct', value: 5, max: 1000, channel: 'off', region: 'dom', cap: '건당 1천 원, 그룹별 월 한도', merchants: ['glasses'], nopays: ['naver'] },
        { id: 'w4', label: 'EAT 5%', type: 'pct', value: 5, max: 1000, region: 'dom', cap: '건당 1천 원, 그룹별 월 한도', merchants: ['sbux', 'baemin', 'ceats', 'bmart', 'kurlypass'], nopays: ['naver'] },
        { id: 'w5', label: 'PLAY 5%', type: 'pct', value: 5, max: 1000, region: 'dom', cap: '건당 1천 원, 그룹별 월 한도', merchants: ['netflix', 'melon', 'interpark', 'yes24t', 'ticketlink', 'melont'], nopays: ['naver'] },
        { id: 'w6', label: 'LIFE 5%', type: 'pct', value: 5, max: 1000, region: 'dom', cap: '건당 1천 원, 그룹별 월 한도', merchants: ['telpay', 'langtest'], cats: ['transit'], nopays: ['naver'] }
      ]
    }
  ]
};
