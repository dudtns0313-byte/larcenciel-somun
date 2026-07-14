const weekCards = [
  {
    week: "01",
    eyebrow: "소문거리 발굴",
    title: "경험 주선자 시장 정의",
    description: "함께할 사람의 반응까지 책임지는 사람의 욕구를 발견합니다.",
    href: "#week1",
  },
  {
    week: "02",
    eyebrow: "소문 장치 제작",
    title: "MEMORY CARD",
    description: "함께한 하루에 제목을 붙여 작품을 기억으로 바꿉니다.",
    href: "#week2",
  },
  {
    week: "03",
    eyebrow: "소문 확산 실행",
    title: "MASS · ON · 콘텐츠",
    description: "카드와 경험 주선자를 매체로 만들어 소문을 퍼뜨립니다.",
    href: "#week3",
  },
  {
    week: "04",
    eyebrow: "소문 저장소",
    title: "채널 · 선언 · 항상성",
    description: "기록을 반복 가능한 시스템으로 바꿔 브랜드 신용을 쌓습니다.",
    href: "#week4",
  },
];

const audienceCards = [
  {
    marker: "COUPLE",
    title: "데이트를 준비하는 사람",
    surface: "강남에서 특별한 데이트를 찾고 싶다.",
    inner: "남자친구도 어색하지 않게 즐겼으면 좋겠다.",
    latent: "오늘 정말 잘 골랐다는 말을 듣고 싶다.",
    quote: "여기 남자친구가 더 좋아하던데?",
  },
  {
    marker: "FAMILY",
    title: "아이의 체험을 고르는 엄마",
    surface: "주말에 아이와 즐거운 체험을 하고 싶다.",
    inner: "아이가 스스로 완성하고 자신감을 얻었으면 좋겠다.",
    latent: "아이에게 좋은 경험을 골라준 엄마이고 싶다.",
    quote: "엄마, 이거 내가 만들었어!",
  },
  {
    marker: "ORGANIZATION",
    title: "기업·기관 담당자",
    surface: "참여도 높은 워크숍을 찾고 싶다.",
    inner: "준비 부담은 줄이고 모두가 만족했으면 좋겠다.",
    latent: "좋은 프로그램을 선택한 담당자로 인정받고 싶다.",
    quote: "이번 담당자 프로그램 진짜 잘 잡았네.",
  },
];

const rumorLayers = [
  ["간판", "누구를 위한 곳인가", "함께한 사람이 더 좋아하는 공방"],
  ["심장", "왜 이 브랜드여야 하나", "작품보다 관계, 상품보다 기억"],
  ["태도", "고객을 어떻게 대하는가", "처음 만드는 사람일수록, 함께 온 사람까지 더 세심하게"],
  ["소문 엔진", "고객이 옮겨 말할 것", "함께한 하루에 제목을 붙여주는 공방"],
  ["근거", "왜 우리가 말할 수 있나", "2015년부터 현장을 운영한 씨엘쌤의 경험"],
  ["증거", "실제로 무엇을 하는가", "MEMORY CARD · 후기 · 현장 사진 · 재의뢰"],
];

