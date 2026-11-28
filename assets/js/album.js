(() => {
  'use strict';

  const mountedAlbums = new Map();
  let lightboxState = null;

  function getSite() {
    return window.EpochSite || null;
  }

  function getLang() {
    return getSite()?.getLang ? getSite().getLang() : 'zh';
  }

  function t(key, params) {
    return getSite()?.t ? getSite().t(key, params) : key;
  }

  function createIcon(name, size = 18) {
    if (window.EpochIcons && typeof window.EpochIcons.create === 'function') {
      return window.EpochIcons.create(name, { size });
    }
    return null;
  }

  function isSafeImageSrc(src) {
    if (typeof src !== 'string') return false;
    const trimmed = src.trim();
    if (!trimmed || /[\u0000-\u001f\u007f]/.test(trimmed)) return false;

    if (/^https:\/\//i.test(trimmed)) {
      try {
        const parsed = new URL(trimmed);
        return parsed.protocol === 'https:';
      } catch {
        return false;
      }
    }

    const firstSlash = trimmed.indexOf('/');
    const firstColon = trimmed.indexOf(':');
    if (firstColon !== -1 && (firstSlash === -1 || firstColon < firstSlash)) {
      return false;
    }

    return /^(?!\/\/)(?!.*(?:^|\/)\.\.(?:\/|$))[a-zA-Z0-9._\-\/]+$/.test(trimmed);
  }

  function resolvePhotoSrc(src, rootPrefix = '') {
    const trimmed = String(src || '').trim();
    if (/^(https?:|\/)/i.test(trimmed)) return trimmed;
    if (!rootPrefix) return trimmed;
    const prefix = rootPrefix.endsWith('/') ? rootPrefix : `${rootPrefix}/`;
    return `${prefix}${trimmed}`;
  }

  function getValidPhotos() {
    const raw = Array.isArray(window.LIFE_PHOTOS) ? window.LIFE_PHOTOS : [];
    return raw.filter((item) => item && typeof item === 'object' && isSafeImageSrc(item.src));
  }

  function getCaption(photo, lang) {
    const fallback = t('life.defaultCaption');
    if (lang === 'en') {
      return (photo.captionEn || photo.caption || fallback).trim() || fallback;
    }
    return (photo.caption || photo.captionEn || fallback).trim() || fallback;
  }

  function getAlt(photo, lang) {
    const caption = getCaption(photo, lang);
    if (lang === 'en') {
      return (photo.altEn || photo.alt || caption).trim() || caption;
    }
    return (photo.alt || photo.altEn || caption).trim() || caption;
  }

  function ensureLightbox() {
    if (lightboxState && lightboxState.dialog.isConnected) {
      return lightboxState;
    }

    const dialog = document.createElement('dialog');
    dialog.className = 'lightbox-dialog';
    dialog.id = 'epoch-lightbox';
    dialog.setAttribute('aria-label', t('life.lightbox.aria'));

    const stage = document.createElement('div');
    stage.className = 'lightbox-stage';

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'lightbox-close';
    closeBtn.setAttribute('aria-label', t('life.lightbox.close'));
    const closeIcon = createIcon('x', 20);
    if (closeIcon) closeBtn.appendChild(closeIcon);
    else closeBtn.textContent = '×';

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'lightbox-prev';
    prevBtn.setAttribute('aria-label', t('life.lightbox.prev'));
    const prevIcon = createIcon('chevron-left', 20);
    if (prevIcon) prevBtn.appendChild(prevIcon);
    else prevBtn.textContent = '‹';

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'lightbox-next';
    nextBtn.setAttribute('aria-label', t('life.lightbox.next'));
    const nextIcon = createIcon('chevron-right', 20);
    if (nextIcon) nextBtn.appendChild(nextIcon);
    else nextBtn.textContent = '›';

    stage.append(closeBtn, prevBtn, nextBtn);

    const captionBar = document.createElement('div');
    captionBar.className = 'lightbox-caption';

    const captionText = document.createElement('p');
    captionText.className = 'lightbox-caption-text';

    const counter = document.createElement('span');
    counter.className = 'lightbox-counter';

    captionBar.append(captionText, counter);
    dialog.append(stage, captionBar);
    document.body.appendChild(dialog);

    const state = {
      dialog,
      stage,
      closeBtn,
      prevBtn,
      nextBtn,
      captionText,
      counter,
      imgEl: null,
      photos: [],
      index: 0,
      rootPrefix: '',
      opener: null
    };

    function clearImage() {
      if (state.imgEl) {
        state.imgEl.remove();
        state.imgEl = null;
      }
    }

    function renderSlide() {
      const total = state.photos.length;
      if (!total) return;

      const idx = ((state.index % total) + total) % total;
      state.index = idx;
      const photo = state.photos[idx];
      const lang = getLang();
      const caption = getCaption(photo, lang);
      const alt = getAlt(photo, lang);
      const resolvedSrc = resolvePhotoSrc(photo.src, state.rootPrefix);

      if (!isSafeImageSrc(resolvedSrc)) {
        clearImage();
        return;
      }

      if (!state.imgEl) {
        const img = document.createElement('img');
        img.className = 'lightbox-img';
        img.decoding = 'async';
        state.stage.insertBefore(img, state.nextBtn);
        state.imgEl = img;
      }

      if (state.imgEl.getAttribute('src') !== resolvedSrc) {
        state.imgEl.setAttribute('src', resolvedSrc);
      }
      state.imgEl.setAttribute('alt', alt);

      const dateSuffix = photo.date ? ` · ${photo.date}` : '';
      state.captionText.textContent = `${caption}${dateSuffix}`;
      state.counter.textContent = `${idx + 1} / ${total}`;

      const showNav = total > 1;
      state.prevBtn.hidden = !showNav;
      state.nextBtn.hidden = !showNav;
    }

    function refreshLabels() {
      state.dialog.setAttribute('aria-label', t('life.lightbox.aria'));
      state.closeBtn.setAttribute('aria-label', t('life.lightbox.close'));
      state.prevBtn.setAttribute('aria-label', t('life.lightbox.prev'));
      state.nextBtn.setAttribute('aria-label', t('life.lightbox.next'));
      if (state.dialog.open) {
        renderSlide();
      }
    }

    function step(delta) {
      if (state.photos.length <= 1) return;
      state.index = (state.index + delta + state.photos.length) % state.photos.length;
      renderSlide();
    }

    function closeLightbox() {
      if (state.dialog.open) {
        state.dialog.close();
      }
    }

    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', () => step(-1));
    nextBtn.addEventListener('click', () => step(1));

    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        step(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        step(1);
      }
    });

    dialog.addEventListener('click', (event) => {
      if (event.clientX === 0 && event.clientY === 0) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (!inside) {
        closeLightbox();
      }
    });

    dialog.addEventListener('close', () => {
      clearImage();
      const opener = state.opener;
      state.opener = null;
      if (opener && opener.isConnected && typeof opener.focus === 'function') {
        opener.focus();
      }
    });

    state.renderSlide = renderSlide;
    state.refreshLabels = refreshLabels;
    lightboxState = state;
    return state;
  }

  function openLightbox(photos, index, rootPrefix, opener) {
    if (!photos.length) return;
    const state = ensureLightbox();
    state.photos = photos;
    state.index = index;
    state.rootPrefix = rootPrefix || '';
    state.opener = opener || null;
    state.refreshLabels();
    state.renderSlide();

    if (typeof state.dialog.showModal === 'function') {
      if (!state.dialog.open) {
        state.dialog.showModal();
      }
    } else {
      state.dialog.setAttribute('open', '');
    }
    state.closeBtn.focus();
  }

  function updateCountElement(countSelector, count) {
    if (!countSelector) return;
    const el = document.querySelector(countSelector);
    if (!el) return;
    if (count > 0) {
      el.hidden = false;
      el.textContent = t('life.countTemplate', { count });
    } else {
      el.hidden = true;
      el.textContent = '';
    }
  }

  function renderEmptyAlbum(container, options) {
    const emptyNoteKey = options.emptyNoteKey || 'home.life.empty';
    const placeholderCount = Number(options.placeholderCount) || 3;

    const note = document.createElement('p');
    note.className = 'album-empty-note';
    note.setAttribute('data-album-empty-note', '');
    note.textContent = t(emptyNoteKey);

    const grid = document.createElement('div');
    grid.className = 'album-empty-grid';
    grid.setAttribute('aria-hidden', 'true');

    const slotLabelText = t('life.empty.slot');
    for (let i = 0; i < placeholderCount; i += 1) {
      const frame = document.createElement('div');
      frame.className = 'album-placeholder';

      const plus = document.createElement('span');
      plus.className = 'album-placeholder-plus';
      plus.textContent = '+';

      const label = document.createElement('span');
      label.className = 'album-placeholder-label';
      label.textContent = slotLabelText;

      frame.append(plus, label);
      grid.appendChild(frame);
    }

    container.replaceChildren(note, grid);
    updateCountElement(options.countSelector, 0);
  }

  function renderPhotoAlbum(container, photos, options) {
    const lang = getLang();
    const rootPrefix = options.rootPrefix ?? (document.body?.dataset?.root || '');
    const viewPrefix = t('life.viewPhotoPrefix');
    const unavailableText = t('life.unavailable');

    const grid = document.createElement('div');
    grid.className = 'photo-grid';

    photos.forEach((photo, index) => {
      const caption = getCaption(photo, lang);
      const alt = getAlt(photo, lang);
      const resolvedSrc = resolvePhotoSrc(photo.src, rootPrefix);

      const figure = document.createElement('figure');
      figure.className = 'photo-card';
      figure.dataset.photoIndex = String(index);

      const thumbBtn = document.createElement('button');
      thumbBtn.type = 'button';
      thumbBtn.className = 'photo-thumb-btn';
      thumbBtn.setAttribute('aria-label', `${viewPrefix}${caption}`);

      const img = document.createElement('img');
      img.src = resolvedSrc;
      img.alt = alt;
      img.loading = 'lazy';
      img.decoding = 'async';
      if (typeof photo.position === 'string' && photo.position.trim()) {
        img.style.objectPosition = photo.position.trim();
      }

      img.addEventListener('error', () => {
        thumbBtn.classList.add('is-error');
        thumbBtn.disabled = true;
        thumbBtn.removeAttribute('aria-label');
        const fallbackSpan = document.createElement('span');
        fallbackSpan.className = 'photo-error-text';
        fallbackSpan.textContent = t('life.unavailable');
        thumbBtn.appendChild(fallbackSpan);
      });

      thumbBtn.addEventListener('click', () => {
        if (thumbBtn.classList.contains('is-error')) return;
        openLightbox(photos, index, rootPrefix, thumbBtn);
      });

      thumbBtn.appendChild(img);

      const meta = document.createElement('figcaption');
      meta.className = 'photo-meta';

      const titleEl = document.createElement('strong');
      titleEl.className = 'photo-title';
      titleEl.textContent = caption;
      meta.appendChild(titleEl);

      if (photo.date) {
        const dateEl = document.createElement('time');
        dateEl.className = 'photo-date';
        dateEl.textContent = String(photo.date);
        meta.appendChild(dateEl);
      }

      figure.append(thumbBtn, meta);
      grid.appendChild(figure);
    });

    container.replaceChildren(grid);
    updateCountElement(options.countSelector, photos.length);
  }

  function refreshAlbumLanguage(container, record) {
    if (!container.isConnected) {
      mountedAlbums.delete(container);
      return;
    }

    const { photos, options } = record;
    const lang = getLang();

    if (!photos.length) {
      const note = container.querySelector('[data-album-empty-note]');
      if (note) note.textContent = t(options.emptyNoteKey || 'home.life.empty');
      const slotText = t('life.empty.slot');
      container.querySelectorAll('.album-placeholder-label').forEach((label) => {
        label.textContent = slotText;
      });
      updateCountElement(options.countSelector, 0);
      return;
    }

    const viewPrefix = t('life.viewPhotoPrefix');
    const unavailableText = t('life.unavailable');

    container.querySelectorAll('.photo-card').forEach((card) => {
      const idx = Number(card.dataset.photoIndex);
      const photo = photos[idx];
      if (!photo) return;
      const caption = getCaption(photo, lang);
      const alt = getAlt(photo, lang);

      const btn = card.querySelector('.photo-thumb-btn');
      const img = card.querySelector('img');
      const titleEl = card.querySelector('.photo-title');
      const errText = card.querySelector('.photo-error-text');

      if (titleEl) titleEl.textContent = caption;
      if (img) img.alt = alt;
      if (btn && !btn.classList.contains('is-error')) {
        btn.setAttribute('aria-label', `${viewPrefix}${caption}`);
      }
      if (errText) errText.textContent = unavailableText;
    });

    updateCountElement(options.countSelector, photos.length);
  }

  function mount(containerSelector, options = {}) {
    const container =
      typeof containerSelector === 'string'
        ? document.querySelector(containerSelector)
        : containerSelector instanceof Element
          ? containerSelector
          : null;

    if (!container) return null;

    if (mountedAlbums.has(container) && !options.force) {
      refreshAlbumLanguage(container, mountedAlbums.get(container));
      return container;
    }

    const photos = getValidPhotos();
    const normalizedOptions = {
      countSelector: options.countSelector || container.getAttribute('data-album-count') || '',
      emptyNoteKey: options.emptyNoteKey || container.getAttribute('data-album-empty-key') || 'home.life.empty',
      placeholderCount: Number(options.placeholderCount) || 3,
      rootPrefix: options.rootPrefix ?? (document.body?.dataset?.root || '')
    };

    if (photos.length === 0) {
      renderEmptyAlbum(container, normalizedOptions);
    } else {
      renderPhotoAlbum(container, photos, normalizedOptions);
    }

    mountedAlbums.set(container, { photos, options: normalizedOptions });
    return container;
  }

  document.addEventListener('site:language', () => {
    mountedAlbums.forEach((record, container) => {
      refreshAlbumLanguage(container, record);
    });
    if (lightboxState) {
      lightboxState.refreshLabels();
    }
  });

  function autoMount() {
    document.querySelectorAll('[data-album-mount]').forEach((el) => {
      mount(el);
    });
  }

  window.EpochAlbum = {
    mount
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoMount, { once: true });
  } else {
    autoMount();
  }
})();
