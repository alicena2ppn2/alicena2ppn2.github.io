const projectData = {
  id: '2-carpark-search',
  number: '04',
  title: 'Car Park<br>Search',
  subtitle: '주차장 검색 및 지역별 주차 수급 분석 대시보드',
  impact: '정량·정성 데이터 결합으로 지역별 주차 수급 불균형을 시각화한 분석 대시보드 구축',
  pills: [
    'Data Analysis',
    'Dashboard',
    'Crawling'
  ],
  overview: {
    title: 'Overview',
    brief: '공공 데이터와 크롤링 데이터를 결합한 지역별 주차 수급 분석 서비스',
    description: '주차장을 찾을 때는 목적지 주변에서 평소 주차가 얼마나 어려운지도 궁금합니다. 지역별 차량 등록 대수와 주차 면수, 이용자 리뷰를 함께 볼 수 있는 대시보드를 만들었습니다.<br><br>공공데이터에서 차량 등록 대수와 주차 면수를 비교해 지역별 주차 수급을 분석하고, 네이버와 구글에서 수집한 리뷰로 혼잡도 지수를 산출했습니다. 저는 UI/UX 설계를 맡아 분석 결과를 보여주는 화면을 Streamlit으로 구현했습니다.'
  },
  metaInfo: [
    {
      label: 'Role',
      value:
        'UI/UX 설계<br>' +
        '데이터 수집 및 크롤링 (네이버 · 구글 지도)<br>' +
        '데이터 전처리 및 가공<br>' +
        '주차 데이터 분석'
    },
    {
      label: 'Stack',
      tags: ['Python', 'Streamlit', 'MySQL', 'Pandas', 'Folium', 'Selenium', 'BeautifulSoup']
    },
    {
      label: 'Results',
      value: '혼잡도 분석 완료<br>사용자 친화적 UI<br>지도 시각화'
    }
  ],
  links: [
    {
      text: 'GitHub Repository',
      url: 'https://github.com/SKNETWORKS-FAMILY-AICAMP/SKN28-1st-2team'
    }
  ],
  keyDetails: '공공데이터 수집부터 DB 설계, 혼잡도 분석, Streamlit 대시보드 구현까지 전 과정을 진행했습니다. Folium을 이용한 지도 시각화와 Pandas를 통한 데이터 분석으로 사용자가 직관적으로 주차 수급 불균형을 파악할 수 있도록 설계했습니다.',
  keyPoints: [
    '공공데이터 기반 차량 등록 대수 분석',
    '네이버·구글 리뷰 크롤링으로 혼잡도 지수 도출',
    'MySQL DB 설계 및 데이터 관계 구성',
    'Folium 기반 지도 시각화 및 사용자 경험 최적화'
  ],
  sections: [
    {
      title: 'Dashboard.',
      content:
        '<p class="demo-desc" style="margin-bottom:1.25rem;">주차장 이름으로 검색하고, 운영 여부와 결제 수단으로 걸러 볼 수 있는 Streamlit 화면</p>' +
        '<div class="demo-frame"><img src="images/carpark.png" alt="주차장 검색 대시보드 화면" loading="lazy" style="width:100%;display:block;border-radius:1rem;border:1px solid rgba(0,0,0,0.08);"></div>'
    }
  ],
  chart: {
    type: 'erd',
    title: 'Database ERD',
    desc: '▸ 주차장, 주소, 운영시간, 결제방식, 리뷰, 차량 등록 정보를 통합한 데이터베이스 설계',
    svg: `<svg viewBox="0 50 1050 596" xmlns="http://www.w3.org/2000/svg" style="width:100%;font-family:'Noto Sans KR',sans-serif;">
          <line x1="300" y1="205" x2="440" y2="140" stroke="#5fa57d" stroke-width="2" stroke-dasharray="5,4"/>
          <line x1="175" y1="300" x2="175" y2="390" stroke="#5fa57d" stroke-width="2" stroke-dasharray="5,4"/>
          <line x1="175" y1="300" x2="175" y2="536" stroke="#5fa57d" stroke-width="2" stroke-dasharray="5,4"/>
          <line x1="300" y1="250" x2="440" y2="310" stroke="#5fa57d" stroke-width="2" stroke-dasharray="5,4"/>
          <line x1="660" y1="125" x2="755" y2="125" stroke="#5fa57d" stroke-width="2" stroke-dasharray="5,4"/>

          <rect x="440" y="70" width="220" height="111" rx="6" fill="white" stroke="#7db895" stroke-width="2"/>
          <rect x="440" y="70" width="220" height="32" rx="6" fill="#cde6d6"/>
          <text x="550" y="92" text-anchor="middle" font-size="16" font-weight="700" fill="#0b5a35">address</text>
          <text x="452" y="123" font-size="16" fill="#0a8a4a">PK</text><text x="478" y="123" font-size="16" fill="#2e2e33">address_code</text>
          <text x="452" y="143" font-size="16" fill="#74747c">· sd_name, ssg_name</text>
          <text x="452" y="163" font-size="16" fill="#74747c">· gemd_name</text>

          <rect x="30" y="150" width="270" height="150" rx="6" fill="white" stroke="#7db895" stroke-width="2"/>
          <rect x="30" y="150" width="270" height="32" rx="6" fill="#cde6d6"/>
          <text x="165" y="172" text-anchor="middle" font-size="16" font-weight="700" fill="#0b5a35">parking_lot</text>
          <text x="44" y="202" font-size="16" fill="#0a8a4a">PK</text><text x="68" y="202" font-size="16" fill="#2e2e33">pl_id</text>
          <text x="44" y="222" font-size="16" fill="#0a8a4a">FK</text><text x="68" y="222" font-size="16" fill="#2e2e33">address_code</text>
          <text x="44" y="242" font-size="16" fill="#74747c">· pl_name, capacity</text>
          <text x="44" y="262" font-size="16" fill="#74747c">· is_free, base_fee</text>
          <text x="44" y="282" font-size="16" fill="#74747c">· op_days, pl_type</text>

          <rect x="30" y="390" width="270" height="111" rx="6" fill="white" stroke="#7db895" stroke-width="2"/>
          <rect x="30" y="390" width="270" height="32" rx="6" fill="#cde6d6"/>
          <text x="165" y="412" text-anchor="middle" font-size="16" font-weight="700" fill="#0b5a35">operation_time</text>
          <text x="44" y="443" font-size="16" fill="#0a8a4a">PK</text><text x="68" y="443" font-size="16" fill="#2e2e33">op_type</text>
          <text x="44" y="463" font-size="16" fill="#0a8a4a">FK</text><text x="68" y="463" font-size="16" fill="#2e2e33">pl_id</text>
          <text x="44" y="483" font-size="16" fill="#74747c">· start_time, end_time</text>

          <rect x="30" y="536" width="270" height="91" rx="6" fill="white" stroke="#7db895" stroke-width="2"/>
          <rect x="30" y="536" width="270" height="32" rx="6" fill="#cde6d6"/>
          <text x="165" y="558" text-anchor="middle" font-size="16" font-weight="700" fill="#0b5a35">payment_type</text>
          <text x="44" y="589" font-size="16" fill="#0a8a4a">PK</text><text x="68" y="589" font-size="16" fill="#2e2e33">pay_name</text>
          <text x="44" y="609" font-size="16" fill="#0a8a4a">FK</text><text x="68" y="609" font-size="16" fill="#2e2e33">pl_id</text>

          <rect x="440" y="310" width="250" height="131" rx="6" fill="white" stroke="#7db895" stroke-width="2"/>
          <rect x="440" y="310" width="250" height="32" rx="6" fill="#cde6d6"/>
          <text x="565" y="332" text-anchor="middle" font-size="16" font-weight="700" fill="#0b5a35">n_pkreviews</text>
          <text x="454" y="363" font-size="16" fill="#0a8a4a">PK</text><text x="478" y="363" font-size="16" fill="#2e2e33">category_code</text>
          <text x="454" y="383" font-size="16" fill="#0a8a4a">FK</text><text x="478" y="383" font-size="16" fill="#2e2e33">pl_id</text>
          <text x="454" y="403" font-size="16" fill="#74747c">· pk_name, review_txt</text>
          <text x="454" y="423" font-size="16" fill="#74747c">· review_date, crawled_at</text>

          <rect x="755" y="70" width="260" height="131" rx="6" fill="white" stroke="#7db895" stroke-width="2"/>
          <rect x="755" y="70" width="260" height="32" rx="6" fill="#cde6d6"/>
          <text x="885" y="92" text-anchor="middle" font-size="16" font-weight="700" fill="#0b5a35">car_registration</text>
          <text x="768" y="123" font-size="16" fill="#0a8a4a">FK</text><text x="792" y="123" font-size="16" fill="#2e2e33">address_code</text>
          <text x="768" y="143" font-size="16" fill="#74747c">· sd_name, ssg_name</text>
          <text x="768" y="163" font-size="16" fill="#74747c">· total_gov, total_prv</text>
          <text x="768" y="183" font-size="16" fill="#74747c">· total_com</text>
        </svg>`
  }
};
