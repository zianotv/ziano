const categories = [
    {
        "id": "all",
        "name": "Todos os Cursos",
        "icon": "bi bi-grid"
    },
    {
        "id": "programacao",
        "name": "Programação",
        "icon": "bi bi-code-slash"
    },
    {
        "id": "dados",
        "name": "Dados",
        "icon": "bi bi-database"
    },
    {
        "id": "ia",
        "name": "Inteligência Artificial",
        "icon": "bi bi-robot"
    },
    {
        "id": "favoritos",
        "name": "Favoritos",
        "icon": "bi bi-star"
    }
];

let currentCategory = 'all';
let currentSearch = '';
const favoritesKey = 'zianotv-favorites';
let lastOpenedCard = null;

const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const categoryNav = document.getElementById('categoryNav');
const categoryTitle = document.getElementById('categoryTitle');
const courseGrid = document.getElementById('courseGrid');
const mobileMenu = document.getElementById('mobileMenu');
const courseModal = document.getElementById('courseModal');
const courseModalContent = document.getElementById('courseModalContent');

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getCategoryName(id) {
  const category = categories.find(item => item.id === id);
  return category ? category.name : id;
}

function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(favoritesKey)) || [];
  } catch {
    return [];
  }
}

function isFavorite(id) {
  return getFavorites().includes(id);
}

function toggleFavorite(id) {
  const favorites = getFavorites();
  const index = favorites.indexOf(id);

  if (index === -1) {
    favorites.push(id);
  } else {
    favorites.splice(index, 1);
  }

  localStorage.setItem(favoritesKey, JSON.stringify(favorites));

  openCourse(id);
  renderCategories();
  renderGrid();
}

function renderCategories() {
  categoryNav.innerHTML = categories.map(category => `
    <button
      type="button"
      class="category-button ${currentCategory === category.id ? 'active' : ''}"
      data-category="${escapeHtml(category.id)}"
      ${currentCategory === category.id ? 'aria-current="page"' : ''}
    >
      <i class="${escapeHtml(category.icon)}" aria-hidden="true"></i>
      <span>${escapeHtml(category.name)}</span>
    </button>
  `).join('');
}

function selectCategory(id) {
  currentCategory = id;
  const category = categories.find(item => item.id === id);

  categoryTitle.textContent = category
    ? category.name
    : 'Todos os Cursos';

  renderCategories();
  renderGrid();
  closeSidebarOnMobile();
}

function toggleSidebar() {
  if (window.innerWidth > 768) return;

  const open = sidebar.classList.toggle('open');

  overlay.classList.toggle('hidden', !open);
  mobileMenu.setAttribute('aria-expanded', String(open));
}

function toggleSidebarCollapse() {
  if (window.innerWidth <= 768) return;

  const collapsed = sidebar.classList.toggle('collapsed');

  document.getElementById('sidebarToggle').setAttribute(
    'aria-expanded',
    String(!collapsed)
  );
}

function closeSidebarOnMobile() {
  if (window.innerWidth > 768) return;

  sidebar.classList.remove('open');
  overlay.classList.add('hidden');
  mobileMenu.setAttribute('aria-expanded', 'false');
}

function handleSearch(value) {
  currentSearch = value.toLowerCase().trim();
  renderGrid();
}

function getFilteredCourses() {
  const favorites = getFavorites();

  return coursesData.filter(course => {
    const categoryMatch =
      currentCategory === 'all' ||
      (
        currentCategory === 'favoritos' &&
        favorites.includes(course.id)
      ) ||
      course.category === currentCategory;

    const searchMatch =
      !currentSearch ||
      course.title.toLowerCase().includes(currentSearch) ||
      course.instructor.toLowerCase().includes(currentSearch);

    return categoryMatch && searchMatch;
  });
}

function renderGrid() {
  const courses = getFilteredCourses();
  if (!courses.length) {
    courseGrid.innerHTML = `
      <div class="empty">
        <i class="bi bi-mortarboard-fill"></i>
        <p>Nenhum curso encontrado.</p>
      </div>
    `;

    return;
  }

  courseGrid.innerHTML = courses.map(course => `
    <article class="card" data-course="${escapeHtml(course.id)}">
      <figure class="poster">
        <img
          src="${escapeHtml(course.poster)}"
          alt=""
          loading="lazy"
        >
      </figure>

      <h2 class="title">
        <button
          type="button"
          class="card-link"
          aria-haspopup="dialog"
        >${escapeHtml(course.title)}</button>
      </h2>
    </article>
  `).join('');
}

