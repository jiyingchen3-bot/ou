const projects = [
  { id: 1, title: '沿著潮汐，回到鹽田', subtitle: '七股鹽田的地方記憶設計', student: '許以安、曾以喬', year: 2026, award: '金點新秀設計獎｜年度最佳空間設計', category: 'design', categoryLabel: '設計競賽', motif: 'tide', desc: '跟著鹽田職人的一天走進七股，重新認識潮汐、候鳥與曬鹽工序。作品以一組可以帶著走的聲音地圖和生活物件，讓人再次感受鹽田裡的季節。' },
  { id: 2, title: '巷仔口，剛剛好', subtitle: '老街的日常散步提案', student: '林沛蓁', year: 2025, award: '青春設計節｜金獎・社會設計組', category: 'culture', categoryLabel: '地方創生', motif: 'alley', desc: '從一張手繪地圖開始，和老街上的店家一起盤點大家想留下來的日常。重新安排的散步路線，讓遊客走得慢一點，也讓街坊的生活被好好看見。' },
  { id: 3, title: '花窗以外', subtitle: '窗花紋樣與日常織品再設計', student: '陳子晴、吳又寧', year: 2025, award: '放視大賞｜金獎・工藝與設計組', category: 'craft', categoryLabel: '工藝美術', motif: 'flower', desc: '採集老屋窗花的幾何紋樣，拆解、重組，再轉譯為可以每天使用的織品。作品和在地織坊共同打樣，讓傳統紋樣有機會走進新的生活。' },
  { id: 4, title: '好好收下', subtitle: '把水果紙箱變成採集盒', student: '周品妤', year: 2024, award: 'Young Pin 設計獎｜視覺傳達設計類入選', category: 'visual', categoryLabel: '視覺傳達', motif: 'fruit', desc: '以家鄉果園回收的水果紙箱為起點，為看似平凡的季節包裝設計新的使用方法。插畫記下每季果物的來處，拆開的紙盒可以折成立體採集卡。' },
  { id: 5, title: '一桌之後', subtitle: '老屋裡的共享晚餐企劃', student: '蘇允晨、李宥伶', year: 2024, award: '新一代設計展｜產學合作特別獎', category: 'culture', categoryLabel: '地方創生', motif: 'table', desc: '把一張餐桌放進閒置老屋，邀請鄰居帶一道菜和一段故事。從邀請卡、共同菜單到街區餐桌提案，讓「一起吃飯」成為重新認識地方的方法。' },
  { id: 6, title: '山的另一封信', subtitle: '茶產地的氣味採集與包裝', student: '吳詠心', year: 2023, award: '金點新秀設計獎｜產品設計類入選', category: 'design', categoryLabel: '設計競賽', motif: 'mountain', desc: '為一款來自山村的春茶設計一封寄往城市的信。包裝運用茶農的手繪茶園圖，並附上氣味採集卡，邀請收件人循著味道認識茶葉的風土。' },
];

const art = {
  tide: '<div class="art-tide"><span class="art-orbit">QH<br/>FIELD<br/>NOTES</span><i class="tide-sun"></i><i class="tide-bird bird-a"></i><i class="tide-bird bird-b"></i><i class="tide-wave wave-a"></i><i class="tide-wave wave-b"></i><i class="tide-wave wave-c"></i><span class="art-caption">23° 08\' N<br/>120° 06\' E</span></div>',
  alley: '<div class="art-alley"><span class="alley-label">OLD TOWN<br/>WALK CLUB</span><div class="alley-road"></div><i class="shop shop-a"></i><i class="shop shop-b"></i><i class="shop shop-c"></i><i class="shop shop-d"></i><i class="alley-tree"></i><i class="alley-marker">✳</i><span class="art-caption">慢慢走，剛剛好。</span></div>',
  flower: '<div class="art-flower"><span class="flower-title">窗邊<br/>的圖案</span><span class="flower-kicker">PATTERN STUDIES / 01</span><i class="flower-shape"></i><i class="flower-shape flower-second"></i><span class="art-caption">WINDOWS BECOME<br/>SOMETHING NEW.</span></div>',
  fruit: '<div class="art-fruit"><span class="fruit-label">FIELD<br/>FRUITS<br/>ARCHIVE</span><i class="fruit-shape fruit-one"></i><i class="fruit-shape fruit-two"></i><i class="fruit-leaf"></i><div class="fruit-box"><span>產地採集盒<br/><b>SPRING / 04</b></span></div></div>',
  table: '<div class="art-table"><span class="table-title">一桌，<br/>一起。</span><i class="table-plate"></i><i class="table-bowl"></i><i class="table-flower">✳</i><i class="table-chair chair-a"></i><i class="table-chair chair-b"></i><span class="art-caption">SUNDAY DINNER CLUB<br/>SINCE 2024</span></div>',
  mountain: '<div class="art-mountain"><span class="mountain-kicker">A LETTER FROM</span><span class="mountain-title">THE<br/>MOUNTAIN</span><i class="mountain-sun"></i><i class="mountain-peak peak-back"></i><i class="mountain-peak peak-front"></i><span class="mountain-stamp">春<br/>茶</span><span class="art-caption">HANDPICKED IN ALISHAN · 1,200M</span></div>'
};

