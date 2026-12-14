/*
 * JSON-driven portfolio.
 * Loads data/portfolio.json, then renders every section from that object.
 * All text from the JSON is inserted with textContent (never innerHTML),
 * so the data cannot inject markup.
 */
'use strict';

const DATA_URL = 'data/portfolio.json';

/* ---------- Small DOM helpers ---------- */

/**
 * Create an element.
 * @param {string} tag
 * @param {{className?: string, text?: string, attrs?: Object<string,string>}} [options]
 * @param {Node[]} [children]
 */
function el(tag, options = {}, children = []) {
  const node = document.createElement(tag);
  if (options.className) node.className = options.className;
  if (options.text !== undefined && options.text !== null) node.textContent = String(options.text);
  if (options.attrs) {
    Object.entries(options.attrs).forEach(([name, value]) => {
      if (value !== undefined && value !== null) node.setAttribute(name, String(value));
    });
  }
  children.forEach((child) => child && node.appendChild(child));
  return node;
}

/** Allow only http(s), mailto, tel and relative URLs; anything else becomes inert. */
function safeUrl(url) {
  const value = String(url || '').trim();
  if (/^(https?:|mailto:|tel:)/i.test(value)) return value;
  if (value && !/^[a-z][a-z0-9+.-]*:/i.test(value) && !value.startsWith('/') && !value.startsWith('\\')) return value;
  return '';
}

/** Build a link; external links open in a new tab safely. */
function link(url, text, className, label) {
  const href = safeUrl(url);
  const attrs = { href: href || undefined, 'aria-label': label };
  if (/^https?:/i.test(href)) {
    attrs.target = '_blank';
    attrs.rel = 'noopener noreferrer';
  }
  return el('a', { className, text, attrs });
}

/** Turn a value that may be a string or an array into an array. */
function asArray(value) {
  if (Array.isArray(value)) return value;
  if (value === undefined || value === null || value === '') return [];
  return [value];
}

const byId = (id) => document.getElementById(id);

/* ---------- Section renderers ---------- */

function renderHeader(info) {
  const brand = document.querySelector('[data-field="brand"]');
  brand.textContent = info.fullName;
  document.title = `${info.fullName} | ${info.role}`;
}

function renderHero(info) {
  const photo = byId('hero-photo');
  photo.replaceChildren(
    el('img', {
      attrs: {
        src: safeUrl(info.profileImage),
        alt: info.profileImageAlt || info.fullName,
        width: 800,
        height: 800,
        decoding: 'async'
      }
    })
  );
  byId('hero-role').textContent = info.role;
  byId('hero-name').textContent = info.fullName;
  byId('hero-tagline').textContent = info.tagline;

  const actions = byId('hero-actions');
  actions.replaceChildren(
    link(info.ctaLink, info.ctaText, 'btn btn--primary'),
    info.secondaryCtaText ? link(info.secondaryCtaLink, info.secondaryCtaText, 'btn btn--ghost') : ''
  );
}

/** Highlights band: a short list of { value, label } pairs. */
function renderStats(stats) {
  const items = asArray(stats).map((stat) =>
    el('li', { className: 'stats__item reveal' }, [
      el('span', { className: 'stats__value', text: stat.value }),
      el('span', { className: 'stats__label', text: stat.label })
    ])
  );
  byId('stats-list').replaceChildren(...items);
  return items.length > 0;
}

/** about may be an object {intro, background, interests[], goals} or an array of such parts. */
function renderAbout(about) {
  const parts = Array.isArray(about) ? about : [about];
  const text = el('div', { className: 'about__text' });
  const cards = el('div', { className: 'about__cards' });

  parts.forEach((part) => {
    if (typeof part === 'string') {
      text.append(el('p', { text: part }));
      return;
    }
    if (part.intro) text.append(el('p', { className: 'about__intro', text: part.intro }));
    if (part.background) text.append(el('p', { text: part.background }));

    const interests = asArray(part.interests);
    if (interests.length) {
      cards.append(
        el('article', { className: 'about__card reveal' }, [
          el('h3', { text: 'Interests' }),
          el('ul', { className: 'tag-list' }, interests.map((item) => el('li', { className: 'tag', text: item })))
        ])
      );
    }
    const goals = asArray(part.goals);
    if (goals.length) {
      text.append(
        el('article', { className: 'about__card reveal' }, [
          el('h3', { text: 'Goals' }),
          ...goals.map((goal) => el('p', { text: goal }))
        ])
      );
    }
  });

  byId('about-content').replaceChildren(text, cards);
}

function renderSkills(skills) {
  const cards = asArray(skills).map((group) =>
    el('article', { className: 'card skill-card reveal' }, [
      el('h3', { className: 'skill-card__title', text: group.category }),
      el('ul', { className: 'tag-list' }, asArray(group.items).map((item) => el('li', { className: 'tag', text: item })))
    ])
  );
  byId('skills-list').replaceChildren(...cards);
}