function openCourse(id) {
  const course = coursesData.find(item => item.id === id);

  if (!course) return;

  const favorite = isFavorite(course.id);

  courseModalContent.innerHTML = `
    <button
      type="button"
      class="modal-close"
      data-action="close"
      aria-label="Fechar"
    >
      <i class="bi bi-x-lg"></i>
    </button>

    <section class="modal-header">

      <img
        src="${escapeHtml(course.poster)}"
        alt=""
        class="modal-thumb"
      >

      <div class="modal-info">

        <h2 id="courseModalTitle">${escapeHtml(course.title)}</h2>

        <div class="meta-line">
          <strong>Instrutor:</strong>
          <span>${escapeHtml(course.instructor)}</span>
        </div>

        <div class="meta-line">
          <strong>Categoria:</strong>
          <span>${escapeHtml(getCategoryName(course.category))}</span>
        </div>

        <div class="meta-line">
          <strong>Nível:</strong>
          <span>${escapeHtml(course.level)}</span>
        </div>

        <div class="meta-line">
          <strong>Duração:</strong>
          <span>${escapeHtml(course.duration)}</span>
        </div>

        <div class="meta-line">
          <strong>Lançamento:</strong>
          <span>${escapeHtml(course.date)}</span>
        </div>

        <div class="meta-line">
          <strong>Descrição:</strong>
          <span>${escapeHtml(course.description)}</span>
        </div>

        <div class="modal-actions">

          <a
            class="watch"
            href="player/?curso=${encodeURIComponent(course.id)}"
          >
            <svg
              aria-hidden="true"
              fill="currentColor"
              viewBox="0 0 36 36"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M32.16,16.08,8.94,4.47A2.07,2.07,0,0,0,6,6.32V29.53a2.06,2.06,0,0,0,3,1.85L32.16,19.77a2.07,2.07,0,0,0,0-3.7Z"></path>
            </svg>

            Assistir
          </a>

          <button
            type="button"
            class="favorite-modal ${favorite ? 'active' : ''}"
            data-action="favorite"
            aria-label="${favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}"
          >
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M23.9986 5L17.8856 17.4776L4 19.4911L14.0589 29.3251L11.6544 43L23.9986 36.4192L36.3454 43L33.9586 29.3251L44 19.4911L30.1913 17.4776L23.9986 5Z"
                fill="none"
                stroke="#fff"
                stroke-width="4"
                stroke-linejoin="round"
              />
            </svg>

            ${favorite ? 'Favoritado' : 'Favoritar'}
          </button>

        </div>

      </div>

    </section>
  `;

  courseModal.dataset.course = String(course.id);
  courseModal.setAttribute('aria-labelledby', 'courseModalTitle');

  if (!courseModal.open) {
    courseModal.showModal();
  }
}

function closeCourse() {
  courseModal.close();
}

courseModal.addEventListener('click', event => {
  if (event.target === courseModal) {
    closeCourse();
    return;
  }

  const action = event.target.closest('[data-action]');
  if (!action) return;

  if (action.dataset.action === 'close') {
    closeCourse();
  } else if (action.dataset.action === 'favorite') {
    toggleFavorite(Number(courseModal.dataset.course));
    courseModalContent.querySelector('[data-action="favorite"]')?.focus();
  }
});

categoryNav.addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (button) selectCategory(button.dataset.category);
});

courseGrid.addEventListener('click', event => {
  const card = event.target.closest('[data-course]');
  if (!card) return;

  lastOpenedCard = card.querySelector('.card-link');
  openCourse(Number(card.dataset.course));
});

courseModal.addEventListener('close', () => {
  const id = courseModal.dataset.course;
  const card = courseGrid.querySelector(`[data-course="${CSS.escape(id || '')}"] .card-link`);
  (card || (lastOpenedCard?.isConnected ? lastOpenedCard : null))?.focus();
});

courseModal.addEventListener('cancel', event => {
  event.preventDefault();
  closeCourse();
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    sidebar.classList.remove('open');
    overlay.classList.add('hidden');
  }
});

window.addEventListener('DOMContentLoaded', () => {
  renderCategories();
  renderGrid();
});
