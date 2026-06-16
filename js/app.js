// Festival Campus - Application Logic

// 1. 상태 관리 (State)
let state = {
  currentTab: 'home',
  scheduleFilter: 'all', // 'all', 'day1', 'day2', 'day3'
  pubFilter: 'all',      // 'all', 'normal', 'busy', 'waiting'
  pubSearchQuery: '',
  favorites: {
    artists: [], // 아티스트 ID 배열
    events: []   // 행사 ID 배열
  },
  selectedMapLocationId: null
};

// 2. 초기화 (Initialization)
document.addEventListener('DOMContentLoaded', () => {
  // 로컬 스토리지에서 즐겨찾기 불러오기
  loadFavorites();
  
  // 초기 데이터 렌더링
  renderHomeHighlights();
  renderSchedule();
  renderArtists();
  renderPubs();
  renderMapPins();
  
  // 첫 화면 렌더링
  switchTab('home');
});

// 3. 즐겨찾기 로드 및 저장 (LocalStorage)
function loadFavorites() {
  const saved = localStorage.getItem('festival_campus_favs');
  if (saved) {
    try {
      state.favorites = JSON.parse(saved);
      // 예외 복구 구조
      if (!state.favorites.artists) state.favorites.artists = [];
      if (!state.favorites.events) state.favorites.events = [];
    } catch (e) {
      console.error("즐겨찾기 데이터를 불러오는데 실패했습니다.", e);
    }
  }
}

function saveFavorites() {
  localStorage.setItem('festival_campus_favs', JSON.stringify(state.favorites));
}

