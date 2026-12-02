// ===== Dark mode (lesson 2) =====
const themeToggle = document.querySelector('#theme-toggle');

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.body.classList.toggle('dark', isDark);
  themeToggle.textContent = isDark ? 'Light mode' : 'Dark mode';
  themeToggle.setAttribute('aria-pressed', String(isDark));
}

applyTheme(localStorage.getItem('theme') || 'light');

themeToggle.addEventListener('click', () => {
  const nextTheme = document.body.classList.contains('dark') ? 'light' : 'dark';
  localStorage.setItem('theme', nextTheme);
  applyTheme(nextTheme);
});

// ===== Projects (Tasks 2–5 + Homework & Stretch) =====
const projects = [
  {
    title: 'TravelUZ Landing Page',
    text: 'Responsive travel agency homepage built with semantic HTML.',
    tag: 'html',
    image: 'images/project-html.svg',
    link: 'projects/traveluz.html',
  },
  {
    title: 'Café Menu & Grid Layout',
    text: 'Modern coffee shop menu using CSS Flexbox and Grid.',
    tag: 'css',
    image: 'images/project-css.svg',
    link: 'projects/cafe-menu.html',
  },
  {
    title: 'Personal Portfolio Site',
    text: 'Dark mode toggle with localStorage and interactive project cards.',
    tag: 'js',
    image: 'images/project-js.svg',
    link: 'projects/portfolio-darkmode.html',
  },
  {
    title: 'Guestbook Web App',
    text: 'Full-stack guestbook with login, validation, and error handling.',
    tag: 'js',
    image: 'images/project-guestbook.svg',
    link: 'projects/guestbook-preview.html',
  },
  {
    title: 'Samarkand City Notes',
    text: 'Clean multi-section city guide written in pure HTML.',
    tag: 'html',
    image: 'images/project-notes.svg',
    link: 'projects/samarkand-notes.html',
  },
];

const list = document.querySelector('.cards');
const counter = document.querySelector('#project-counter');
const buttons = document.querySelectorAll('.filters button');
const searchInput = document.querySelector('#search-input');
const sortButton = document.querySelector('#sort-btn');

let activeTag = localStorage.getItem('projectFilter') || 'all';
let searchQuery = '';
let sortAZ = false;

function showProjects(items) {
  counter.textContent = `${items.length} of ${projects.length} projects`;

  if (items.length === 0) {
    list.innerHTML = '<p class="empty-state">No projects here yet</p>';
    return;
  }

  list.innerHTML = items.map(p => `
    <article class="card">
      <img src="${p.image}" alt="${p.title}">
      <div class="card-body">
        <h3>${p.title}</h3>
        <p>${p.text}</p>
        <div class="card-footer">
          <span class="tag">${p.tag}</span>
          <a class="card-link" href="${p.link}">View</a>
        </div>
      </div>
    </article>`).join('');
}

function updateProjectsView() {
  let result = activeTag === 'all'
    ? projects
    : projects.filter(p => p.tag === activeTag);

  if (searchQuery) {
    result = result.filter(p => p.title.toLowerCase().includes(searchQuery));
  }

  if (sortAZ) {
    result = [...result].sort((a, b) => a.title.localeCompare(b.title));
  }

  showProjects(result);
}

function setActiveButton(tag) {
  buttons.forEach(b => b.classList.remove('active'));
  const match = Array.from(buttons).find(b => b.dataset.tag === tag) || buttons[0];
  match.classList.add('active');
  activeTag = match.dataset.tag;
}

setActiveButton(activeTag);
updateProjectsView();

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const tag = button.dataset.tag;
    localStorage.setItem('projectFilter', tag);
    setActiveButton(tag);
    updateProjectsView();
  });
});

searchInput.addEventListener('input', () => {
  searchQuery = searchInput.value.trim().toLowerCase();
  updateProjectsView();
});

sortButton.addEventListener('click', () => {
  sortAZ = !sortAZ;
  sortButton.setAttribute('aria-pressed', String(sortAZ));
  sortButton.textContent = sortAZ ? 'Sorted A–Z' : 'Sort A–Z';
  updateProjectsView();
});

// ===== Back to top (Homework) =====
const backToTop = document.querySelector('#back-to-top');

window.addEventListener('scroll', () => {
  backToTop.hidden = window.scrollY <= 200;
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== Contact form (Tasks 6–8 + Character counter) =====
const form = document.querySelector('#contact-form');
const note = document.querySelector('#form-note');
const messageCounter = document.querySelector('#message-counter');

form.message.addEventListener('input', () => {
  messageCounter.textContent = `${form.message.value.length} / 500`;
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const text = form.message.value.trim();
  if (text.length < 10) {
    note.textContent = 'Please write at least 10 characters.';
    return;
  }

  note.textContent = 'Sending…';
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });

    if (response.ok) {
      note.textContent = 'Thanks! I will reply soon.';
      form.reset();
      messageCounter.textContent = '0 / 500';
    } else {
      note.textContent = 'Something went wrong. Try again.';
    }
  } catch {
    note.textContent = 'Something went wrong. Try again.';
  }
});
