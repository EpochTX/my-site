(() => {
  'use strict';

  const VALID_VIEWS = ['home', 'projects', 'experience', 'life', 'about'];
  const VIEW_ALIASES = {
    skillkit: 'about',
    contact: 'about',
    journey: 'experience'
  };

  const FOCUS_ITEMS = [
    { key: 'home.focus.item.ai', icon: 'sparkles' },
    { key: 'home.focus.item.web', icon: 'globe' },
    { key: 'home.focus.item.tools', icon: 'wrench' },
    { key: 'home.focus.item.curiosity', icon: 'code-2' }
  ];

  const SOCIAL_TONES = {
    email: 'teal',
    github: 'slate',
    telegram: 'sky',
    bilibili: 'mint',
    twitter: 'sky'
  };

  let activeView = 'home';
  let lifeMounted = false;

  function getSite() {
    return window.EpochSite || null;
  }

  function getData() {
    return window.EPOCHTX_DATA || null;
  }

  function t(key, params) {
    return getSite()?.t ? getSite().t(key, params) : key;
  }

  function pick(obj) {
    return getSite()?.pick ? getSite().pick(obj) : '';
  }

  function createIcon(name, size = 18) {
    if (window.EpochIcons && typeof window.EpochIcons.create === 'function') {
      return window.EpochIcons.create(name, { size });
    }
    return null;
  }

  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function resolveView(rawHash) {
    const cleaned = String(rawHash || '')
      .replace(/^#/, '')
      .trim()
      .toLowerCase();
    if (!cleaned) return 'home';
    if (VALID_VIEWS.includes(cleaned)) return cleaned;
    if (Object.prototype.hasOwnProperty.call(VIEW_ALIASES, cleaned)) {
      return VIEW_ALIASES[cleaned];
    }
    return null;
  }

  function buildProjectCard(project) {
    const localized = pick(project);
    const link = document.createElement('a');
    link.className = 'featured-card';
    link.href = project.url;
    if (project.external) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }

    const head = document.createElement('div');
    head.className = 'featured-card-head';

    const badge = document.createElement('span');
    badge.className = `art-badge project-mark tone-${project.tone || 'teal'}`;
    const icon = createIcon(project.icon, 20);
    if (icon) badge.appendChild(icon);

    const arrow = document.createElement('span');
    arrow.className = 'featured-card-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = project.external ? '↗' : '→';

    head.append(badge, arrow);

    const title = document.createElement('h3');
    title.className = 'featured-card-title';
    title.textContent = localized.title || project.id;

    const desc = document.createElement('p');
    desc.className = 'featured-card-desc';
    desc.textContent = localized.desc || '';

    const foot = document.createElement('div');
    foot.className = 'featured-card-foot';

    const kind = document.createElement('span');
    kind.textContent = localized.kind || '';

    const cta = document.createElement('span');
    cta.textContent = localized.cta || t('actions.open');

    foot.append(kind, cta);
    link.append(head, title, desc, foot);
    return link;
  }

  function renderFeaturedProjects() {
    const container = document.getElementById('home-featured-grid');
    const data = getData();
    if (!container || !data?.projects) return;

    const featured = data.projects.filter((p) => p.featured);
    const frag = document.createDocumentFragment();
    featured.forEach((project) => {
      frag.appendChild(buildProjectCard(project));
    });
    container.replaceChildren(frag);
  }

  function renderAllProjects() {
    const container = document.getElementById('home-projects-grid');
    const data = getData();
    if (!container || !data?.projects) return;

    const frag = document.createDocumentFragment();
    data.projects.forEach((project) => {
      frag.appendChild(buildProjectCard(project));
    });
    container.replaceChildren(frag);
  }

  function renderFocusChips() {
    const container = document.getElementById('home-focus-chips');
    if (!container) return;

    const frag = document.createDocumentFragment();
    FOCUS_ITEMS.forEach((item) => {
      const chip = document.createElement('span');
      const icon = createIcon(item.icon, 15);
      if (icon) chip.appendChild(icon);
      const label = document.createTextNode(t(item.key));
      chip.appendChild(label);
      frag.appendChild(chip);
    });
    container.replaceChildren(frag);
  }

  function renderTimeline() {
    const container = document.getElementById('home-timeline-list');
    const data = getData();
    if (!container || !data?.journey) return;

    const frag = document.createDocumentFragment();
    data.journey.forEach((step) => {
      const localized = pick(step);
      const item = document.createElement('a');
      item.className = 'timeline-item';
      item.href = step.href;
      if (step.external) {
        item.target = '_blank';
        item.rel = 'noopener noreferrer';
      }

      const num = document.createElement('span');
      num.className = 'timeline-num';
      num.textContent = step.num;

      const body = document.createElement('div');
      body.className = 'timeline-body';

      const heading = document.createElement('h3');
      heading.textContent = localized.title || '';

      const desc = document.createElement('p');
      desc.textContent = localized.desc || '';

      body.append(heading, desc);

      const arrow = document.createElement('span');
      arrow.className = 'timeline-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '↗';

      item.append(num, body, arrow);
      frag.appendChild(item);
    });
    container.replaceChildren(frag);
  }

  function renderTechStack() {
    const container = document.getElementById('home-tech-chips');
    const data = getData();
    if (!container || !data?.site?.techStack) return;

    const frag = document.createDocumentFragment();
    data.site.techStack.forEach((tech) => {
      const span = document.createElement('span');
      span.textContent = tech;
      frag.appendChild(span);
    });
    container.replaceChildren(frag);
  }

  function renderContacts() {
    const container = document.getElementById('home-contact-grid');
    const data = getData();
    if (!container || !data?.site?.socials) return;

    const frag = document.createDocumentFragment();
    data.site.socials.forEach((social) => {
      const localized = pick(social);
      const card = document.createElement('a');
      card.className = 'contact-card';
      card.href = social.url;
      card.setAttribute('aria-label', localized.ariaLabel || localized.label || social.id);
      if (social.external) {
        card.target = '_blank';
        card.rel = 'noopener noreferrer';
      }

      const badge = document.createElement('span');
      badge.className = `art-badge tone-${SOCIAL_TONES[social.id] || 'teal'}`;
      const icon = createIcon(social.icon, 19);
      if (icon) badge.appendChild(icon);

      const body = document.createElement('div');
      body.className = 'contact-card-body';

      const strong = document.createElement('strong');
      strong.textContent = localized.label || social.id;

      const value = document.createElement('span');
      value.textContent = localized.value || '';

      body.append(strong, value);

      const arrow = document.createElement('span');
      arrow.className = 'contact-card-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '↗';

      card.append(badge, body, arrow);
      frag.appendChild(card);
    });
    container.replaceChildren(frag);
  }

  function renderProfileLinks() {
    const container = document.getElementById('home-profile-links');
    const data = getData();
    if (!container || !data?.site?.socials) return;

    const primarySocials = data.site.socials.filter((s) => s.primary);
    const frag = document.createDocumentFragment();
    primarySocials.forEach((social) => {
      const localized = pick(social);
      const a = document.createElement('a');
      a.href = social.url;
      a.setAttribute('aria-label', localized.ariaLabel || localized.label || social.id);
      if (social.external) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }

      const icon = createIcon(social.icon, 16);
      if (icon) a.appendChild(icon);

      const span = document.createElement('span');
      span.textContent = localized.value || localized.label || '';
      a.appendChild(span);
      frag.appendChild(a);
    });
    container.replaceChildren(frag);
  }

  function renderAllDynamicSections() {
    renderProfileLinks();
    renderFeaturedProjects();
    renderAllProjects();
    renderFocusChips();
    renderTimeline();
    renderTechStack();
    renderContacts();
  }

  function ensureLifeAlbumMounted() {
    if (lifeMounted) return;
    if (window.EpochAlbum && typeof window.EpochAlbum.mount === 'function') {
      const mounted = window.EpochAlbum.mount('#home-life-album', {
        emptyNoteKey: 'home.life.empty'
      });
      if (mounted) {
        lifeMounted = true;
      }
    }
  }

  function setActiveView(view, { updateHash = false, scrollTop = false, focusTab = false } = {}) {
    const next = VALID_VIEWS.includes(view) ? view : 'home';
    activeView = next;

    const tabs = Array.from(document.querySelectorAll('.home-tab[data-view]'));
    const panels = Array.from(document.querySelectorAll('[data-view-panel]'));

    tabs.forEach((tab) => {
      const isSelected = tab.getAttribute('data-view') === next;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
      if (isSelected) {
        if (focusTab) tab.focus();
        if (typeof tab.scrollIntoView === 'function') {
          tab.scrollIntoView({
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
            inline: 'center',
            block: 'nearest'
          });
        }
      }
    });

    panels.forEach((panel) => {
      const isMatch = panel.getAttribute('data-view-panel') === next;
      panel.hidden = !isMatch;
    });

    if (next === 'life') {
      ensureLifeAlbumMounted();
    }

    if (updateHash) {
      const targetHash = `#${next}`;
      if (window.location.hash !== targetHash) {
        try {
          window.history.pushState(null, '', targetHash);
        } catch {
          window.location.hash = targetHash;
        }
      }
    }

    if (scrollTop) {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth'
      });
    }
  }

  function bindTabControls() {
    const tablist = document.querySelector('.home-tabs[role="tablist"]');
    const tabs = Array.from(document.querySelectorAll('.home-tab[data-view]'));

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const view = tab.getAttribute('data-view');
        if (view) {
          setActiveView(view, { updateHash: true, scrollTop: false });
        }
      });
    });

    if (tablist) {
      tablist.addEventListener('keydown', (event) => {
        const currentIndex = tabs.indexOf(document.activeElement);
        if (currentIndex === -1) return;

        let nextIndex = null;
        if (event.key === 'ArrowRight') {
          nextIndex = (currentIndex + 1) % tabs.length;
        } else if (event.key === 'ArrowLeft') {
          nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        } else if (event.key === 'Home') {
          nextIndex = 0;
        } else if (event.key === 'End') {
          nextIndex = tabs.length - 1;
        }

        if (nextIndex !== null) {
          event.preventDefault();
          const targetTab = tabs[nextIndex];
          const view = targetTab?.getAttribute('data-view');
          if (view) {
            setActiveView(view, { updateHash: true, focusTab: true });
          }
        }
      });
    }

    // Intercept internal hash links targeting homepage views
    document.addEventListener('click', (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const anchor = target ? target.closest('a[href^="#"]') : null;
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#main-content') return;

      const resolved = resolveView(href);
      if (resolved) {
        event.preventDefault();
        setActiveView(resolved, { updateHash: true, scrollTop: true });
      }
    });

    const handleLocationChange = () => {
      const resolved = resolveView(window.location.hash);
      if (resolved && resolved !== activeView) {
        setActiveView(resolved, { updateHash: false, scrollTop: false });
      } else if (!window.location.hash && activeView !== 'home') {
        setActiveView('home', { updateHash: false, scrollTop: false });
      }
    };

    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('popstate', handleLocationChange);
  }

  function init() {
    if (!document.querySelector('[data-view-panel]')) return;

    renderAllDynamicSections();
    bindTabControls();

    const initialView = resolveView(window.location.hash) || 'home';
    setActiveView(initialView, { updateHash: false, scrollTop: false });

    document.addEventListener('site:language', () => {
      renderAllDynamicSections();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