// 4. 탭 전환 제어 (SPA Routing)
function switchTab(tabId) {
  state.currentTab = tabId;
  
  // 모든 탭 콘텐츠 숨김
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.classList.remove('active');
  });
  
  // 대상 탭 표시
  const targetTab = document.getElementById(`tab-${tabId}`);
  if (targetTab) {
    targetTab.classList.add('active');
  }
  
  // 데스크톱 네비게이션 활성화 처리
  document.querySelectorAll('.nav-desktop .nav-link').forEach(link => {
    if (link.getAttribute('data-tab') === tabId) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
  
  // 모바일 네비게이션 활성화 처리
  document.querySelectorAll('.nav-mobile .nav-mobile-item').forEach(item => {
    if (item.getAttribute('data-tab') === tabId) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
  
  // 탭 관련 특정 데이터 실시간 갱신
  if (tabId === 'favorites') {
    renderFavorites();
  } else if (tabId === 'schedule') {
    renderSchedule();
  } else if (tabId === 'artists') {
    renderArtists();
  } else if (tabId === 'pubs') {
    renderPubs();
  } else if (tabId === 'map') {
    // 특정 마커가 선택되어 있다면 지도 정보 패널 갱신
    if (state.selectedMapLocationId) {
      selectMapLocation(state.selectedMapLocationId);
    }
  }
  
  // 화면 맨 위로 스크롤
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 5. 홈 화면 주요 행사 렌더링
function renderHomeHighlights() {
  const container = document.getElementById('home-highlights');
  if (!container) return;
  
  // 각 카테고리별/날짜별 대표적인 행사 3가지 선정
  const highlights = [
    festivalData.events[1], // 대동제 합동 응원 OT (Day 1)
    festivalData.events[6], // 아티스트 메인 스테이지 (Day 2)
    festivalData.events[9]  // 입실렌티 콘서트 (Day 3)
  ];
  
  container.innerHTML = highlights.map(event => {
    const isFav = isFavorite('event', event.id);
    const favClass = isFav ? 'active' : '';
    
    // 행사와 연계된 아티스트명 가져오기
    let artistTagsHTML = '';
    if (event.artistIds && event.artistIds.length > 0) {
      artistTagsHTML = `<div class="event-artists">` + 
        event.artistIds.map(id => {
          const art = festivalData.artists.find(a => a.id === id);
          return art ? `<span class="artist-tag" onclick="event.stopPropagation(); showArtistDetail('${art.id}')">${art.name}</span>` : '';
        }).join('') + `</div>`;
    }
    
    return `
      <div class="timeline-card glass-panel" onclick="showEventDetail('${event.id}')" style="cursor: pointer;">
        <div class="event-meta">
          <span class="event-time"><i class="fa-regular fa-clock"></i> ${event.date} ${event.time}</span>
          <span class="event-loc"><i class="fa-solid fa-location-dot"></i> ${event.location}</span>
          <span class="event-category">${event.category}</span>
        </div>
        <h3 class="event-title">${event.title}</h3>
        <p class="event-desc">${event.description}</p>
        <div class="event-actions">
          ${artistTagsHTML}
          <button class="bookmark-btn ${favClass}" onclick="handleToggleFavorite('event', '${event.id}', event)">
            <i class="fa-solid fa-heart"></i>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// 6. 축제 일정 탭 렌더링
function filterSchedule(filter) {
  state.scheduleFilter = filter;
  
  // 필터 버튼 활성화 처리
  const buttons = document.querySelectorAll('#tab-schedule .filter-btn');
  buttons.forEach(btn => {
    const text = btn.innerText;
    if (filter === 'all' && text.includes('전체')) btn.classList.add('active');
    else if (filter === 'day1' && text.includes('Day 1')) btn.classList.add('active');
    else if (filter === 'day2' && text.includes('Day 2')) btn.classList.add('active');
    else if (filter === 'day3' && text.includes('Day 3')) btn.classList.add('active');
    else btn.classList.remove('active');
  });
  
  renderSchedule();
}

function renderSchedule() {
  const container = document.getElementById('schedule-timeline');
  if (!container) return;
  
  // 데이터 필터링
  let filteredEvents = festivalData.events;
  if (state.scheduleFilter !== 'all') {
    filteredEvents = festivalData.events.filter(ev => ev.dateKey === state.scheduleFilter);
  }
  
  if (filteredEvents.length === 0) {
    container.innerHTML = `<p class="fav-empty">해당 날짜에 예정된 행사가 없습니다.</p>`;
    return;
  }
  
  container.innerHTML = filteredEvents.map(event => {
    const isFav = isFavorite('event', event.id);
    const favClass = isFav ? 'active' : '';
    
    let artistTagsHTML = '';
    if (event.artistIds && event.artistIds.length > 0) {
      artistTagsHTML = `<div class="event-artists">` + 
        event.artistIds.map(id => {
          const art = festivalData.artists.find(a => a.id === id);
          return art ? `<span class="artist-tag" onclick="event.stopPropagation(); showArtistDetail('${art.id}')">${art.name}</span>` : '';
        }).join('') + `</div>`;
    }
    
    return `
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-card glass-panel" onclick="showEventDetail('${event.id}')" style="cursor: pointer;">
          <div class="event-meta">
            <span class="event-time"><i class="fa-regular fa-clock"></i> ${event.date} ${event.time}</span>
            <span class="event-loc" onclick="event.stopPropagation(); locateOnMap('${event.locationId}')" style="cursor: pointer; text-decoration: underline;" title="지도에서 위치 보기">
              <i class="fa-solid fa-location-dot"></i> ${event.location}
            </span>
            <span class="event-category">${event.category}</span>
          </div>
          <h3 class="event-title">${event.title}</h3>
          <p class="event-desc">${event.description}</p>
          <div class="event-actions">
            ${artistTagsHTML}
            <button class="bookmark-btn ${favClass}" onclick="handleToggleFavorite('event', '${event.id}', event)">
              <i class="fa-solid fa-heart"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// 7. 아티스트 라인업 렌더링
function renderArtists() {
  const container = document.getElementById('artists-grid');
  if (!container) return;
  
  container.innerHTML = festivalData.artists.map(artist => {
    const isFav = isFavorite('artist', artist.id);
    const favClass = isFav ? 'active' : '';
    
    return `
      <div class="artist-card glass-panel" onclick="showArtistDetail('${artist.id}')">
        <button class="bookmark-btn ${favClass}" onclick="handleToggleFavorite('artist', '${artist.id}', event)">
          <i class="fa-solid fa-heart"></i>
        </button>
        <div class="artist-img-wrapper">
          <img class="artist-img" src="${artist.image}" alt="${artist.name}" onerror="this.src='https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=600'">
          <div class="artist-img-overlay"></div>
        </div>
        <div class="artist-card-body">
          <span class="artist-genre">${artist.genre}</span>
          <h3 class="artist-name">${artist.name}</h3>
          <div class="artist-schedule">
            <i class="fa-regular fa-clock"></i> ${artist.performanceTime}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// 8. 학과 주점 렌더링 및 필터링
function filterPubs(filter) {
  state.pubFilter = filter;
  
  // 필터 버튼 활성화 처리
  const buttons = document.querySelectorAll('#tab-pubs .pub-filters .filter-btn');
  buttons.forEach(btn => {
    const text = btn.innerText;
    if (filter === 'all' && text.includes('전체')) btn.classList.add('active');
    else if (filter === 'normal' && text.includes('여유')) btn.classList.add('active');
    else if (filter === 'busy' && text.includes('혼잡')) btn.classList.add('active');
    else if (filter === 'waiting' && text.includes('대기중')) btn.classList.add('active');
    else btn.classList.remove('active');
  });
  
  renderPubs();
}

function handlePubSearch() {
  const searchInput = document.getElementById('pub-search');
  if (searchInput) {
    state.pubSearchQuery = searchInput.value.trim().toLowerCase();
    renderPubs();
  }
}

function renderPubs() {
  const container = document.getElementById('pubs-grid');
  if (!container) return;
  
  let filteredPubs = festivalData.pubs;
  
  // 1. 혼잡도 필터링
  if (state.pubFilter !== 'all') {
    filteredPubs = filteredPubs.filter(pub => pub.status === state.pubFilter);
  }
  
  // 2. 검색 키워드 필터링 (학과명, 주점명, 메뉴)
  if (state.pubSearchQuery) {
    filteredPubs = filteredPubs.filter(pub => {
      const matchDept = pub.dept.toLowerCase().includes(state.pubSearchQuery);
      const matchTitle = pub.title.toLowerCase().includes(state.pubSearchQuery);
      const matchMenu = pub.menu.some(item => item.name.toLowerCase().includes(state.pubSearchQuery));
      return matchDept || matchTitle || matchMenu;
    });
  }
  
  if (filteredPubs.length === 0) {
    container.innerHTML = `<p class="fav-empty">조건에 맞는 주점 정보가 없습니다.</p>`;
    return;
  }
  
  container.innerHTML = filteredPubs.map(pub => {
    const isFav = isFavorite('pub', pub.id); // 주점도 북마크 가능하도록 지원 가능
    // 메뉴 상위 2개 미리보기
    const menuPreview = pub.menu.slice(0, 2).map(item => `
      <li>
        <span>${item.name}</span>
        <span>${item.price}</span>
      </li>
    `).join('');
    
    return `
      <div class="pub-card glass-panel">
        <div>
          <div class="pub-header">
            <span class="pub-dept">${pub.dept}</span>
            <span class="pub-status ${pub.status}">${pub.statusText}</span>
          </div>
          <h3 class="pub-title">${pub.title}</h3>
          <p class="pub-desc">${pub.introduction}</p>
          
          <div class="pub-info-row">
            <div class="pub-info-item">
              <span class="label"><i class="fa-regular fa-clock"></i> 시간</span>
              <span>${pub.time}</span>
            </div>
            <div class="pub-info-item" onclick="locateOnMap('${pub.locationId}')" style="cursor: pointer; text-decoration: underline;" title="지도에서 위치 보기">
              <span class="label"><i class="fa-solid fa-location-dot"></i> 위치</span>
              <span>${pub.location}</span>
            </div>
          </div>

          <div class="pub-menu-preview">
            <div class="pub-menu-preview-title">대표 메뉴 미리보기</div>
            <ul class="pub-menu-list">
              ${menuPreview}
            </ul>
          </div>
        </div>
        
        <button class="pub-detail-btn" onclick="showPubDetail('${pub.id}')">메뉴 전체보기 & 상세 정보</button>
      </div>
    `;
  }).join('');
}

// 9. 인터랙티브 맵 렌더링
function renderMapPins() {
  const container = document.getElementById('map-pins-container');
  if (!container) return;
  
  container.innerHTML = festivalData.locations.map(loc => {
    const activeClass = state.selectedMapLocationId === loc.id ? 'active' : '';
    return `
      <div class="map-marker type-${loc.type} ${activeClass}" 
           style="left: ${loc.x}%; top: ${loc.y}%;" 
           title="${loc.name}"
           onclick="selectMapLocation('${loc.id}')">
        ${loc.icon}
      </div>
    `;
  }).join('');
}

function selectMapLocation(locId) {
  state.selectedMapLocationId = locId;
  
  // 모든 핀에서 active 클래스 제거하고 선택된 핀만 추가
  const pins = document.querySelectorAll('.map-marker');
  pins.forEach(pin => pin.classList.remove('active'));
  
  renderMapPins(); // 지도 핀들 리렌더링해서 액티브 반영
  
  // 정보 패널 내용 갱신
  const panel = document.getElementById('map-info-panel');
  if (!panel) return;
  
  const loc = festivalData.locations.find(l => l.id === locId);
  if (!loc) return;
  
  // 해당 위치에서 열리는 행사 필터링
  const relatedEvents = festivalData.events.filter(ev => ev.locationId === locId);
  let relatedEventsHTML = '';
  
  if (relatedEvents.length > 0) {
    relatedEventsHTML = `
      <div style="margin-top: 1rem;">
        <h4 style="font-size: 0.85rem; color: var(--neon-gold); margin-bottom: 0.5rem;"><i class="fa-solid fa-calendar-check"></i> 여기서 진행되는 주요 행사</h4>
        <ul style="list-style: none; font-size: 0.8rem; display: flex; flex-direction: column; gap: 0.4rem;">
          ${relatedEvents.map(ev => `<li onclick="showEventDetail('${ev.id}')" style="cursor: pointer; color: var(--text-primary); text-decoration: underline;">[${ev.date.split(' ')[0]}] ${ev.title} (${ev.time})</li>`).join('')}
        </ul>
      </div>
    `;
  }
  
  // 해당 위치와 연관된 주점 필터링
  const relatedPubs = festivalData.pubs.filter(pb => pb.locationId === locId);
  let relatedPubsHTML = '';
  if (relatedPubs.length > 0) {
    relatedPubsHTML = `
      <div style="margin-top: 1rem;">
        <h4 style="font-size: 0.85rem; color: var(--neon-pink); margin-bottom: 0.5rem;"><i class="fa-solid fa-beer-mug-empty"></i> 배치된 주요 학과 주점</h4>
        <div style="display: flex; flex-wrap: wrap; gap: 0.4rem;">
          ${relatedPubs.map(pb => `<span class="artist-tag" onclick="showPubDetail('${pb.id}')">${pb.dept}</span>`).join('')}
        </div>
      </div>
    `;
  }
  
  panel.innerHTML = `
    <div class="map-info-content">
      <div class="map-info-title">
        <span>${loc.icon} ${loc.name}</span>
      </div>
      <span class="map-info-type">${getLocationTypeName(loc.type)}</span>
      <p class="map-info-desc" style="margin-top: 0.75rem;">${loc.description}</p>
      
      <div class="map-info-tags">
        ${loc.tags.map(t => `<span class="map-info-tag">#${t}</span>`).join('')}
      </div>
      
      ${relatedEventsHTML}
      ${relatedPubsHTML}
    </div>
  `;
}

function getLocationTypeName(type) {
  switch(type) {
    case 'stage': return '메인 공연장';
    case 'substage': return '광장 서브무대';
    case 'pub': return '주점 운영 구역';
    case 'hill': return '동산 쉼터';
    case 'food': return '푸드트럭 구역';
    case 'safety': return '통합 안전/안내 본부';
    default: return '행사 구역';
  }
}

function locateOnMap(locationId) {
  switchTab('map');
  selectMapLocation(locationId);
}

// 10. 즐겨찾기 보관함 렌더링
function renderFavorites() {
  const artistsContainer = document.getElementById('fav-artists-grid');
  const eventsContainer = document.getElementById('fav-events-timeline');
  const emptyView = document.getElementById('fav-empty-view');
  
  if (!artistsContainer || !eventsContainer || !emptyView) return;
  
  const favArtists = festivalData.artists.filter(art => state.favorites.artists.includes(art.id));
  const favEvents = festivalData.events.filter(ev => state.favorites.events.includes(ev.id));
  
  // 두 목록이 모두 비어 있으면 엠프티 뷰 표출
  if (favArtists.length === 0 && favEvents.length === 0) {
    artistsContainer.parentElement.style.display = 'none';
    eventsContainer.parentElement.style.display = 'none';
    emptyView.style.display = 'block';
    return;
  }
  
  emptyView.style.display = 'none';
  
  // 아티스트 즐겨찾기 렌더링
  if (favArtists.length > 0) {
    artistsContainer.parentElement.style.display = 'block';
    artistsContainer.innerHTML = favArtists.map(artist => `
      <div class="artist-card glass-panel" onclick="showArtistDetail('${artist.id}')">
        <button class="bookmark-btn active" onclick="handleToggleFavorite('artist', '${artist.id}', event)">
          <i class="fa-solid fa-heart"></i>
        </button>
        <div class="artist-img-wrapper">
          <img class="artist-img" src="${artist.image}" alt="${artist.name}" onerror="this.src='https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=600'">
          <div class="artist-img-overlay"></div>
        </div>
        <div class="artist-card-body">
          <span class="artist-genre">${artist.genre}</span>
          <h3 class="artist-name">${artist.name}</h3>
          <div class="artist-schedule">
            <i class="fa-regular fa-clock"></i> ${artist.performanceTime}
          </div>
        </div>
      </div>
    `).join('');
  } else {
    artistsContainer.parentElement.style.display = 'none';
  }
  
  // 일정 즐겨찾기 렌더링
  if (favEvents.length > 0) {
    eventsContainer.parentElement.style.display = 'block';
    eventsContainer.innerHTML = favEvents.map(event => `
      <div class="timeline-item">
        <div class="timeline-dot" style="border-color: var(--neon-pink); box-shadow: 0 0 8px var(--neon-pink);"></div>
        <div class="timeline-card glass-panel" onclick="showEventDetail('${event.id}')" style="cursor: pointer;">
          <div class="event-meta">
            <span class="event-time" style="color: var(--neon-pink);"><i class="fa-regular fa-clock"></i> ${event.date} ${event.time}</span>
            <span class="event-loc" onclick="event.stopPropagation(); locateOnMap('${event.locationId}')" style="cursor: pointer; text-decoration: underline;" title="지도에서 위치 보기">
              <i class="fa-solid fa-location-dot"></i> ${event.location}
            </span>
            <span class="event-category">${event.category}</span>
          </div>
          <h3 class="event-title">${event.title}</h3>
          <p class="event-desc">${event.description}</p>
          <div class="event-actions">
            <button class="bookmark-btn active" onclick="handleToggleFavorite('event', '${event.id}', event)">
              <i class="fa-solid fa-heart"></i>
            </button>
          </div>
        </div>
      </div>
    `).join('');
  } else {
    eventsContainer.parentElement.style.display = 'none';
  }
}

// 11. 즐겨찾기 추가/삭제 토글 기능
function handleToggleFavorite(type, id, event) {
  event.stopPropagation(); // 카드 클릭 모달 방지
  
  const targetArray = type === 'artist' ? state.favorites.artists : state.favorites.events;
  const index = targetArray.indexOf(id);
  
  const targetBtn = event.currentTarget;
  
  if (index > -1) {
    // 이미 있으면 삭제
    targetArray.splice(index, 1);
    targetBtn.classList.remove('active');
  } else {
    // 없으면 추가
    targetArray.push(id);
    targetBtn.classList.add('active');
  }
  
  saveFavorites();
  
  // 실시간으로 탭 화면 갱신 유도
  if (state.currentTab === 'favorites') {
    renderFavorites();
  } else if (state.currentTab === 'home') {
    renderHomeHighlights();
  } else {
    // 다른 탭도 동기화 상태 갱신
    renderSchedule();
    renderArtists();
  }
}

function isFavorite(type, id) {
  const targetArray = type === 'artist' ? state.favorites.artists : state.favorites.events;
  return targetArray.includes(id);
}

// 12. 공용 모달 팝업 컨트롤러 (Detail Modals)
function showModal(imageSrc, contentHTML) {
  const overlay = document.getElementById('modal-overlay');
  const imgElement = document.getElementById('modal-img');
  const bodyContent = document.getElementById('modal-body-content');
  
  if (!overlay || !bodyContent) return;
  
  if (imageSrc) {
    imgElement.src = imageSrc;
    imgElement.style.display = 'block';
    imgElement.nextElementSibling.style.display = 'block'; // Overlay 그라데이션 표시
  } else {
    imgElement.style.display = 'none';
    imgElement.nextElementSibling.style.display = 'none'; // Overlay 숨김
  }
  
  bodyContent.innerHTML = contentHTML;
  
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden'; // 뒷배경 스크롤 방지
}

function closeModal(event) {
  // 모달 영역 바깥을 눌렀을 때만 닫히도록 설정
  if (event.target.id === 'modal-overlay') {
    closeModalDirect();
  }
}

function closeModalDirect() {
  const overlay = document.getElementById('modal-overlay');
  if (overlay) {
    overlay.classList.remove('active');
    document.body.style.overflow = 'auto'; // 스크롤 정상화
  }
}

// 13. 상세정보 바인딩 함수
function showArtistDetail(artistId) {
  const artist = festivalData.artists.find(a => a.id === artistId);
  if (!artist) return;
  
  // 아티스트 대표작 리스트 HTML 생성
  const hitsHTML = artist.hits.map(hit => `<li><i class="fa-solid fa-music"></i> ${hit}</li>`).join('');
  
  const content = `
    <div class="modal-tag">${artist.genre}</div>
    <div class="modal-title-row">
      <h3 class="modal-title">${artist.name}</h3>
    </div>
    
    <ul class="modal-info-list">
      <li>
        <span class="label"><i class="fa-regular fa-clock"></i> 공연 일시</span>
        <strong>${artist.performanceTime}</strong>
      </li>
      <li>
        <span class="label"><i class="fa-solid fa-location-dot"></i> 공연 장소</span>
        <strong style="text-decoration: underline; cursor: pointer;" onclick="closeModalDirect(); locateOnMap('${artist.location === '대운동장 메인무대' ? 'loc-1' : 'loc-1'}')">${artist.location}</strong>
      </li>
    </ul>
    
    <div class="modal-section-title">아티스트 소개</div>
    <p class="modal-desc">${artist.description}</p>
    
    <div class="modal-section-title">주요 히트곡</div>
    <ul class="modal-info-list" style="margin-bottom: 1.5rem; background: none; border: none; padding: 0;">
      ${hitsHTML}
    </ul>
    
    <div style="display: flex; gap: 0.50rem; align-items: center; justify-content: space-between;">
      <a href="https://instagram.com" target="_blank" class="modal-social-link">
        <i class="fa-brands fa-instagram"></i> 공식 인스타그램 (${artist.instagram})
      </a>
    </div>
  `;
  
  showModal(artist.image, content);
}

function showPubDetail(pubId) {
  const pub = festivalData.pubs.find(p => p.id === pubId);
  if (!pub) return;
  
  // 메뉴 항목 전체 목록 생성
  const menuHTML = pub.menu.map(item => `
    <div class="modal-menu-item">
      <span class="modal-menu-name">${item.name}</span>
      <span class="modal-menu-price">${item.price}</span>
    </div>
  `).join('');
  
  const content = `
    <div class="modal-tag">${pub.dept}</div>
    <div class="modal-title-row">
      <h3 class="modal-title">${pub.title}</h3>
      <span class="pub-status ${pub.status}" style="font-size: 0.85rem; padding: 0.25rem 0.75rem; border-radius: 20px;">${pub.statusText}</span>
    </div>
    
    <ul class="modal-info-list">
      <li>
        <span class="label"><i class="fa-regular fa-clock"></i> 운영 시간</span>
        <span>${pub.time}</span>
      </li>
      <li>
        <span class="label"><i class="fa-solid fa-location-dot"></i> 위치</span>
        <span style="text-decoration: underline; cursor: pointer;" onclick="closeModalDirect(); locateOnMap('${pub.locationId}')">${pub.location}</span>
      </li>
    </ul>
    
    <div class="modal-section-title">주점 소개</div>
    <p class="modal-desc">${pub.introduction}</p>
    
    <div class="modal-section-title">전체 안주/주류 메뉴</div>
    <div class="modal-menu-grid">
      ${menuHTML}
    </div>
  `;
  
  // 주점은 별도의 헤더 사진 없이 깔끔하게 텍스트 위주로 팝업 구성 (혹은 대학 축제 느낌 배경이미지 대용 처리)
  const defaultPubHeaderImage = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600';
  showModal(defaultPubHeaderImage, content);
}

function showEventDetail(eventId) {
  const event = festivalData.events.find(e => e.id === eventId);
  if (!event) return;
  
  let artistSectionHTML = '';
  if (event.artistIds && event.artistIds.length > 0) {
    const artistCards = event.artistIds.map(id => {
      const art = festivalData.artists.find(a => a.id === id);
      if (!art) return '';
      return `
        <div style="display: flex; align-items: center; gap: 0.75rem; background: rgba(255,255,255,0.03); padding: 0.5rem; border-radius: 8px; border: 1px solid var(--border-glass); cursor: pointer;" onclick="showArtistDetail('${art.id}')">
          <img src="${art.image}" style="width: 45px; height: 45px; object-fit: cover; border-radius: 50%;" onerror="this.src='https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=100'">
          <div>
            <div style="font-weight: 700; font-size: 0.85rem;">${art.name}</div>
            <div style="font-size: 0.7rem; color: var(--neon-cyan);">${art.genre}</div>
          </div>
        </div>
      `;
    }).join('');
    
    artistSectionHTML = `
      <div class="modal-section-title">출연 아티스트</div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-bottom: 1.5rem;">
        ${artistCards}
      </div>
    `;
  }
  
  const content = `
    <div class="modal-tag">${event.category}</div>
    <div class="modal-title-row">
      <h3 class="modal-title">${event.title}</h3>
    </div>
    
    <ul class="modal-info-list">
      <li>
        <span class="label"><i class="fa-regular fa-calendar"></i> 날짜</span>
        <strong>${event.date}</strong>
      </li>
      <li>
        <span class="label"><i class="fa-regular fa-clock"></i> 시간</span>
        <strong>${event.time}</strong>
      </li>
      <li>
        <span class="label"><i class="fa-solid fa-location-dot"></i> 장소</span>
        <strong style="text-decoration: underline; cursor: pointer;" onclick="closeModalDirect(); locateOnMap('${event.locationId}')">${event.location}</strong>
      </li>
    </ul>
    
    <div class="modal-section-title">상세 설명</div>
    <p class="modal-desc">${event.description}</p>
    
    ${artistSectionHTML}
  `;
  
  const defaultEventHeaderImage = 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=600';
  showModal(defaultEventHeaderImage, content);
}
