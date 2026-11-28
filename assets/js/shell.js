(() => {
  'use strict';

  const LANG_KEY_PRIMARY = 'siteLanguage';
  const LANG_KEY_LEGACY = 'epochtx-lang';
  const THEME_KEY = 'epochtx-theme';
  const THEME_COLORS = {
    light: '#e6f4f5',
    dark: '#0b1820'
  };

  const FOOTER_SOCIAL_ORDER = ['github', 'email', 'telegram', 'bilibili', 'twitter'];

  let currentLang = 'zh';
  let currentTheme = 'light';
  let toastEl = null;
  let toastTimer = null;
  let drawerOpen = false;
  let globalEventsBound = false;

  function storageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }

  function getData() {
    return window.EPOCHTX_DATA || null;
  }

  function getRootPrefix() {
    const raw = document.body?.dataset?.root || '';
    if (!raw) return '';
    return raw.endsWith('/') ? raw : `${raw}/`;
  }

  function resolvePath(path) {
    if (!path) return '';
    if (/^(https?:|mailto:|tel:|#|\/)/i.test(path)) return path;
    return `${getRootPrefix()}${path}`;
  }

  function getLang() {
    const stored = storageGet(LANG_KEY_PRIMARY) || storageGet(LANG_KEY_LEGACY);
    if (stored === 'en' || stored === 'zh') return stored;
    return currentLang === 'en' ? 'en' : 'zh';
  }

  function getTheme() {
    const stored = storageGet(THEME_KEY);
    if (stored === 'dark' || stored === 'light') return stored;
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  }

  function t(key, params = {}) {
    const data = getData();
    const dict = data?.i18n?.[currentLang];
    const fallback = data?.i18n?.zh;
    let template =
      (dict && Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : undefined) ??
      (fallback && Object.prototype.hasOwnProperty.call(fallback, key) ? fallback[key] : undefined) ??
      key;

    if (typeof template !== 'string') return String(template);

    if (params && typeof params === 'object') {
      template = template.replace(/\{(\w+)\}/g, (match, token) => {
        if (Object.prototype.hasOwnProperty.call(params, token) && params[token] !== undefined && params[token] !== null) {
          return String(params[token]);
        }
        return match;
      });
    }
    return template;
  }

  function pick(obj) {
    if (obj === null || obj === undefined) return '';
    if (typeof obj !== 'object') return String(obj);
    return obj[currentLang] || obj.zh || obj.en || '';
  }

  function createIcon(name, size = 18, className = '') {
    if (window.EpochIcons && typeof window.EpochIcons.create === 'function') {
      return window.EpochIcons.create(name, { size, className });
    }
    return null;
  }

  function updateThemeMeta(theme) {
    const color = THEME_COLORS[theme] || THEME_COLORS.light;
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'theme-color');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', color);
  }

  function syncThemeButtons() {
    const nextLabel = t(currentTheme === 'dark' ? 'a11y.themeToLight' : 'a11y.themeToDark');
    const iconName = currentTheme === 'dark' ? 'sun' : 'moon';

    document.querySelectorAll('.theme-toggle').forEach((btn) => {
      btn.setAttribute('aria-label', nextLabel);
      btn.setAttribute('title', nextLabel);
      btn.setAttribute('aria-pressed', String(currentTheme === 'dark'));

      const svg = createIcon(iconName, 18);
      if (svg) {
        btn.replaceChildren(svg);
      }
    });
  }

  function applyTheme(theme) {
    currentTheme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = currentTheme;
    updateThemeMeta(currentTheme);
    syncThemeButtons();
  }

  function setTheme(theme) {
    const next = theme === 'dark' ? 'dark' : 'light';
    storageSet(THEME_KEY, next);
    document.documentElement.classList.add('theme-switching');
    applyTheme(next);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        document.documentElement.classList.remove('theme-switching');
      });
    });
    document.dispatchEvent(new CustomEvent('site:theme', { detail: { theme: next } }));
    return next;
  }

  function syncLangControls() {
    const switchToZh = t('a11y.switchToZh');
    const switchToEn = t('a11y.switchToEn');
    const toggleAria = t('a11y.langToggle');

    document.querySelectorAll('.lang-switch').forEach((switcher) => {
      if (!switcher.hasAttribute('data-i18n-aria')) {
        switcher.setAttribute('aria-label', toggleAria);
      }

      const options = switcher.querySelectorAll('.lang-option, [data-lang], [data-lang-option]');
      options.forEach((opt) => {
        const optLang = opt.getAttribute('data-lang') || opt.getAttribute('data-lang-option');
        if (!optLang) return;
        const active = optLang === currentLang;
        opt.classList.toggle('is-active', active);
        if (opt.tagName === 'BUTTON') {
          opt.setAttribute('aria-pressed', String(active));
          opt.setAttribute('aria-label', optLang === 'en' ? switchToEn : switchToZh);
        }
      });
    });
  }

  function syncPageMeta() {
    const pageKey = document.body?.dataset?.page;
    if (!pageKey) return;

    const titleKey = `meta.${pageKey}.title`;
    const descKey = `meta.${pageKey}.description`;
    const titleVal = t(titleKey);
    if (titleVal && titleVal !== titleKey) {
      document.title = titleVal;
    }

    const descVal = t(descKey);
    if (descVal && descVal !== descKey) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', descVal);
    }
  }

  function syncFooterSocialLabels() {
    const data = getData();
    if (!data?.site?.socials) return;
    const socialById = new Map(data.site.socials.map((s) => [s.id, s]));

    document.querySelectorAll('[data-social-id]').forEach((link) => {
      const id = link.getAttribute('data-social-id');
      const item = socialById.get(id);
      if (!item) return;
      const localized = item[currentLang] || item.zh || item.en;
      if (!localized) return;
      link.setAttribute('aria-label', localized.ariaLabel || localized.label);
      const labelNode = link.querySelector('[data-social-label]');
      if (labelNode) {
        labelNode.textContent = localized.label;
      }
    });
  }

  function applyLangToDom(root = document) {
    document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-CN';
    syncPageMeta();

    root.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });

    root.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key) el.setAttribute('aria-label', t(key));
    });

    root.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (key) el.setAttribute('title', t(key));
    });

    root.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (key) el.setAttribute('alt', t(key));
    });

    syncLangControls();
    syncThemeButtons();
    syncFooterSocialLabels();
  }

  function hideToast() {
    if (toastTimer) {
      window.clearTimeout(toastTimer);
      toastTimer = null;
    }
    if (toastEl) {
      toastEl.classList.remove('is-visible');
      toastEl.textContent = '';
    }
  }

  function setLang(lang) {
    const next = lang === 'en' ? 'en' : 'zh';
    currentLang = next;
    storageSet(LANG_KEY_PRIMARY, next);
    storageSet(LANG_KEY_LEGACY, next);
    hideToast();
    applyLangToDom(document);
    document.dispatchEvent(new CustomEvent('site:language', { detail: { lang: next } }));
    return next;
  }

  function toast(message, tone = 'info') {
    if (!message) return;
    const isNew = !toastEl;
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      toastEl.setAttribute('aria-atomic', 'true');
      document.body.appendChild(toastEl);
    }

    if (toastTimer) {
      window.clearTimeout(toastTimer);
      toastTimer = null;
    }

    toastEl.classList.remove('is-success', 'is-warn', 'is-danger');
    if (tone === 'success') toastEl.classList.add('is-success');
    else if (tone === 'warn') toastEl.classList.add('is-warn');
    else if (tone === 'danger' || tone === 'error') toastEl.classList.add('is-danger');

    toastEl.textContent = String(message);

    if (isNew) {
      window.requestAnimationFrame(() => {
        if (toastEl) toastEl.classList.add('is-visible');
      });
    } else {
      toastEl.classList.add('is-visible');
    }

    toastTimer = window.setTimeout(() => {
      if (toastEl) toastEl.classList.remove('is-visible');
      toastTimer = null;
    }, 2400);
  }

  async function copyText(text, successMsg, failMsg) {
    const str = String(text ?? '');
    let ok = false;

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(str);
        ok = true;
      } catch {
        ok = false;
      }
    }

    if (!ok) {
      const textarea = document.createElement('textarea');
      textarea.value = str;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      textarea.style.top = '0';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      try {
        textarea.focus();
        textarea.select();
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      } finally {
        textarea.remove();
      }
    }

    if (ok) {
      toast(successMsg || t('actions.copied'), 'success');
    } else {
      toast(failMsg || t('actions.copyFailed'), 'danger');
    }
    return ok;
  }

  function buildLangSwitch() {
    const group = document.createElement('div');
    group.className = 'lang-switch';
    group.setAttribute('role', 'group');
    group.setAttribute('data-i18n-aria', 'a11y.langToggle');

    const zhBtn = document.createElement('button');
    zhBtn.type = 'button';
    zhBtn.className = 'lang-option';
    zhBtn.setAttribute('data-lang', 'zh');
    zhBtn.textContent = '中';

    const enBtn = document.createElement('button');
    enBtn.type = 'button';
    enBtn.className = 'lang-option';
    enBtn.setAttribute('data-lang', 'en');
    enBtn.textContent = 'EN';

    group.append(zhBtn, enBtn);
    return group;
  }

  function buildThemeButton() {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'icon-btn theme-toggle';
    const icon = createIcon(currentTheme === 'dark' ? 'sun' : 'moon', 18);
    if (icon) btn.appendChild(icon);
    return btn;
  }

  function setMobileDrawerState(open, { returnFocus = false } = {}) {
    const header = document.getElementById('site-header');
    if (!header) return;
    const drawer = header.querySelector('.mobile-drawer');
    const menuBtn = header.querySelector('.mobile-menu-btn');
    if (!drawer || !menuBtn) return;

    drawerOpen = Boolean(open);
    menuBtn.setAttribute('aria-expanded', String(drawerOpen));

    if (drawerOpen) {
      drawer.hidden = false;
      drawer.classList.add('is-open');
    } else {
      drawer.classList.remove('is-open');
      drawer.hidden = true;
    }

    const icon = createIcon(drawerOpen ? 'x' : 'menu', 18);
    if (icon) menuBtn.replaceChildren(icon);

    if (!drawerOpen && returnFocus) {
      menuBtn.focus();
    }
  }

  function hydrateHeader() {
    const header = document.getElementById('site-header');
    const data = getData();
    if (!header || !data) return;

    header.classList.add('site-header');
    const activeNav = document.body?.dataset?.nav || '';

    const inner = document.createElement('div');
    inner.className = 'site-header-inner';

    // Brand link with WebP avatar + JPEG fallback
    const brandLink = document.createElement('a');
    brandLink.className = 'brand-link';
    brandLink.href = resolvePath('index.html');
    brandLink.setAttribute('data-i18n-aria', 'a11y.homeLink');

    const picture = document.createElement('picture');
    const sourceWebp = document.createElement('source');
    sourceWebp.srcset = resolvePath(data.site.avatar.small);
    sourceWebp.type = 'image/webp';

    const avatarImg = document.createElement('img');
    avatarImg.className = 'brand-avatar';
    avatarImg.src = resolvePath(data.site.avatar.fallback);
    avatarImg.width = 38;
    avatarImg.height = 38;
    avatarImg.decoding = 'async';
    avatarImg.setAttribute('data-i18n-alt', 'a11y.avatarAlt');
    avatarImg.alt = t('a11y.avatarAlt');

    picture.append(sourceWebp, avatarImg);

    const brandText = document.createElement('span');
    brandText.className = 'brand-text';
    const brandStrong = document.createElement('strong');
    brandStrong.textContent = data.site.brand;
    const brandSmall = document.createElement('small');
    brandSmall.setAttribute('data-i18n', 'site.subtitle');
    brandSmall.textContent = t('site.subtitle');
    brandText.append(brandStrong, brandSmall);

    brandLink.append(picture, brandText);

    // Desktop navigation
    const navEl = document.createElement('nav');
    navEl.className = 'site-nav';
    navEl.setAttribute('data-i18n-aria', 'a11y.mainNav');

    // Mobile drawer
    const drawerEl = document.createElement('nav');
    drawerEl.className = 'mobile-drawer';
    drawerEl.id = 'mobile-drawer';
    drawerEl.hidden = true;
    drawerEl.setAttribute('data-i18n-aria', 'a11y.mainNav');

    data.nav.forEach((item) => {
      const href = resolvePath(item.href);
      const isCurrent = item.id === activeNav;

      // Desktop nav link
      const link = document.createElement('a');
      link.href = href;
      if (isCurrent) link.setAttribute('aria-current', 'page');
      const navIcon = createIcon(item.icon, 15);
      if (navIcon) link.appendChild(navIcon);
      const navLabel = document.createElement('span');
      navLabel.setAttribute('data-i18n', item.key);
      navLabel.textContent = t(item.key);
      link.appendChild(navLabel);
      navEl.appendChild(link);

      // Mobile drawer link
      const drawerLink = document.createElement('a');
      drawerLink.href = href;
      if (isCurrent) drawerLink.setAttribute('aria-current', 'page');
      const leftWrap = document.createElement('span');
      leftWrap.style.display = 'inline-flex';
      leftWrap.style.alignItems = 'center';
      leftWrap.style.gap = '10px';
      const drawerIcon = createIcon(item.icon, 16);
      if (drawerIcon) leftWrap.appendChild(drawerIcon);
      const drawerLabel = document.createElement('span');
      drawerLabel.setAttribute('data-i18n', item.key);
      drawerLabel.textContent = t(item.key);
      leftWrap.appendChild(drawerLabel);

      const chevron = createIcon('chevron-right', 16);
      drawerLink.appendChild(leftWrap);
      if (chevron) drawerLink.appendChild(chevron);
      drawerLink.addEventListener('click', () => setMobileDrawerState(false));
      drawerEl.appendChild(drawerLink);
    });

    // Header right controls
    const controls = document.createElement('div');
    controls.className = 'header-controls';

    const langSwitch = buildLangSwitch();
    const themeBtn = buildThemeButton();

    const menuBtn = document.createElement('button');
    menuBtn.type = 'button';
    menuBtn.className = 'icon-btn mobile-menu-btn';
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-controls', 'mobile-drawer');
    menuBtn.setAttribute('data-i18n-aria', 'a11y.mobileMenu');
    const menuIcon = createIcon('menu', 18);
    if (menuIcon) menuBtn.appendChild(menuIcon);
    menuBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      setMobileDrawerState(!drawerOpen);
    });

    controls.append(langSwitch, themeBtn, menuBtn);
    inner.append(brandLink, navEl, controls);
    header.replaceChildren(inner, drawerEl);

    // Close drawer cleanly when viewport widens beyond mobile breakpoint (680px)
    const desktopMql = window.matchMedia('(min-width: 681px)');
    const handleResize = (e) => {
      if (e.matches && drawerOpen) setMobileDrawerState(false);
    };
    if (typeof desktopMql.addEventListener === 'function') {
      desktopMql.addEventListener('change', handleResize);
    }
  }

  function hydrateFooter() {
    const footer = document.getElementById('site-footer');
    const data = getData();
    if (!footer || !data) return;

    footer.classList.add('site-footer');

    const brand = document.createElement('div');
    brand.className = 'footer-brand';
    const brandText = document.createElement('span');
    brandText.setAttribute('data-i18n', 'footer.text');
    brandText.textContent = t('footer.text');
    brand.appendChild(brandText);

    const linksWrap = document.createElement('div');
    linksWrap.className = 'footer-links';
    linksWrap.setAttribute('role', 'navigation');
    linksWrap.setAttribute('data-i18n-aria', 'a11y.socialLinks');

    const socialById = new Map(data.site.socials.map((s) => [s.id, s]));
    FOOTER_SOCIAL_ORDER.forEach((id) => {
      const item = socialById.get(id);
      if (!item) return;
      const localized = item[currentLang] || item.zh || item.en;

      const a = document.createElement('a');
      a.href = item.url;
      a.setAttribute('data-social-id', item.id);
      a.setAttribute('aria-label', localized.ariaLabel || localized.label);
      if (item.external) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }

      const labelSpan = document.createElement('span');
      labelSpan.setAttribute('data-social-label', '');
      labelSpan.textContent = localized.label;
      a.appendChild(labelSpan);
      linksWrap.appendChild(a);
    });

    const topBtn = document.createElement('button');
    topBtn.type = 'button';
    topBtn.className = 'back-to-top';
    const upIcon = createIcon('arrow-up', 14);
    if (upIcon) topBtn.appendChild(upIcon);
    const topLabel = document.createElement('span');
    topLabel.setAttribute('data-i18n', 'footer.top');
    topLabel.textContent = t('footer.top');
    topBtn.appendChild(topLabel);

    footer.replaceChildren(brand, linksWrap, topBtn);
  }

  function scrollToTop() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: reduced ? 'auto' : 'smooth'
    });
  }

  function bindGlobalEvents() {
    if (globalEventsBound) return;
    globalEventsBound = true;

    document.addEventListener('click', (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      // Segmented language option click
      const langOpt = target.closest('.lang-option[data-lang], [data-lang-option]');
      if (langOpt) {
        const chosen = langOpt.getAttribute('data-lang') || langOpt.getAttribute('data-lang-option');
        if (chosen === 'zh' || chosen === 'en') {
          event.preventDefault();
          if (chosen !== currentLang) {
            setLang(chosen);
          } else {
            syncLangControls();
          }
          return;
        }
      }

      // Legacy single-button language toggle
      const langToggle = target.closest('[data-lang-toggle]');
      if (langToggle) {
        event.preventDefault();
        setLang(currentLang === 'zh' ? 'en' : 'zh');
        return;
      }

      // Theme toggle click
      const themeBtn = target.closest('.theme-toggle');
      if (themeBtn) {
        event.preventDefault();
        setTheme(currentTheme === 'dark' ? 'light' : 'dark');
        return;
      }

      // Back to top button (never changes location.hash)
      const topBtn = target.closest('.back-to-top');
      if (topBtn) {
        event.preventDefault();
        scrollToTop();
        return;
      }

      // Click outside mobile header closes drawer
      if (
        !drawerOpen ||
        !target.isConnected ||
        target.closest('.mobile-menu-btn') ||
        target.closest('.mobile-drawer')
      ) {
        return;
      }
      const header = document.getElementById('site-header');
      if (header && !header.contains(target)) {
        setMobileDrawerState(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && drawerOpen) {
        setMobileDrawerState(false, { returnFocus: true });
      }
    });

    window.addEventListener('storage', (event) => {
      if (event.key === LANG_KEY_PRIMARY || event.key === LANG_KEY_LEGACY) {
        const nextLang = event.newValue === 'en' ? 'en' : 'zh';
        if (nextLang !== currentLang) {
          currentLang = nextLang;
          hideToast();
          applyLangToDom(document);
          document.dispatchEvent(new CustomEvent('site:language', { detail: { lang: nextLang } }));
        }
      } else if (event.key === THEME_KEY) {
        const nextTheme = event.newValue === 'dark' ? 'dark' : 'light';
        if (nextTheme !== currentTheme) {
          applyTheme(nextTheme);
          document.dispatchEvent(new CustomEvent('site:theme', { detail: { theme: nextTheme } }));
        }
      }
    });
  }

  function init() {
    currentLang = getLang();
    currentTheme = getTheme();

    hydrateHeader();
    hydrateFooter();

    if (window.EpochIcons && typeof window.EpochIcons.hydrate === 'function') {
      window.EpochIcons.hydrate(document);
    }

    applyTheme(currentTheme);
    applyLangToDom(document);
    bindGlobalEvents();
  }

  // Expose shared contract immediately
  window.EpochSite = {
    getLang,
    setLang,
    t,
    pick,
    getTheme,
    setTheme,
    toast,
    copyText
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
