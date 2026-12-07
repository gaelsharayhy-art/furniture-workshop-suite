/**
 * ============================================================
 *  منطق المجلة
 * ============================================================
 *  ملف واحد بيخدم الصفحتين:
 *   - index.html  → يبني الغلاف وكروت المقالات + فلترة الأقسام
 *   - article.html → يقرأ ?id= من الرابط ويعرض المقال
 */

/* ------------------------- أدوات صغيرة ------------------------- */

const accentOf = (category) => {
  const found = MAGAZINE.categories.find((item) => item.name === category);
  return found ? found.accent : 'gold';
};

function escapeText(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const readingTime = (minutes) => `${minutes} دقائق قراءة`;

const longDate = new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
  day: 'numeric',
  month: 'long',
  year: 'numeric'
});

const formatDate = (value) => longDate.format(new Date(value));

/** كارت مقال جاهز */
function articleCard(article) {
  const accent = accentOf(article.category);

  return `
    <article class="story accent-${accent}">
      <a class="story__link" href="article.html?id=${encodeURIComponent(article.id)}">
        <div class="story__art">${COVERS[article.cover] || COVERS.sofa}</div>
        <div class="story__body">
          <div class="story__meta">
            <span class="tag">${escapeText(article.category)}</span>
            <span class="dot"></span>
            <span>${readingTime(article.minutes)}</span>
          </div>
          <h3 class="story__title">${escapeText(article.title)}</h3>
          <p class="story__excerpt">${escapeText(article.excerpt)}</p>
          <span class="story__more">اقرأ المقال <span aria-hidden="true">←</span></span>
        </div>
      </a>
    </article>`;
}

/* ------------------------- الصفحة الرئيسية ------------------------- */

let activeCategory = 'all';

function renderFeatured() {
  const hero = document.getElementById('featured');
  if (!hero) return;

  const featured = MAGAZINE.articles[0];

  hero.innerHTML = `
    <div class="hero__text">
      <p class="hero__kicker">ملف العدد</p>
      <h2 class="hero__title">${escapeText(featured.title)}</h2>
      <p class="hero__excerpt">${escapeText(featured.excerpt)}</p>
      <div class="hero__meta">
        <span class="tag">${escapeText(featured.category)}</span>
        <span>${readingTime(featured.minutes)}</span>
        <span>${formatDate(featured.date)}</span>
      </div>
      <a class="btn" href="article.html?id=${encodeURIComponent(featured.id)}">اقرأ المقال</a>
    </div>
    <div class="hero__art accent-${accentOf(featured.category)}">
      ${COVERS[featured.cover] || COVERS.sofa}
    </div>`;
}

function renderChips() {
  const chips = document.getElementById('catChips');
  if (!chips) return;

  const options = [{ name: 'all', label: 'كل المقالات' }, ...MAGAZINE.categories];

  chips.innerHTML = options
    .map(
      (option) => `
      <button type="button" class="chip ${activeCategory === option.name ? 'is-active' : ''}"
              data-category="${option.name}">
        ${option.name === 'all' ? option.label : escapeText(option.name)}
      </button>`
    )
    .join('');
}

function renderPicks() {
  const grid = document.getElementById('picksGrid');
  if (!grid) return;

  const featuredId = MAGAZINE.articles[0].id;
  const list = MAGAZINE.articles.filter(
    (article) =>
      article.id !== featuredId &&
      (activeCategory === 'all' || article.category === activeCategory)
  );

  grid.innerHTML = list.length
    ? list.map((article) => articleCard(article)).join('')
    : '<p class="empty">مفيش مقالات في القسم ده لسه — جرّب قسم تاني.</p>';
}

function renderTiles() {
  const tiles = document.getElementById('sectionTiles');
  if (!tiles) return;

  tiles.innerHTML = MAGAZINE.categories
    .map((category) => {
      const count = MAGAZINE.articles.filter((article) => article.category === category.name).length;
      return `
        <button type="button" class="tile accent-${category.accent}" data-category="${category.name}">
          <strong>${escapeText(category.name)}</strong>
          <span>${count} ${count === 1 ? 'مقال' : 'مقالات'}</span>
        </button>`;
    })
    .join('');
}

function bindFilters() {
  const handle = (event) => {
    const button = event.target.closest('[data-category]');
    if (!button) return;

    activeCategory = button.dataset.category;
    renderChips();
    renderPicks();

    const picks = document.getElementById('picks');
    if (picks && button.classList.contains('tile')) {
      picks.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const chips = document.getElementById('catChips');
  const tiles = document.getElementById('sectionTiles');

  if (chips) chips.addEventListener('click', handle);
  if (tiles) tiles.addEventListener('click', handle);
}

/* ------------------------- صفحة المقال ------------------------- */

function renderArticle() {
  const head = document.getElementById('articleHead');
  if (!head) return;

  const params = new URLSearchParams(location.search);
  const id = params.get('id') || MAGAZINE.articles[0].id;
  const article = MAGAZINE.articles.find((item) => item.id === id) || MAGAZINE.articles[0];

  document.title = `${article.title} — ${MAGAZINE.name}`;

  head.innerHTML = `
    <div class="article__meta">
      <span class="tag">${escapeText(article.category)}</span>
      <span>${formatDate(article.date)}</span>
      <span>${readingTime(article.minutes)}</span>
    </div>
    <h1 class="article__title">${escapeText(article.title)}</h1>
    <p class="article__excerpt">${escapeText(article.excerpt)}</p>`;

  const art = document.getElementById('articleArt');
  art.className = `article__art accent-${accentOf(article.category)}`;
  art.innerHTML = COVERS[article.cover] || COVERS.sofa;

  const body = document.getElementById('articleBody');
  body.innerHTML = article.body
    .map((block) => {
      if (block.t === 'h') return `<h2>${escapeText(block.text)}</h2>`;
      if (block.t === 'quote') return `<blockquote>${escapeText(block.text)}</blockquote>`;
      if (block.t === 'list') {
        return `<ul>${block.items.map((item) => `<li>${escapeText(item)}</li>`).join('')}</ul>`;
      }
      return `<p>${escapeText(block.text)}</p>`;
    })
    .join('');

  const relatedGrid = document.getElementById('relatedGrid');
  if (relatedGrid) {
    relatedGrid.innerHTML = MAGAZINE.articles
      .filter((item) => item.id !== article.id)
      .slice(0, 3)
      .map((item) => articleCard(item))
      .join('');
  }
}

/* ------------------------------ التشغيل ------------------------------ */

document.addEventListener('DOMContentLoaded', () => {
  const issue = document.getElementById('issueLine');
  if (issue) issue.textContent = MAGAZINE.issue;

  renderFeatured();
  renderChips();
  renderPicks();
  renderTiles();
  bindFilters();
  renderArticle();
});