function renderProjects(projects) {
  const cards = asArray(projects).map((project) => {
    const technologies = asArray(project.technologies);
    const category = project.category || 'Other';
    const card = el('article', { className: 'card project-card reveal' }, [
      el('img', {
        className: 'project-card__image',
        attrs: {
          src: safeUrl(project.image),
          alt: project.imageAlt || project.title,
          width: 800,
          height: 500,
          loading: 'lazy',
          decoding: 'async'
        }
      }),
      el('div', { className: 'project-card__body' }, [
        el('p', { className: 'project-card__category', text: category }),
        el('h3', { className: 'project-card__title', text: project.title }),
        el('p', { className: 'project-card__text', text: project.description }),
        el('ul', { className: 'tag-list', attrs: { 'aria-label': 'Technologies used' } },
          technologies.map((tech) => el('li', { className: 'tag tag--small', text: tech }))),
        project.link
          ? link(project.link, project.linkText || 'View on GitHub', 'btn btn--ghost',
            `${project.linkText || 'View on GitHub'}: ${project.title}`)
          : null
      ].filter(Boolean))
    ]);
    card.dataset.category = category;
    card.dataset.search = [project.title, project.description, category, ...technologies].join(' ').toLowerCase();
    return card;
  });
  byId('projects-list').replaceChildren(...cards);
}

function renderEducation(education) {
  const items = asArray(education).map((record) =>
    el('li', { className: 'timeline__item' }, [
      el('article', { className: 'card reveal' }, [
        el('p', { className: 'timeline__years', text: record.years }),
        el('h3', { text: record.program }),
        el('p', { className: 'timeline__school', text: record.institution }),
        el('p', { text: record.description })
      ])
    ])
  );
  byId('education-list').replaceChildren(...items);
}

function socialItems(socialLinks) {
  return asArray(socialLinks).map((item) =>
    el('li', {}, [
      (() => {
        const a = link(item.url, '', 'social-link', `${item.label} profile`);
        a.append(
          el('span', { className: 'social-link__icon', text: item.icon || item.label.charAt(0), attrs: { 'aria-hidden': 'true' } }),
          el('span', { className: 'social-link__label', text: item.label })
        );
        return a;
      })()
    ])
  );
}

function renderContact(info, socialLinks) {
  const email = info.email ? link(`mailto:${info.email}`, info.email, 'contact__email') : null;
  byId('contact-content').replaceChildren(
    el('p', { className: 'contact__lead', text: info.ctaText ? `${info.ctaText}: send me an email or find me online.` : '' }),
    email ? el('p', {}, [email]) : null,
    info.location ? el('p', { className: 'contact__location', text: info.location }) : null,
    el('ul', { className: 'social-list', attrs: { 'aria-label': 'Social profiles' } }, socialItems(socialLinks))
  );
}

function renderFooter(info) {
  byId('footer-text').textContent = `© ${new Date().getFullYear()} ${info.footerText || info.fullName}`;
  byId('footer-contact').replaceChildren(
    info.email ? link(`mailto:${info.email}`, info.email, 'site-footer__link') : ''
  );
}

/** Render every section from the loaded data object. */
function renderPortfolio(data) {
  const info = data.personalInfo || {};
  renderHeader(info);
  renderHero(info);
  renderAbout(info.about || {});
  renderSkills(data.skills);
  renderProjects(data.projects);
  renderEducation(data.education);
  renderContact(info, data.socialLinks);
  renderFooter(info);
  return { hasStats: renderStats(data.stats) };
}

/* ---------- Loading, error and retry ---------- */

function showLoading() {
  const status = byId('status');
  status.hidden = false;
  status.replaceChildren(
    el('p', { className: 'status__loading' }, [
      el('span', { className: 'spinner', attrs: { 'aria-hidden': 'true' } }),
      document.createTextNode(' Loading portfolio…')
    ])
  );
}

function showError(error) {
  const status = byId('status');
  const retry = el('button', { className: 'btn btn--primary', text: 'Retry', attrs: { type: 'button' } });
  retry.addEventListener('click', loadPortfolio);
  status.hidden = false;
  status.replaceChildren(
    el('div', { className: 'status__error', attrs: { role: 'alert' } }, [
      el('h2', { text: 'Sorry, the portfolio could not be loaded.' }),
      el('p', { text: 'Please check your connection and try again. If you opened index.html directly from your computer, run it through a local web server instead.' }),
      el('p', { className: 'status__detail', text: `Details: ${error.message}` }),
      retry
    ])
  );
  retry.focus();
}

function setSectionsVisible(visible) {
  document.querySelectorAll('main > section:not(#status)').forEach((section) => {
    section.hidden = !visible;
  });
}

async function loadPortfolio() {
  showLoading();
  setSectionsVisible(false);
  try {
    const response = await fetch(DATA_URL, { cache: 'no-cache' });
    if (!response.ok) {
      throw new Error(`Request for ${DATA_URL} failed with status ${response.status} ${response.statusText}`.trim());
    }
    const data = await response.json();
    const { hasStats } = renderPortfolio(data);
    setSectionsVisible(true);
    byId('stats').hidden = !hasStats;
    byId('status').hidden = true;
    document.dispatchEvent(new CustomEvent('portfolio:rendered', { detail: data }));
  } catch (error) {
    console.warn('Portfolio data could not be loaded:', error);
    showError(error);
  }
}

