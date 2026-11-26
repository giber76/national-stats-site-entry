// NusaData — router and page state. Hash routes, no framework:
//   #/                dashboard
//   #/population      population
//   #/economy         economy (GDP nominal / growth toggle)
//   #/provinces       all 38 provinces (search + sort)
//   #/labour          jobs & poverty
//   #/sources         sources & methods
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { dashboard, populationPage, economyPage, provincesPage, labourPage, sourcesPage, missingPage } from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.nav a')];

// Page state that survives re-renders (controls the user has touched).
const state = {
  gdpMode: 'nominal',
  provinceQuery: '',
  provinceSort: 'pop',
};

const ROUTES = {
  '': dashboard,
  '/population': populationPage,
  '/economy': () => economyPage(state),
  '/provinces': () => provincesPage(state),
  '/labour': labourPage,
  '/sources': sourcesPage,
};

function currentPath() {
  const hash = location.hash.replace(/^#/, '');
  return hash === '' || hash === '/' ? '' : hash;
}

function render() {
  window.__shotReady = false;
  const path = currentPath();
  const page = ROUTES[path] || missingPage;
  app.innerHTML = page();
  document.querySelectorAll('.nav a').forEach((a) => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', href === `#${path === '' ? '/' : path}`);
    if (href === `#${path === '' ? '/' : path}`) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  document.title = {
    '': 'NusaData — Statistics Indonesia',
    '/population': 'Population — NusaData',
    '/economy': 'Economy — NusaData',
    '/provinces': 'Provinces — NusaData',
    '/labour': 'Jobs & Poverty — NusaData',
    '/sources': 'Sources & Methods — NusaData',
  }[path] ?? 'NusaData — Statistics Indonesia';
  wireControls();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wireControls() {
  // GDP nominal / growth toggle on the economy page.
  app.querySelectorAll('[data-gdp-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.gdpMode = btn.dataset.gdpMode;
      render();
    });
  });
  // Province search + sort.
  const search = document.getElementById('prov-search');
  if (search) {
    search.addEventListener('input', () => {
      state.provinceQuery = search.value;
      render();
      const again = document.getElementById('prov-search');
      if (again) {
        again.focus();
        again.setSelectionRange(again.value.length, again.value.length);
      }
    });
  }
  const sort = document.getElementById('prov-sort');
  if (sort) {
    sort.addEventListener('change', () => {
      state.provinceSort = sort.value;
      render();
    });
  }
}

window.addEventListener('hashchange', render);
render();