const grid = document.querySelector('#award-grid');
const search = document.querySelector('#award-search');
const category = document.querySelector('#category-filter');
const resultCount = document.querySelector('#result-count');
const showingCount = document.querySelector('#showing-count');
const emptyState = document.querySelector('#empty-state');
const filterLive = document.querySelector('#active-filters');

function renderAwards() {
  const query = search.value.trim().toLowerCase();
  const kind = category.value;
  const matches = projects.filter(project => {
    const searchable = `${project.title} ${project.subtitle} ${project.student} ${project.award} ${project.categoryLabel} ${project.year}`.toLowerCase();
    return (kind === 'all' || project.category === kind) && searchable.includes(query);
  });
  resultCount.textContent = String(matches.length).padStart(2, '0');
  showingCount.textContent = String(matches.length).padStart(2, '0');
  emptyState.hidden = matches.length > 0;
  grid.innerHTML = matches.map((project, index) => `
    <article class="award-card" style="--card-index:${index}" tabindex="0" role="button" aria-label="查看作品：${project.title}" data-project="${project.id}">
      <div class="award-art art-${project.motif}">${art[project.motif]}<span class="award-stamp">${project.year}<br/>AWARD</span><span class="card-open" aria-hidden="true">↗</span></div>
      <div class="award-meta"><span>${project.categoryLabel} <i>・</i> ${project.year}</span><span>NO. ${String(project.id).padStart(2, '0')}</span></div>
      <h3>${project.title}</h3><p class="award-subtitle">${project.subtitle}</p>
      <div class="award-student"><span class="student-mark">文</span><span>${project.student}<small>文化創意與設計學系</small></span><span class="student-arrow">↗</span></div>
      <div class="award-name"><span>✳</span> ${project.award}</div>
    </article>`).join('');
  const filters = [query ? `「${search.value.trim()}」` : '', kind !== 'all' ? category.selectedOptions[0].text : ''].filter(Boolean);
  filterLive.textContent = filters.length ? `目前條件：${filters.join(' ・ ')}` : '';
}

grid.addEventListener('click', event => {
  const card = event.target.closest('[data-project]');
  if (card) openProject(Number(card.dataset.project));
});
grid.addEventListener('keydown', event => {
  const card = event.target.closest('[data-project]');
  if (card && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); openProject(Number(card.dataset.project)); }
});
search.addEventListener('input', renderAwards);
category.addEventListener('change', renderAwards);
document.querySelector('#clear-filters').addEventListener('click', () => { search.value = ''; category.value = 'all'; renderAwards(); search.focus(); });

const dialog = document.querySelector('#award-dialog');
function openProject(id) {
  const project = projects.find(item => item.id === id);
  if (!project) return;
  document.querySelector('#dialog-art').className = `dialog-art art-${project.motif}`;
  document.querySelector('#dialog-art').innerHTML = art[project.motif];
  document.querySelector('#dialog-meta').textContent = `${project.categoryLabel}　/　${project.year}　/　AWARD NO. ${String(project.id).padStart(2, '0')}`;
  document.querySelector('#dialog-title').textContent = project.title;
  document.querySelector('#dialog-student').textContent = `${project.subtitle}　・　${project.student}`;
  document.querySelector('#dialog-desc').textContent = project.desc;
  document.querySelector('#dialog-award').innerHTML = `<span>✳</span> ${project.award}`;
  dialog.showModal();
}
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

document.querySelector('.menu-toggle').addEventListener('click', event => {
  const button = event.currentTarget;
  const isOpen = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!isOpen));
  button.setAttribute('aria-label', isOpen ? '開啟選單' : '關閉選單');
  document.querySelector('.main-nav').classList.toggle('is-open', !isOpen);
});
document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => {
  document.querySelector('.main-nav').classList.remove('is-open');
  const button = document.querySelector('.menu-toggle'); button.setAttribute('aria-expanded', 'false'); button.setAttribute('aria-label', '開啟選單');
}));
document.addEventListener('keydown', event => {
  if (event.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName) && !dialog.open) { event.preventDefault(); search.focus(); }
});

renderAwards();