/* ---------- Interaction 1: mobile hamburger menu ---------- */

function initMobileMenu() {
  const toggle = document.querySelector('.nav__toggle');
  const menu = byId('nav-menu');

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.nav')) setOpen(false);
  });
  window.matchMedia('(min-width: 901px)').addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });
}

/* ---------- Interaction 2: dark / light mode (saved in localStorage) ---------- */

const THEME_KEY = 'portfolio-theme';

function readSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch (error) {
    return null; // storage can be blocked (private mode); fall back to the OS setting
  }
}

function initThemeToggle() {
  const button = document.querySelector('.theme-toggle');
  const label = button.querySelector('.visually-hidden');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  const currentTheme = () => readSavedTheme() || (prefersDark.matches ? 'dark' : 'light');

  const apply = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    const dark = theme === 'dark';
    button.setAttribute('aria-pressed', String(dark));
    label.textContent = dark ? 'Switch to light mode' : 'Switch to dark mode';
    button.title = label.textContent;
  };

  apply(currentTheme());

  button.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (error) {
      /* the choice still applies for this visit */
    }
    apply(next);
  });

  // Follow the OS setting live until the visitor makes a choice of their own.
  prefersDark.addEventListener('change', () => {
    if (!readSavedTheme()) apply(currentTheme());
  });
}

/* ---------- Interaction 3: project category filter + search ---------- */

const projectFilter = { category: 'All', query: '' };

function applyProjectFilter() {
  const cards = document.querySelectorAll('#projects-list .project-card');
  let shown = 0;
  cards.forEach((card) => {
    const matchesCategory = projectFilter.category === 'All' || card.dataset.category === projectFilter.category;
    const matchesQuery = !projectFilter.query || card.dataset.search.includes(projectFilter.query);
    const visible = matchesCategory && matchesQuery;
    card.hidden = !visible;
    if (visible) shown += 1;
  });
  byId('projects-empty').hidden = shown > 0;
  byId('projects-count').textContent = `${shown} of ${cards.length} ${cards.length === 1 ? 'project' : 'projects'} shown`;
}

/** Filter buttons are built from the unique categories found in the data. */
function buildProjectFilters(projects) {
  const list = asArray(projects);
  const categories = ['All', ...new Set(list.map((p) => p.category || 'Other'))];
  if (!categories.includes(projectFilter.category)) projectFilter.category = 'All';
  const countFor = (category) =>
    category === 'All' ? list.length : list.filter((p) => (p.category || 'Other') === category).length;

  const buttons = categories.map((category) => {
    const button = el('button', {
      className: 'filter-btn',
      text: `${category} (${countFor(category)})`,
      attrs: { type: 'button', 'aria-pressed': String(category === projectFilter.category) }
    });
    button.addEventListener('click', () => {
      projectFilter.category = category;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      applyProjectFilter();
    });
    return button;
  });
  const group = byId('project-filters');
  group.replaceChildren(...buttons);
  // With a single category the buttons would all show the same cards, so hide them.
  group.hidden = categories.length <= 2;
  applyProjectFilter();
}

function initProjectSearch() {
  const form = byId('project-tools');
  const input = byId('project-search');
  form.addEventListener('submit', (event) => event.preventDefault());
  input.addEventListener('input', () => {
    projectFilter.query = input.value.trim().toLowerCase();
    applyProjectFilter();
  });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && input.value) {
      input.value = '';
      projectFilter.query = '';
      applyProjectFilter();
    }
  });
}

/* ---------- Interaction 4: back-to-top button ---------- */

function initBackToTop() {
  const button = byId('back-to-top');
  const update = () => {
    button.hidden = window.scrollY < 500;
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
  button.addEventListener('click', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    byId('main').focus({ preventScroll: true });
  });
}

/* ---------- Interaction 5: active nav link (IntersectionObserver) ---------- */

let sectionObserver = null;

function initActiveNav() {
  if (!('IntersectionObserver' in window)) return;
  const links = Array.from(document.querySelectorAll('.nav__link'));
  const setActive = (id) => {
    links.forEach((a) => {
      const active = a.getAttribute('href') === `#${id}`;
      a.classList.toggle('is-active', active);
      if (active) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };

  if (sectionObserver) sectionObserver.disconnect();
  sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  links.forEach((a) => {
    const section = document.querySelector(a.getAttribute('href'));
    if (section) sectionObserver.observe(section);
  });
}

/* ---------- Extra: reveal cards as they scroll into view ---------- */

let revealObserver = null;

function initReveal() {
  const items = document.querySelectorAll('.reveal');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) return;
  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0 }
  );
  items.forEach((item) => revealObserver.observe(item));
}

/* ---------- Start up ---------- */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileMenu();
  initProjectSearch();
  initBackToTop();
  loadPortfolio();
});

// Features that depend on rendered content run after each successful load.
document.addEventListener('portfolio:rendered', (event) => {
  buildProjectFilters(event.detail.projects);
  initActiveNav();
  initReveal();
});