const contentInstructions = [
  {
    number: "01",
    title: "전파할 소문 문장",
    body: "함께한 사람이 더 좋아하는 공방. 함께한 하루에 제목을 붙이는 MEMORY CARD.",
  },
  {
    number: "02",
    title: "느껴야 할 감정",
    body: "함께 간 사람도 좋아하겠다는 안심과, 내가 정말 잘 골랐다는 뿌듯함.",
  },
  {
    number: "03",
    title: "반드시 보여줄 증거",
    body: "함께 만드는 표정, 서로의 선택, 오늘의 타이틀, MEMORY No., 고객 후기와 재의뢰.",
  },
  {
    number: "04",
    title: "피해야 할 표현",
    body: "예쁜 공방·이색데이트·힐링처럼 어디에나 붙는 말과 제품 사진만 있는 콘텐츠.",
  },
  {
    number: "05",
    title: "제안할 행동",
    body: "함께한 사람과 오늘의 제목을 정하고, 카드와 완성품을 한 장에 기록해 보세요.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="brand-lockup" href="#top" aria-label="라르크앙씨엘 과제 모음 처음으로">
          <span className="brand-mark">L</span>
          <span>
            <strong>L&apos;ARC EN CIEL</strong>
            <small>Cheongdam Making Experience Studio</small>
          </span>
        </a>
        <a className="topbar-link" href="https://larcenciel.kr/" target="_blank" rel="noreferrer">
          공식 홈페이지 <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-orb hero-orb-one" aria-hidden="true" />
        <div className="hero-orb hero-orb-two" aria-hidden="true" />
        <div className="hero-copy">
          <p className="kicker">소문설계 1기 · 2조 · 라르크앙씨엘</p>
          <h1>
            작품보다 관계,
            <br />
            <em>상품보다 기억.</em>
          </h1>
          <p className="hero-description">
            사람과 조직에 오래 남는 만드는 경험을 설계합니다.
            <br className="desktop-only" />{" "}
            1주차부터 4주차까지, 하나의 소문이 브랜드가 되는 과정을 정리했습니다.
          </p>
          <div className="hero-quote">
            <span className="quote-dot" aria-hidden="true" />
            <strong>함께한 사람이 더 좋아하는 공방</strong>
          </div>
        </div>
        <dl className="proof-strip" aria-label="라르크앙씨엘 운영 증거">
          <div>
            <dt>SINCE</dt>
            <dd>2015</dd>
          </div>
          <div>
            <dt>출강</dt>
            <dd>약 1,000회</dd>
          </div>
          <div>
            <dt>답례품</dt>
            <dd>4만 개+</dd>
          </div>
          <div>
            <dt>참여자</dt>
            <dd>1만 명+</dd>
          </div>
        </dl>
      </section>

      <nav className="week-nav content-width" aria-label="주차별 과제 이동">
        {weekCards.map((card) => (
          <a className="week-nav-card" href={card.href} key={card.week}>
            <span className="week-number">{card.week}</span>
            <span className="week-nav-copy">
              <small>{card.eyebrow}</small>
              <strong>{card.title}</strong>
              <span>{card.description}</span>
            </span>
            <span className="arrow" aria-hidden="true">↓</span>
          </a>
        ))}
      </nav>

      <section className="core-line content-width" aria-labelledby="core-title">
        <p className="section-kicker">THE BRAND IN ONE LINE</p>
        <h2 id="core-title">한 시장 · 한 욕구 · 한 경험</h2>
        <div className="core-flow">
          <article>
            <span>WHO</span>
            <h3>경험 주선자</h3>
            <p>함께할 사람의 반응까지 생각하며 데이트·체험·워크숍을 고르는 사람</p>
          </article>
          <span className="flow-arrow" aria-hidden="true">→</span>
          <article>
            <span>DESIRE</span>
            <h3>“내가 잘 골랐다”</h3>
            <p>함께한 사람의 좋은 반응으로 자신의 선택을 인정받고 싶은 마음</p>
          </article>
          <span className="flow-arrow" aria-hidden="true">→</span>
          <article>
            <span>SOLUTION</span>
            <h3>MEMORY CARD</h3>
            <p>함께 만든 작품과 오늘의 타이틀을 한 장의 기억으로 남기는 장치</p>
          </article>
        </div>
      </section>

      <section className="week-section content-width" id="week1" aria-labelledby="week1-title">
        <div className="section-heading">
          <div>
            <span className="section-index">01</span>
            <p className="section-kicker">WEEK ONE · 소문거리 발굴</p>
          </div>
          <h2 id="week1-title">누가 소문내줄까</h2>
          <p>
            상품을 찾는 사람이 아니라, 함께할 사람에게 좋은 시간을 선물하고 싶은
            <strong> ‘경험 주선자’</strong>를 시장으로 규정합니다.
          </p>
        </div>

        <div className="assignment-summary">
          <div>
            <span>찾은 시장</span>
            <strong>함께할 사람의 반응까지 책임지는 경험 주선자</strong>
          </div>
          <div>
            <span>발견한 욕구</span>
            <strong>“내가 고른 시간이 모두에게 좋은 기억이었으면”</strong>
          </div>
          <div>
            <span>해결 가치</span>
            <strong>관계와 목적에 맞춘 경험 설계 + MEMORY CARD</strong>
          </div>
        </div>

        <div className="audience-grid">
          {audienceCards.map((card) => (
            <article className="audience-card" key={card.marker}>
              <p className="card-marker">{card.marker}</p>
              <h3>{card.title}</h3>
              <dl>
                <div>
                  <dt>표면욕구</dt>
                  <dd>{card.surface}</dd>
                </div>
                <div>
                  <dt>내면욕구</dt>
                  <dd>{card.inner}</dd>
                </div>
                <div>
                  <dt>잠재욕구</dt>
                  <dd>{card.latent}</dd>
                </div>
              </dl>
              <blockquote>“{card.quote}”</blockquote>
            </article>
          ))}
        </div>

        <div className="final-line">
          <span>1주차 최종 한 줄</span>
          <p>
            경험 주선자에게 대상과 목적에 맞는 만들기 경험을 제공해
            <strong> “내가 정말 잘 골랐다”</strong>는 말을 듣게 하는 공방.
          </p>
        </div>
      </section>

      <section className="week-section week-section-tinted" id="week2" aria-labelledby="week2-title">
        <div className="content-width section-inner">
          <div className="section-heading">
            <div>
              <span className="section-index">02</span>
              <p className="section-kicker">WEEK TWO · 소문 장치 제작</p>
            </div>
            <h2 id="week2-title">함께한 하루에 제목을 붙이다</h2>
            <p>
              작품의 완성에서 끝나지 않고, 함께한 사람과의 장면을 기록해야 경험이 소문이 됩니다.
            </p>
          </div>

          <div className="memory-layout">
            <div className="value-stack">
              <article>
                <span>기능 가치</span>
                <p>캔들·비누·향수를 직접 만든다.</p>
              </article>
              <article>
                <span>사용 가치</span>
                <p>초보자도 함께 대화하며 만족스러운 결과물을 완성한다.</p>
              </article>
              <article>
                <span>정서 가치</span>
                <p>“오늘 시간을 정말 잘 선택했다”는 만족과 뿌듯함을 느낀다.</p>
              </article>
              <article>
                <span>관계 가치</span>
                <p>함께한 사람과의 좋은 장면이 하나의 기억으로 남는다.</p>
              </article>
            </div>

            <div className="memory-card" aria-label="라르크앙씨엘 메모리 카드 예시">
              <div className="memory-card-top">
                <span>L&apos;ARC EN CIEL</span>
                <strong>MEMORY CARD</strong>
                <small>함께한 시간을 기억하는 한 장</small>
              </div>
              <div className="memory-field">
                <span>오늘의 타이틀</span>
                <strong>함께 웃어서 더 오래 남은 날</strong>
              </div>
              <div className="memory-field-row">
                <div className="memory-field">
                  <span>함께한 사람</span>
                  <strong>우리 둘</strong>
                </div>
                <div className="memory-field">
                  <span>MEMORY No.</span>
                  <strong>2026-0715-001</strong>
                </div>
              </div>
              <div className="memory-field memory-field-large">
                <span>가장 기억에 남는 순간</span>
                <strong>서로에게 어울리는 향을 골라준 순간</strong>
              </div>
              <div className="memory-card-footer">
                <span>작품보다 관계, 상품보다 기억</span>
                <span aria-hidden="true">♡</span>
              </div>
            </div>
          </div>

          <div className="declaration-box">
            <span>가치선언문</span>
            <blockquote>
              라르크앙씨엘은 단순히 작품을 만드는 공방이 아닙니다.
              소중한 사람과 함께 웃고, 함께 만들고, 함께 기억할 수 있는 시간을 설계합니다.
            </blockquote>
          </div>

          <div className="rumor-sentence-row">
            <article>
              <span>대표 문장</span>
              <strong>함께한 사람이 더 좋아하는 공방.</strong>
            </article>
            <article>
              <span>시그니처 문장</span>
              <strong>작품보다 관계, 상품보다 기억.</strong>
            </article>
            <article>
              <span>고객이 옮길 문장</span>
              <strong>“거기서는 우리 하루에 제목도 붙여주더라.”</strong>
            </article>
          </div>
        </div>
      </section>

      <section className="week-section content-width" id="week3" aria-labelledby="week3-title">
        <div className="section-heading">
          <div>
            <span className="section-index">03</span>
            <p className="section-kicker">WEEK THREE · 소문 확산 실행</p>
          </div>
          <h2 id="week3-title">MASS로 발견되고, ON으로 추천되다</h2>
          <p>MEMORY CARD는 상품 매체가 되고, 경험 주선자는 다음 고객을 데려오는 매체가 됩니다.</p>
        </div>

        <div className="mass-on-grid">
          <article className="spread-card mass-card">
            <div className="spread-card-heading">
              <span>MASS</span>
              <h3>우리가 시장에 말하는 것</h3>
            </div>
            <ul>
              <li><strong>검색</strong><span>네이버 블로그 · 플레이스</span></li>
              <li><strong>공간</strong><span>청담 공방 · 포토존 · MEMORY WALL</span></li>
              <li><strong>상품</strong><span>완성품과 함께 가져가는 MEMORY CARD</span></li>
              <li><strong>사람</strong><span>오늘의 제목을 질문하는 씨엘쌤</span></li>
              <li><strong>콘텐츠</strong><span>카드 제목 · 현장 표정 · 후기</span></li>
            </ul>
          </article>
          <article className="spread-card on-card">
            <div className="spread-card-heading">
              <span>ON</span>
              <h3>시장이 시장에게 말하는 것</h3>
            </div>
            <ul>
              <li><strong>커플</strong><span>인증사진과 오늘의 타이틀</span></li>
              <li><strong>엄마</strong><span>아이의 작품과 자랑</span></li>
              <li><strong>담당자</strong><span>참여자 후기와 재의뢰</span></li>
              <li><strong>답례 고객</strong><span>포장에 담긴 이야기와 추천</span></li>
              <li><strong>프로젝트</strong><span>100개의 조직, 100개의 만드는 기억</span></li>
            </ul>
          </article>
        </div>

        <div className="give-get">
          <div>
            <span>GIVE</span>
            <p>관계에 맞춘 과정 · 초보자도 만족하는 결과물 · 오늘의 타이틀 · 사진과 카드</p>
          </div>
          <span className="exchange" aria-hidden="true">⇄</span>
          <div>
            <span>GET</span>
            <p>인증사진 · 후기 · 주변 추천 · 재방문 · 기업·기관 재의뢰</p>
          </div>
        </div>

        <div className="instruction-block">
          <div className="subheading">
            <p className="section-kicker">CONTENT DIRECTION</p>
            <h3>콘텐츠 지시서 5가지</h3>
          </div>
          <div className="instruction-grid">
            {contentInstructions.map((item) => (
              <article key={item.number}>
                <span>{item.number}</span>
                <h4>{item.title}</h4>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="final-line">
          <span>3주차 최종 요약</span>
          <p>
            MASS는 고객이 MEMORY CARD를 <strong>발견</strong>하게 하고,
            ON은 경험 주선자가 다음 사람에게 <strong>추천</strong>하게 한다.
          </p>
        </div>
      </section>

      <section className="week-section week-section-dark" id="week4" aria-labelledby="week4-title">
        <div className="content-width section-inner">
          <div className="section-heading section-heading-light">
            <div>
              <span className="section-index">04</span>
              <p className="section-kicker">WEEK FOUR · 소문 저장소</p>
            </div>
            <h2 id="week4-title">시간을 기록하고, 증거를 쌓다</h2>
            <p>씨엘쌤의 11년 경험이 라르크앙씨엘의 신용이 되도록 하나의 관점과 일정으로 기록합니다.</p>
          </div>

          <div className="trust-equation">
            <span className="sr-only">신용 = 시간 × 증거</span>
            <span>신용</span>
            <b>=</b>
            <span>시간</span>
            <b>×</b>
            <span>증거</span>
          </div>

          <div className="layers-block">
            <div className="subheading subheading-light">
              <p className="section-kicker">ONE PERCEPTION · SIX LAYERS</p>
              <h3>소문 구조 6층</h3>
            </div>
            <div className="layers-table" role="table" aria-label="라르크앙씨엘 소문 구조 6층">
              {rumorLayers.map(([layer, role, sentence]) => (
                <div className="layer-row" role="row" key={layer}>
                  <strong role="cell">{layer}</strong>
                  <span role="cell">{role}</span>
                  <p role="cell">{sentence}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="declaration-channel-grid">
            <article className="self-declaration">
              <p className="card-marker">CIEL&apos;S DECLARATION</p>
              <h3>자기 선언문</h3>
              <p>
                저는 2015년부터 11년 동안 캔들과 비누, 향기를 통해 사람들의 관계와 기억을 만들어 왔습니다.
              </p>
              <p>
                고객이 오래 기억하는 것은 작품의 모양만이 아니라, 서로의 향을 골라주고 함께 웃었던 순간이라는 것을 배웠습니다.
              </p>
              <p>
                이제 저는 단순한 공방 운영자가 아니라 사람과 조직에 오래 남는 만드는 경험을 설계하는 씨엘쌤입니다.
              </p>
              <blockquote>
                앞으로 라르크앙씨엘을 대한민국에서 가장 신뢰받는 메이킹 경험 설계 브랜드로 만들겠습니다.
              </blockquote>
            </article>

            <article className="channel-map">
              <p className="card-marker">RUMOR ARCHIVE</p>
              <h3>소문 저장소</h3>
              <div className="channel-list">
                <a href="https://m.blog.naver.com/dudtns0313" target="_blank" rel="noreferrer">
                  <span>중심</span><strong>네이버 블로그</strong><small>상세 사례와 관점</small>
                </a>
                <a href="https://www.instagram.com/larc_enciel_candle" target="_blank" rel="noreferrer">
                  <span>확산</span><strong>인스타그램</strong><small>장면과 감정</small>
                </a>
                <a href="https://naver.me/54LIM4eU" target="_blank" rel="noreferrer">
                  <span>공증</span><strong>네이버 플레이스</strong><small>후기와 사진</small>
                </a>
                <a href="https://larcenciel.kr/" target="_blank" rel="noreferrer">
                  <span>공식</span><strong>홈페이지</strong><small>실적과 포트폴리오</small>
                </a>
              </div>
            </article>
          </div>

          <div className="content-template-block">
            <div className="subheading subheading-light">
              <p className="section-kicker">REPEATABLE CONTENT</p>
              <h3>하나의 사례를 다섯 번 기록하는 템플릿</h3>
            </div>
            <ol className="template-steps">
              <li><span>01</span><strong>고객의 상황</strong><p>누가 누구를 위해 찾아왔는가</p></li>
              <li><span>02</span><strong>숨은 욕구</strong><p>어떤 반응을 기대했는가</p></li>
              <li><span>03</span><strong>경험 설계</strong><p>관계와 목적에 무엇을 맞췄는가</p></li>
              <li><span>04</span><strong>오늘의 장면</strong><p>함께 만들며 무슨 일이 생겼는가</p></li>
              <li><span>05</span><strong>증거와 연결</strong><p>카드·후기·사진과 다음 행동</p></li>
            </ol>
          </div>

          <div className="schedule-block">
            <div>
              <span>첫째·셋째 화요일</span>
              <strong>블로그 상세 사례</strong>
            </div>
            <div>
              <span>수요일</span>
              <strong>인스타 카드뉴스</strong>
            </div>
            <div>
              <span>금요일</span>
              <strong>동일 사례 릴스</strong>
            </div>
            <div>
              <span>매월 말</span>
              <strong>홈페이지 포트폴리오</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="closing content-width">
        <p className="section-kicker">L&apos;ARC EN CIEL · FINAL DECLARATION</p>
        <h2>라르크앙씨엘은 제품이 아니라<br />기억될 경험을 만듭니다.</h2>
        <p>라르크앙씨엘이 주인공이고, 씨엘쌤의 11년 경험이 그 약속을 보증합니다.</p>
        <a href="#top">처음부터 다시 보기 <span aria-hidden="true">↑</span></a>
      </section>

      <footer>
        <div className="content-width footer-inner">
          <div>
            <strong>L&apos;ARC EN CIEL</strong>
            <span>소문설계 1기 · 2조 · 라르크앙씨엘 개별 과제</span>
          </div>
          <p>작품보다 관계, 상품보다 기억.</p>
        </div>
      </footer>
    </main>
  );
}
