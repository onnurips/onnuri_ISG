(function () {
  const CONFIG = {
    churchName: '부산온누리교회',
    officePhone: '051-702-0101',
    apiBaseUrl: 'YOUR_APPS_SCRIPT_WEBAPP_URL'
  };

  const CLUBS = [
    {
      id: '1',
      name: '반려동물산책',
      category: '산책',
      place: '교회 근처 공원',
      schedule: '토요일 오후 4:00',
      capacity: '8명',
      target: '반려동물을 사랑하는 누구나',
      shortDesc: '반려동물과 함께 천천히 걸으며 일상을 나누는 산책 모임입니다.',
      longDesc: '반려동물과 함께 또는 반려동물 없이도 산책 메이트로 참여할 수 있는 모임입니다. 처음 교회 소모임에 들어오는 분도 부담 없이 연결되도록 느긋한 대화와 안전한 산책 동선을 중심으로 운영합니다.',
      tags: ['#강아지환영', '#느긋한교제', '#주말오후'],
      badges: ['추천', '야외'],
      theme: 'linear-gradient(135deg, #2fc58d 0%, #7dd95c 100%)',
      formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSeWZepfXX2rT9x-LIqAq_fsyv9AbC9G2CSQpkJU18yFtxirUQ/viewform?usp=header',
      sampleMembers: [{ name: '김하늘', note: '반려견 보호자' }, { name: '박은서', note: '산책 메이트' }]
    },
    {
      id: '2',
      name: '야구관람',
      category: '문화',
      place: '야구장 또는 단체 관람 공간',
      schedule: '주말 경기 중심',
      capacity: '12명',
      target: '야구 초보부터 팬까지',
      shortDesc: '함께 경기를 보고 응원하며 친해지는 스포츠 교제 모임입니다.',
      longDesc: '직관 일정이 맞는 날은 야구장을 방문하고, 일정이 어렵다면 함께보기 형태로도 운영할 수 있습니다. 응원 문화를 통해 자연스럽게 대화가 이어지며 새가족도 적응하기 좋은 모임입니다.',
      tags: ['#직관가능', '#응원모임', '#스포츠친목'],
      badges: ['인기', '응원'],
      theme: 'linear-gradient(135deg, #7b5cff 0%, #c66dff 100%)',
      formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdDDc6qeQCWBKmoqx4ZvKAfb0BD0DawVdu4l1oSCj9LHviyUA/viewform?usp=header',
      sampleMembers: [{ name: '최민재', note: '야구 팬' }, { name: '정서윤', note: '입문자' }]
    },
    {
      id: '3',
      name: '러닝',
      category: '운동',
      place: '탄천/공원 코스',
      schedule: '화·목 저녁 또는 주말 아침',
      capacity: '10명',
      target: '건강 습관을 만들고 싶은 분',
      shortDesc: '함께 뛰며 건강한 루틴을 만드는 러닝 모임입니다.',
      longDesc: '러닝 실력보다 꾸준함을 중요하게 생각하는 모임입니다. 개인 페이스를 존중하며 초보자도 무리 없이 참여할 수 있도록 짧은 코스부터 함께 시작합니다.',
      tags: ['#5km도전', '#건강습관', '#기초체력'],
      badges: ['얼리버드', '운동'],
      theme: 'linear-gradient(135deg, #ff6b6b 0%, #ffb36c 100%)',
      formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdf3OhtO8xo-i0CcGZKbGcZ0C6tlL9KsfaZW-zsgQ-HVVGKaw/viewform?usp=header',
      sampleMembers: [{ name: '송다은', note: '러닝 초보' }, { name: '임현우', note: '체력 만들기' }]
    },
    {
      id: '4',
      name: '장산등산',
      category: '운동',
      place: '장산 코스',
      schedule: '토요일 오전 9:00',
      capacity: '10명',
      target: '힐링과 교제를 함께 원하는 분',
      shortDesc: '자연 속에서 걸으며 신앙과 삶을 나누는 등산 모임입니다.',
      longDesc: '부담 없는 코스로 계절별 산행을 진행하고, 산행 후 브런치 또는 티타임 교제를 이어갈 수 있습니다. 등산 실력보다 함께 걷고 싶은 마음을 더 중요하게 생각합니다.',
      tags: ['#주말아침', '#힐링', '#자연속교제'],
      badges: ['주말', '자연'],
      theme: 'linear-gradient(135deg, #ff8d6d 0%, #ffcb6b 100%)',
      formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdQ_c6NpwVyodQNS0i3Z-2RmBqYwq36OVk_ESuhQ4IDD0Gb5A/viewform?usp=header',
      sampleMembers: [{ name: '이서준', note: '주말 등산 선호' }]
    },
    {
      id: '5',
      name: '카페투어',
      category: '카페',
      place: '동네/핫플 카페',
      schedule: '격주 토요일 오후',
      capacity: '8명',
      target: '편안한 대화를 원하는 분',
      shortDesc: '좋은 카페를 함께 방문하며 편하게 이야기를 나누는 모임입니다.',
      longDesc: '커피와 디저트를 매개로 편안한 대화를 나누는 모임입니다. 조용한 분위기의 교제를 선호하는 분에게 잘 맞고, 처음 온 새가족도 부담 없이 합류하기 좋습니다.',
      tags: ['#커피좋아', '#감성공간', '#편안한대화'],
      badges: ['감성', '교제'],
      theme: 'linear-gradient(135deg, #8a5b3f 0%, #d8a96a 100%)',
      formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLScRjpAU201gIKqmpbH6UXKZTjQsY2lUoUkAOnBZtn09iA8pcA/viewform?usp=header',
      sampleMembers: [{ name: '장하린', note: '카페 탐방' }]
    },
    {
      id: '6',
      name: '아침걷기',
      category: '산책',
      place: '교회 주변 산책로',
      schedule: '평일 오전 6:30',
      capacity: '7명',
      target: '출근 전 짧은 교제를 원하는 분',
      shortDesc: '아침에 함께 걸으며 하루를 말씀과 기도로 시작하는 모임입니다.',
      longDesc: '짧은 시간이라도 규칙적으로 만나고 싶은 분에게 적합합니다. 부담 없는 속도로 걷고, 짧은 묵상과 기도를 더해 하루를 단정하게 시작합니다.',
      tags: ['#말씀묵상', '#가벼운운동', '#출근전'],
      badges: ['조용한모임', '아침'],
      theme: 'linear-gradient(135deg, #34c38f 0%, #76d86a 100%)',
      formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdBMD8-efsVoNyUu4_qqu3QrQ0ir0zlbX1XWuR5qeYuXMSDpA/viewform?usp=header',
      sampleMembers: [{ name: '조은비', note: '묵상 루틴' }]
    },
    {
      id: '7',
      name: '야간온라인기도',
      category: '온라인',
      place: 'Zoom / Meet',
      schedule: '평일 밤 10:00',
      capacity: '제한 없음',
      target: '직장인과 늦은 일정이 있는 분',
      shortDesc: '온라인으로 함께 모여 하루를 기도로 마무리하는 모임입니다.',
      longDesc: '이동 부담 없이 참여할 수 있어 가장 진입 장벽이 낮습니다. 늦은 시간에도 함께 기도하는 리듬을 만들 수 있고, 중보 제목을 나누며 공동체성을 쌓을 수 있습니다.',
      tags: ['#줌모임', '#중보기도', '#직장인추천'],
      badges: ['온라인', '기도'],
      theme: 'linear-gradient(135deg, #1f2937 0%, #3767ff 100%)',
      formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdxIkWMeei5VWTC2YY7Kd0k7nbEb_jSMzIUiCWe_dMBuVq9GQ/viewform?usp=header',
      sampleMembers: [{ name: '이도현', note: '온라인 정기 참여' }]
    },
    {
      id: '8',
      name: '근력운동',
      category: '운동',
      place: '헬스장/교회공간',
      schedule: '주 1회 저녁',
      capacity: '6명',
      target: '건강한 루틴 형성을 원하는 분',
      shortDesc: '기초 자세부터 함께 배우며 건강한 운동 습관을 만드는 모임입니다.',
      longDesc: '무리한 강도보다는 자세와 꾸준함에 집중합니다. 헬스 초보자도 함께 시작할 수 있도록 서로 체크하며 건강한 루틴을 쌓아갑니다.',
      tags: ['#웨이트입문', '#건강관리', '#루틴형성'],
      badges: ['성장', '루틴'],
      theme: 'linear-gradient(135deg, #ff7272 0%, #ffb86a 100%)',
      formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdpZFlpXBMleuJMXqH5GahEENJ7gVKpMiyIAxS2Dw08R-WjrQ/viewform?usp=header',
      sampleMembers: [{ name: '박시온', note: '헬스 입문' }]
    },
    {
      id: '9',
      name: '검도',
      category: '운동',
      place: '검도장 연계',
      schedule: '토요일 오전 또는 평일 저녁',
      capacity: '6명',
      target: '새로운 운동과 집중 훈련을 원하는 분',
      shortDesc: '몸과 마음을 함께 세우는 검도 체험·훈련 모임입니다.',
      longDesc: '예절과 집중, 기초 체력을 함께 세울 수 있는 특색 있는 모임입니다. 체험형으로 시작해도 좋고, 정기적인 훈련 모임으로 확장하기에도 적합합니다.',
      tags: ['#무도입문', '#집중력향상', '#예절훈련'],
      badges: ['집중', '도전'],
      theme: 'linear-gradient(135deg, #7c5cff 0%, #ff7a76 100%)',
      formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLScgEig5beskzKjokiY5LvDYHtH43dHl7xR2AQHKHpel8VICYA/viewform?usp=header',
      sampleMembers: [{ name: '유성민', note: '검도 체험 희망' }]
    }
  ];

  const CATEGORY_ORDER = ['전체', '운동', '산책', '카페', '온라인', '문화'];
  const AVATAR_COLORS = ['#6d4eff', '#ff7a76', '#2fc58d', '#ffb36c', '#4f8cff', '#8a5bff'];

  function getClubById(id) {
    return CLUBS.find((club) => club.id === String(id));
  }

  function getQueryParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  function initials(name) {
    return (name || '?').trim().slice(0, 1);
  }

  function formatDate(value) {
    if (!value) return '-';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;
  }

  function escapeHtml(text) {
    return String(text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  async function fetchMembers() {
    if (!CONFIG.apiBaseUrl || CONFIG.apiBaseUrl.includes('YOUR_APPS_SCRIPT_WEBAPP_URL')) {
      return buildFallbackMembers();
    }
    try {
      const response = await fetch(`${CONFIG.apiBaseUrl}?action=members`, { method: 'GET' });
      const data = await response.json();
      if (!data.ok) throw new Error(data.message || 'API 오류');
      return data.data || {};
    } catch (error) {
      console.warn('API 연결 실패, 샘플 데이터를 사용합니다.', error);
      return buildFallbackMembers();
    }
  }

  function buildFallbackMembers() {
    const grouped = {};
    CLUBS.forEach((club) => {
      grouped[club.id] = club.sampleMembers.map((member, index) => ({
        recordId: `sample-${club.id}-${index}`,
        memberName: member.name,
        note: member.note,
        submittedAt: '',
        status: 'approved',
        source: 'sample'
      }));
    });
    return grouped;
  }

  function createChip(label, active) {
    return `<button class="chip ${active ? 'active' : ''}" data-category="${label}">${label}</button>`;
  }

  function renderIndexPage() {
    const page = document.body.dataset.page;
    if (page !== 'index') return;

    const grid = document.getElementById('moimGrid');
    const chipsWrap = document.getElementById('categoryChips');
    const searchInput = document.getElementById('searchInput');
    let currentCategory = '전체';
    let memberMap = buildFallbackMembers();

    chipsWrap.innerHTML = CATEGORY_ORDER.map((label) => createChip(label, label === '전체')).join('');

    const renderCards = () => {
      const keyword = (searchInput.value || '').trim().toLowerCase();
      const filtered = CLUBS.filter((club) => {
        const categoryMatch = currentCategory === '전체' || club.category === currentCategory;
        const keywordText = [club.name, club.category, club.shortDesc, club.longDesc, club.tags.join(' ')].join(' ').toLowerCase();
        const keywordMatch = !keyword || keywordText.includes(keyword);
        return categoryMatch && keywordMatch;
      });

      grid.innerHTML = filtered.map((club) => {
        const count = (memberMap[club.id] || []).length;
        return `
          <article class="moim-card">
            <div class="moim-cover" style="background:${club.theme}">
              <div class="cover-badges">${club.badges.map((badge) => `<span class="cover-badge">${badge}</span>`).join('')}</div>
              <h3>${escapeHtml(club.name)}</h3>
            </div>
            <div class="moim-body">
              <div class="meta-text">${escapeHtml(club.place)} · ${escapeHtml(club.schedule)}</div>
              <p class="moim-desc">${escapeHtml(club.shortDesc)}</p>
              <div class="tag-list">${club.tags.map((tag) => `<span class="tag-pill">${escapeHtml(tag)}</span>`).join('')}</div>
              <div class="info-grid">
                <div class="info-box"><span>정원</span><strong>${escapeHtml(club.capacity)}</strong></div>
                <div class="info-box"><span>추천 대상</span><strong>${escapeHtml(club.target)}</strong></div>
              </div>
              <div class="card-footer-row">
                <span class="member-inline">현재 참여자 ${count}명</span>
                <a class="btn btn-primary" href="moim-detail.html?id=${club.id}">자세히 보기</a>
              </div>
            </div>
          </article>
        `;
      }).join('');
    };

    chipsWrap.addEventListener('click', (event) => {
      const button = event.target.closest('.chip');
      if (!button) return;
      currentCategory = button.dataset.category;
      [...chipsWrap.querySelectorAll('.chip')].forEach((chip) => chip.classList.toggle('active', chip === button));
      renderCards();
    });

    searchInput.addEventListener('input', renderCards);
    renderCards();

    fetchMembers().then((data) => {
      memberMap = data;
      renderCards();
    });
  }

  function renderDetailPage() {
    const page = document.body.dataset.page;
    if (page !== 'detail') return;

    const club = getClubById(getQueryParam('id') || '1');
    if (!club) {
      window.location.href = 'index.html';
      return;
    }

    const hero = document.getElementById('detailHero');
    const description = document.getElementById('detailDescription');
    const tags = document.getElementById('detailTags');
    const info = document.getElementById('detailInfo');
    const applyButton = document.getElementById('applyButton');
    const memberGrid = document.getElementById('memberGrid');
    const memberEmpty = document.getElementById('memberEmpty');

    document.title = `${club.name} | 부산온누리교회 소모임`;

    hero.style.background = club.theme;
    hero.innerHTML = `
      <span class="hero-badge">${club.category} · ${club.badges.join(' · ')}</span>
      <h1>${escapeHtml(club.name)}</h1>
      <p>${escapeHtml(club.shortDesc)}</p>
      <div class="detail-summary-meta">
        <span>${escapeHtml(club.place)}</span>
        <span>${escapeHtml(club.schedule)}</span>
        <span>${escapeHtml(club.capacity)}</span>
      </div>
    `;

    description.textContent = club.longDesc;
    tags.innerHTML = club.tags.map((tag) => `<span class="tag-pill">${escapeHtml(tag)}</span>`).join('');
    info.innerHTML = `
      <div class="info-item"><span>장소</span><strong>${escapeHtml(club.place)}</strong></div>
      <div class="info-item"><span>운영 시간</span><strong>${escapeHtml(club.schedule)}</strong></div>
      <div class="info-item"><span>정원</span><strong>${escapeHtml(club.capacity)}</strong></div>
      <div class="info-item"><span>추천 대상</span><strong>${escapeHtml(club.target)}</strong></div>
      <div class="info-item"><span>문의</span><strong>${CONFIG.officePhone}</strong></div>
    `;
    applyButton.href = club.formUrl;

    const renderMembers = (members) => {
      if (!members.length) {
        memberGrid.innerHTML = '';
        memberEmpty.classList.remove('hidden');
        return;
      }
      memberEmpty.classList.add('hidden');
      memberGrid.innerHTML = members.map((member, index) => `
        <article class="member-card">
          <div class="member-avatar" style="background:${AVATAR_COLORS[index % AVATAR_COLORS.length]}">${escapeHtml(initials(member.memberName || member.name))}</div>
          <strong>${escapeHtml(member.memberName || member.name)}</strong>
          <span>${escapeHtml(member.note || '참여자')}</span>
          ${member.submittedAt ? `<small>등록일 ${formatDate(member.submittedAt)}</small>` : ''}
        </article>
      `).join('');
    };

    renderMembers(club.sampleMembers.map((item) => ({ memberName: item.name, note: item.note })));
    fetchMembers().then((memberMap) => renderMembers(memberMap[club.id] || []));
  }

  window.MOIM_APP = { CONFIG, CLUBS, getClubById, formatDate, escapeHtml };
  document.addEventListener('DOMContentLoaded', () => {
    renderIndexPage();
    renderDetailPage();
  });
})();
