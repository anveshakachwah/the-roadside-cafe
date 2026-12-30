const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  }));
}

const filters = [...document.querySelectorAll('.filter')];
const panels = [...document.querySelectorAll('.menu-panel')];
const search = document.querySelector('#menuSearch');
const noResults = document.querySelector('#noResults');
let activeFilter = 'all';

function updateMenu() {
  const query = (search?.value || '').trim().toLowerCase();
  let visibleCount = 0;
  panels.forEach(panel => {
    const categoryMatch = activeFilter === 'all' || panel.dataset.category === activeFilter;
    const searchText = `${panel.dataset.search || ''} ${panel.textContent}`.toLowerCase();
    const searchMatch = !query || searchText.includes(query);
    const visible = categoryMatch && searchMatch;
    panel.hidden = !visible;
    if (visible) visibleCount += 1;
  });
  if (noResults) noResults.hidden = visibleCount !== 0;
}

filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => {
    item.classList.remove('active');
    item.setAttribute('aria-pressed', 'false');
  });
  button.classList.add('active');
  button.setAttribute('aria-pressed', 'true');
  activeFilter = button.dataset.filter;
  updateMenu();
}));
search?.addEventListener('input', updateMenu);

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
} else {
  document.querySelectorAll('.reveal').forEach(element => element.classList.add('visible'));
}
