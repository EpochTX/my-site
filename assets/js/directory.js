(() => {
  'use strict';

  const PROJECT_CATEGORIES = ['all', 'web', 'ai', 'tool', 'opensource'];
  const EXTERNAL_TOOL_ORDER = [
    'guantian',
    'internet-chaos-simulator',
    'step-keeper',
    'chatgpt-exporter',
    'proxy-rulesets'
  ];

  let activeCategory = 'all';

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

  function createIcon(name, size = 16) {
    if (window.EpochIcons && typeof window.EpochIcons.create === 'function') {
      return window.EpochIcons.create(name, { size });
    }
    return null;
  }

  function makeChip(text, extraClass = '') {
    const span = document.createElement('span');
    span.className = extraClass ? `chip ${extraClass}` : 'chip';
    span.textContent = text;
    return span;
  }

  function makeActionLink({ href, label, external = false, variant = 'btn-secondary', iconName = '', trailingIcon = '' }) {
    const a = document.createElement('a');
    a.className = `btn ${variant} btn-sm`;
    a.href = href;
    if (external) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }

    if (iconName) {
      const icon = createIcon(iconName, 15);
      if (icon) a.appendChild(icon);
    }

    const text = document.createElement('span');
    text.textContent = label;
    a.appendChild(text);

    if (trailingIcon) {
      const icon = createIcon(trailingIcon, 15);
      if (icon) a.appendChild(icon);
    }

    return a;
  }

  function getInitialCategory() {
    try {
      const params = new URLSearchParams(window.location.search);
      const paramCat = (params.get('category') || '').toLowerCase();
      if (PROJECT_CATEGORIES.includes(paramCat)) return paramCat;
    } catch {
      // Ignore malformed query string
    }
    return 'all';
  }

  function renderProjectFilters() {
    const filterBar = document.getElementById('projects-filter-bar');
    if (!filterBar) return;

    filterBar.setAttribute('aria-label', t('projects.filter.aria'));
    const frag = document.createDocumentFragment();

    PROJECT_CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-pill';
      btn.dataset.category = cat;
      const pressed = cat === activeCategory;
      btn.setAttribute('aria-pressed', String(pressed));
      btn.classList.toggle('is-active', pressed);
      btn.textContent = t(`projects.filter.${cat}`);

      btn.addEventListener('click', () => {
        if (activeCategory === cat) return;
        activeCategory = cat;
        updateFilterButtonStates();
        renderProjectsCatalog();
      });

      frag.appendChild(btn);
    });

    const countBadge = document.createElement('span');
    countBadge.className = 'filter-count';
    countBadge.id = 'projects-count';
    countBadge.setAttribute('aria-live', 'polite');
    frag.appendChild(countBadge);

    filterBar.replaceChildren(frag);
  }

  function updateFilterButtonStates() {
    const filterBar = document.getElementById('projects-filter-bar');
    if (!filterBar) return;

    filterBar.setAttribute('aria-label', t('projects.filter.aria'));
    filterBar.querySelectorAll('.filter-pill[data-category]').forEach((btn) => {
      const cat = btn.dataset.category;
      const pressed = cat === activeCategory;
      btn.setAttribute('aria-pressed', String(pressed));
      btn.classList.toggle('is-active', pressed);
      btn.textContent = t(`projects.filter.${cat}`);
    });
  }

  function renderProjectsCatalog() {
    const grid = document.getElementById('projects-catalog');
    const data = getData();
    if (!grid || !data?.projects) return;

    const list =
      activeCategory === 'all'
        ? data.projects
        : data.projects.filter((p) => p.category === activeCategory);

    const countEl = document.getElementById('projects-count');
    if (countEl) {
      countEl.textContent = t('projects.countTemplate', { count: list.length });
    }

    if (!list.length) {
      const empty = document.createElement('p');
      empty.className = 'catalog-empty glass-panel';
      empty.textContent = t('projects.empty');
      grid.replaceChildren(empty);
      return;
    }

    const frag = document.createDocumentFragment();

    list.forEach((project) => {
      const localized = pick(project);
      const card = document.createElement('article');
      card.className = 'catalog-card';

      // Head: icon badge + status/category badges
      const head = document.createElement('div');
      head.className = 'catalog-card-head';

      const artBadge = document.createElement('span');
      artBadge.className = `art-badge project-mark tone-${project.tone || 'teal'}`;
      const mainIcon = createIcon(project.icon, 20);
      if (mainIcon) artBadge.appendChild(mainIcon);

      const badges = document.createElement('div');
      badges.className = 'catalog-card-badges';
      if (localized.kind) {
        badges.appendChild(makeChip(localized.kind));
      }
      if (project.featured) {
        badges.appendChild(makeChip(t('projects.badge.featured'), 'chip-accent'));
      }
      if (project.builtIn) {
        badges.appendChild(makeChip(t('projects.badge.builtin'), 'chip-success'));
      } else if (project.url && project.url !== project.repoUrl) {
        badges.appendChild(makeChip(t('projects.badge.live'), 'chip-success'));
      }

      head.append(artBadge, badges);

      // Title & description
      const title = document.createElement('h2');
      title.className = 'catalog-card-title';
      title.textContent = localized.title || project.id;

      const desc = document.createElement('p');
      desc.className = 'catalog-card-desc';
      desc.textContent = localized.desc || '';

      // Tech stack tag list
      const tags = document.createElement('div');
      tags.className = 'tag-list';
      (project.tags || []).forEach((tag) => {
        tags.appendChild(makeChip(tag));
      });

      // Footer actions
      const foot = document.createElement('div');
      foot.className = 'catalog-card-foot';

      const actions = document.createElement('div');
      actions.className = 'catalog-card-actions';

      actions.appendChild(
        makeActionLink({
          href: project.url,
          label: localized.cta || t('projects.cta.open'),
          external: Boolean(project.external),
          variant: 'btn-primary',
          trailingIcon: project.external ? 'arrow-up-right' : 'arrow-right'
        })
      );

      if (project.repoUrl && project.repoUrl !== project.url) {
        actions.appendChild(
          makeActionLink({
            href: project.repoUrl,
            label: t('projects.cta.source'),
            external: true,
            variant: 'btn-secondary',
            iconName: 'github'
          })
        );
      }

      if (project.npmUrl) {
        actions.appendChild(
          makeActionLink({
            href: project.npmUrl,
            label: t('projects.cta.npm'),
            external: true,
            variant: 'btn-secondary',
            iconName: 'package'
          })
        );
      }

      foot.appendChild(actions);
      card.append(head, title, desc, tags, foot);
      frag.appendChild(card);
    });

    grid.replaceChildren(frag);
  }

  function getToolPreviewLabel(project) {
    if (project.builtIn) return t('tools.badge.builtin');
    if (project.category === 'web') return t('tools.badge.web');
    if (project.category === 'ai') return t('tools.badge.userscript');
    if (project.category === 'opensource') return t('tools.badge.rules');
    return pick(project).kind || t('tools.badge.web');
  }

  function buildToolShowcaseCard(project) {
    const localized = pick(project);
    const card = document.createElement('article');
    card.className = 'tool-showcase-card';

    // Tinted preview header band
    const band = document.createElement('div');
    band.className = `tool-preview-band tone-${project.tone || 'teal'}`;

    const badge = document.createElement('span');
    badge.className = `art-badge project-mark tone-${project.tone || 'teal'}`;
    const icon = createIcon(project.icon, 20);
    if (icon) badge.appendChild(icon);

    const previewLabel = document.createElement('span');
    previewLabel.className = 'tool-preview-label';
    previewLabel.textContent = getToolPreviewLabel(project);

    band.append(badge, previewLabel);

    // Card body
    const body = document.createElement('div');
    body.className = 'tool-showcase-body';

    const title = document.createElement('h3');
    title.textContent = localized.title || project.id;

    const desc = document.createElement('p');
    desc.textContent = localized.desc || '';

    const tags = document.createElement('div');
    tags.className = 'tag-list';
    (project.tags || []).forEach((tag) => {
      tags.appendChild(makeChip(tag));
    });

    const foot = document.createElement('div');
    foot.className = 'tool-showcase-foot';

    const actions = document.createElement('div');
    actions.className = 'catalog-card-actions';

    actions.appendChild(
      makeActionLink({
        href: project.url,
        label: localized.cta || t('tools.cta.launch'),
        external: Boolean(project.external),
        variant: 'btn-primary',
        trailingIcon: project.external ? 'arrow-up-right' : 'arrow-right'
      })
    );

    if (project.repoUrl && project.repoUrl !== project.url) {
      actions.appendChild(
        makeActionLink({
          href: project.repoUrl,
          label: t('tools.cta.repo'),
          external: true,
          variant: 'btn-secondary',
          iconName: 'github'
        })
      );
    }

    foot.appendChild(actions);
    body.append(title, desc, tags, foot);
    card.append(band, body);
    return card;
  }

  function renderToolsDirectory() {
    const builtinGrid = document.getElementById('tools-builtin-grid');
    const externalGrid = document.getElementById('tools-external-grid');
    const data = getData();
    if ((!builtinGrid && !externalGrid) || !data?.projects) return;

    const tools = data.projects.filter((p) => p.isTool);

    if (builtinGrid) {
      const builtIns = tools.filter((p) => p.builtIn);
      const frag = document.createDocumentFragment();
      builtIns.forEach((tool) => {
        frag.appendChild(buildToolShowcaseCard(tool));
      });
      builtinGrid.replaceChildren(frag);
    }

    if (externalGrid) {
      const externals = tools
        .filter((p) => !p.builtIn)
        .sort((a, b) => {
          const ia = EXTERNAL_TOOL_ORDER.indexOf(a.id);
          const ib = EXTERNAL_TOOL_ORDER.indexOf(b.id);
          const ra = ia === -1 ? 999 : ia;
          const rb = ib === -1 ? 999 : ib;
          return ra - rb;
        });

      const frag = document.createDocumentFragment();
      externals.forEach((tool) => {
        frag.appendChild(buildToolShowcaseCard(tool));
      });
      externalGrid.replaceChildren(frag);
    }
  }

  function init() {
    const hasProjects = Boolean(document.getElementById('projects-catalog'));
    const hasTools = Boolean(
      document.getElementById('tools-builtin-grid') ||
      document.getElementById('tools-external-grid')
    );

    if (!hasProjects && !hasTools) return;

    if (hasProjects) {
      activeCategory = getInitialCategory();
      renderProjectFilters();
      renderProjectsCatalog();
    }

    if (hasTools) {
      renderToolsDirectory();
    }

    document.addEventListener('site:language', () => {
      if (hasProjects) {
        updateFilterButtonStates();
        renderProjectsCatalog();
      }
      if (hasTools) {
        renderToolsDirectory();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
