(() => {
  'use strict';

  const HISTORY_STORAGE_KEY = 'epochtx.draw.history.v2';
  const TOTAL_STORAGE_KEY = 'epochtx.draw.total.v1';
  const MAX_HISTORY_ITEMS = 50;
  const DISPLAY_HISTORY_LIMIT = 24;
  const ROLL_SCHEDULE_MS = [38, 42, 46, 52, 58, 65, 74, 84, 96, 110, 125, 142, 160, 175, 185, 190];
  const YESNO_KEYS = ['yes', 'no', 'maybe'];
  const MAX_INT_DIGITS = 50;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function getLang() {
    if (window.EpochSite && typeof window.EpochSite.getLang === 'function') {
      return window.EpochSite.getLang();
    }
    return document.documentElement.lang && document.documentElement.lang.toLowerCase().startsWith('en')
      ? 'en'
      : 'zh';
  }

  function t(key, params) {
    if (window.EpochSite && typeof window.EpochSite.t === 'function') {
      return window.EpochSite.t(key, params);
    }
    const lang = getLang();
    const dict = window.EPOCHTX_DATA && window.EPOCHTX_DATA.i18n;
    const raw =
      (dict && dict[lang] && dict[lang][key]) ||
      (dict && dict.zh && dict.zh[key]) ||
      key;
    if (!params) return raw;
    return String(raw).replace(/\{(\w+)\}/g, (_, k) =>
      Object.prototype.hasOwnProperty.call(params, k) ? String(params[k]) : `{${k}}`
    );
  }

  function toast(message, tone = 'info') {
    if (window.EpochSite && typeof window.EpochSite.toast === 'function') {
      window.EpochSite.toast(message, tone);
    }
  }

  async function copyText(text, successMsg, failMsg) {
    if (window.EpochSite && typeof window.EpochSite.copyText === 'function') {
      return window.EpochSite.copyText(text, successMsg, failMsg);
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(String(text));
        toast(successMsg || t('draw.action.copied'), 'success');
        return true;
      }
    } catch (_) {
      // Fall through to failure toast
    }
    toast(failMsg || t('draw.action.copyFailed'), 'danger');
    return false;
  }

  function prefersReducedMotion() {
    return Boolean(
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  // Cryptographically strong, modulo-unbiased random integer in [0, maxExclusive)
  function secureRandomBigInt(maxExclusive) {
    if (maxExclusive <= 1n) return 0n;
    const hasCrypto = typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function';
    if (!hasCrypto) {
      return BigInt(Math.floor(Math.random() * Number(maxExclusive)));
    }

    if (maxExclusive <= 0x100000000n) {
      const max32 = Number(maxExclusive);
      const limit = Math.floor(0x100000000 / max32) * max32;
      const buf = new Uint32Array(1);
      let val = 0;
      do {
        crypto.getRandomValues(buf);
        val = buf[0];
      } while (val >= limit);
      return BigInt(val % max32);
    }

    // Determine enough 32-bit chunks to cover maxExclusive cleanly
    let bits = 0n;
    let tmp = maxExclusive - 1n;
    while (tmp > 0n) {
      bits += 1n;
      tmp >>= 1n;
    }
    const wordCount = Math.max(2, Math.ceil(Number(bits) / 32));
    const totalBits = BigInt(wordCount * 32);
    const space = 1n << totalBits;
    const limit = (space / maxExclusive) * maxExclusive;
    const buf = new Uint32Array(wordCount);

    while (true) {
      crypto.getRandomValues(buf);
      let acc = 0n;
      for (let i = 0; i < wordCount; i += 1) {
        acc = (acc << 32n) | BigInt(buf[i]);
      }
      if (acc < limit) {
        return acc % maxExclusive;
      }
    }
  }

  function secureRandomInt(maxExclusive) {
    if (maxExclusive <= 1) return 0;
    return Number(secureRandomBigInt(BigInt(Math.floor(maxExclusive))));
  }

  // Uniform 53-bit float in [0, 1)
  function secureRandomFloat() {
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      const buf = new Uint32Array(2);
      crypto.getRandomValues(buf);
      const high = buf[0] >>> 5; // 27 bits
      const low = buf[1] >>> 6; // 26 bits
      return (high * 67108864 + low) / 9007199254740992;
    }
    return Math.random();
  }

  function sampleDistinctIndices(length, count) {
    const k = Math.max(0, Math.min(length, count));
    if (k === 0) return [];
    const pool = Array.from({ length }, (_, idx) => idx);
    const chosen = [];
    for (let i = 0; i < k; i += 1) {
      const pickPos = i + secureRandomInt(length - i);
      const swap = pool[i];
      pool[i] = pool[pickPos];
      pool[pickPos] = swap;
      chosen.push(pool[i]);
    }
    return chosen;
  }

  function sampleDistinctRange(minBig, maxBig, requestedCount) {
    const span = maxBig - minBig + 1n;
    if (span <= 0n) return [];
    const count = Number(span < BigInt(requestedCount) ? span : BigInt(requestedCount));
    if (count === 1) {
      return [String(minBig + secureRandomBigInt(span))];
    }

    if (span <= 64n) {
      const size = Number(span);
      const indices = sampleDistinctIndices(size, count);
      return indices.map((offset) => String(minBig + BigInt(offset)));
    }

    const picked = new Set();
    while (picked.size < count) {
      const value = minBig + secureRandomBigInt(span);
      picked.add(String(value));
    }
    return Array.from(picked);
  }

  function formatCompactBigCount(bigValue) {
    if (bigValue < 0n) return '0';
    if (bigValue <= 999999n) return Number(bigValue).toLocaleString();
    const num = Number(bigValue);
    if (!Number.isFinite(num)) return '∞';
    if (num >= 1e9) return `${(num / 1e9).toFixed(1).replace(/\.0$/, '')}B`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(1).replace(/\.0$/, '')}M`;
    return num.toLocaleString();
  }

  function parseListItems(raw, dedupe) {
    const items = String(raw || '')
      .split(/\r?\n|,|，|、/)
      .map((entry) => entry.trim())
      .filter(Boolean);
    if (!dedupe) return items;
    const seen = new Set();
    const unique = [];
    for (const item of items) {
      if (!seen.has(item)) {
        seen.add(item);
        unique.push(item);
      }
    }
    return unique;
  }

  function parseWeightItems(raw) {
    const lines = String(raw || '').split(/\r?\n/);
    const items = [];
    let hasInvalid = false;

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) continue;

      let sepIndex = line.lastIndexOf('|');
      if (sepIndex === -1) {
        const colonIdx = line.lastIndexOf(':');
        const fullColonIdx = line.lastIndexOf('：');
        sepIndex = Math.max(colonIdx, fullColonIdx);
      }

      let name = '';
      let rawWeight = '';
      if (sepIndex === -1) {
        name = line;
        rawWeight = '';
      } else {
        name = line.slice(0, sepIndex).trim();
        rawWeight = line.slice(sepIndex + 1).trim();
      }

      if (!name) continue;

      let weight = 1;
      if (!rawWeight) {
        hasInvalid = true;
      } else {
        const parsed = Number(rawWeight);
        if (!Number.isFinite(parsed) || parsed <= 0) {
          weight = 1;
          hasInvalid = true;
        } else {
          weight = parsed;
        }
      }

      items.push({ name, weight });
    }

    return { items, hasInvalid };
  }

  function pickWeighted(items) {
    if (!items.length) return '';
    const total = items.reduce((sum, item) => sum + item.weight, 0);
    if (!(total > 0)) return items[0].name;
    let cursor = secureRandomFloat() * total;
    for (const item of items) {
      cursor -= item.weight;
      if (cursor < 0) return item.name;
    }
    return items[items.length - 1].name;
  }

  function parseIntegerInput(value) {
    const trimmed = String(value ?? '').trim();
    if (!trimmed || trimmed.length > 200 || !/^[+-]?\d+$/.test(trimmed)) {
      return null;
    }
    const unsigned = trimmed.replace(/^[+-]/, '').replace(/^0+/, '');
    if (unsigned.length > MAX_INT_DIGITS) {
      return null;
    }
    try {
      return BigInt(trimmed);
    } catch (_) {
      return null;
    }
  }

  function detectYesNoKey(text) {
    const normalized = String(text || '').trim().toLowerCase();
    if (normalized === '是' || normalized === 'yes') return 'yes';
    if (normalized === '否' || normalized === 'no') return 'no';
    if (normalized === '再想想' || normalized === 'think again') return 'maybe';
    return null;
  }

  function normalizeHistoryEntry(raw) {
    if (!raw) return null;
    if (typeof raw === 'string') {
      const trimmed = raw.trim();
      if (!trimmed) return null;
      const ynKey = detectYesNoKey(trimmed);
      if (ynKey) return { kind: 'yesno', key: ynKey };
      return { kind: 'text', value: trimmed };
    }
    if (typeof raw === 'object') {
      if (raw.kind === 'yesno' && YESNO_KEYS.includes(raw.key)) {
        return { kind: 'yesno', key: raw.key };
      }
      if (raw.kind === 'batch' && Array.isArray(raw.values)) {
        const values = raw.values.map((v) => String(v).trim()).filter(Boolean);
        if (values.length > 1) return { kind: 'batch', values };
        if (values.length === 1) return { kind: 'text', value: values[0] };
      }
      if (raw.kind === 'text' && typeof raw.value === 'string' && raw.value.trim()) {
        return { kind: 'text', value: raw.value.trim() };
      }
    }
    return null;
  }

  function formatEntryForDisplay(entry) {
    if (!entry) return '';
    if (entry.kind === 'yesno') {
      return t(`draw.yesno.${entry.key}`);
    }
    if (entry.kind === 'batch') {
      return entry.values.join(' · ');
    }
    return entry.value || '';
  }

  function formatEntryForCopy(entry) {
    if (!entry) return '';
    if (entry.kind === 'yesno') {
      return t(`draw.yesno.${entry.key}`);
    }
    if (entry.kind === 'batch') {
      return entry.values.join(', ');
    }
    return entry.value || '';
  }

  function getCanonicalKey(entry) {
    if (!entry) return '';
    if (entry.kind === 'yesno') return `yesno:${entry.key}`;
    if (entry.kind === 'batch') return `batch:${entry.values.join('\u001f')}`;
    return `text:${entry.value}`;
  }

  function isTypingElement(el) {
    if (!el || el === document.body || el === document.documentElement) return false;
    const tag = el.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON' || tag === 'A') {
      return true;
    }
    if (el.isContentEditable) return true;
    return Boolean(el.closest && el.closest('input, textarea, select, button, a, [contenteditable="true"]'));
  }

  function initDrawTool() {
    const root = $('#draw-tool');
    if (!root) return;

    const tablist = $('.mode-tabs', root);
    const tabs = $$('.mode-tab[data-mode]', root);
    const panels = $$('.mode-panel[data-mode]', root);

    const listInput = $('#draw-items');
    const dedupeInput = $('#dedupe-items');
    const noRepeatInput = $('#no-repeat-items');
    const poolRemainingEl = $('#pool-remaining');
    const poolResetBtn = $('#pool-reset');
    const listBatchSelect = $('#list-batch-count');
    const presetButtons = $$('[data-preset]', root);

    const numMinInput = $('#num-min');
    const numMaxInput = $('#num-max');
    const numBatchSelect = $('#num-batch-count');

    const weightInput = $('#weight-items');
    const weightInvalidHint = $('#weight-invalid-hint');
    const weightTotalLabel = $('#weight-total-label');
    const weightPreviewBars = $('#weight-preview-bars');

    const startBtn = $('#draw-start');
    const startBtnLabel = $('#draw-start-label');
    const resetBtn = $('#draw-reset');
    const copyBtn = $('#draw-copy');

    const resultBox = $('#draw-result-box');
    const outputText = $('#draw-output');
    const outputChips = $('#draw-output-chips');
    const outputSub = $('#draw-output-sub');

    const countEl = $('#draw-count');
    const uniqueEl = $('#draw-unique');
    const poolSizeEl = $('#draw-pool-size');
    const historyEl = $('#draw-history');
    const clearHistoryBtn = $('#history-clear');

    const state = {
      mode: 'list',
      isRolling: false,
      rollTimer: 0,
      currentResult: null,
      history: [],
      totalDraws: 0,
      listTouched: false,
      weightTouched: false,
      activePreset: null,
      listSignature: '',
      remainingPool: []
    };

    function loadStorage() {
      let loadedHistory = [];
      try {
        const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            loadedHistory = parsed.map(normalizeHistoryEntry).filter(Boolean).slice(0, MAX_HISTORY_ITEMS);
          }
        }
      } catch (_) {
        loadedHistory = [];
      }

      let loadedTotal = loadedHistory.length;
      try {
        const rawTotal = localStorage.getItem(TOTAL_STORAGE_KEY);
        const parsedTotal = Number(rawTotal);
        if (Number.isFinite(parsedTotal) && parsedTotal >= 0) {
          loadedTotal = Math.max(Math.floor(parsedTotal), loadedHistory.length);
        }
      } catch (_) {
        loadedTotal = loadedHistory.length;
      }

      state.history = loadedHistory;
      state.totalDraws = loadedTotal;
    }

    function saveStorage() {
      state.history = state.history.slice(0, MAX_HISTORY_ITEMS);
      try {
        localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(state.history));
        localStorage.setItem(TOTAL_STORAGE_KEY, String(state.totalDraws));
      } catch (_) {
        // Ignore storage quota / private-mode restrictions
      }
    }

    function getParsedListItems() {
      return parseListItems(listInput ? listInput.value : '', Boolean(dedupeInput && dedupeInput.checked));
    }

    function getListSignature() {
      const val = listInput ? listInput.value : '';
      const dedupe = Boolean(dedupeInput && dedupeInput.checked);
      return `${dedupe ? '1' : '0'}:${val}`;
    }

    function syncRemainingPool(forceReset = false) {
      const sig = getListSignature();
      if (forceReset || sig !== state.listSignature) {
        state.listSignature = sig;
        state.remainingPool = getParsedListItems();
      }
      renderPoolControls();
    }

    function renderPoolControls() {
      const noRepeat = Boolean(noRepeatInput && noRepeatInput.checked);
      if (poolRemainingEl) {
        poolRemainingEl.hidden = !noRepeat;
        if (noRepeat) {
          poolRemainingEl.textContent = t('draw.list.remaining', {
            count: state.remainingPool.length
          });
        }
      }
      if (poolResetBtn) {
        poolResetBtn.hidden = !noRepeat;
      }
      renderPoolSizeStat();
    }

    function renderPoolSizeStat() {
      if (!poolSizeEl) return;
      if (state.mode === 'list') {
        const noRepeat = Boolean(noRepeatInput && noRepeatInput.checked);
        const size = noRepeat ? state.remainingPool.length : getParsedListItems().length;
        poolSizeEl.textContent = String(size);
        return;
      }
      if (state.mode === 'number') {
        const minBig = parseIntegerInput(numMinInput ? numMinInput.value : '');
        const maxBig = parseIntegerInput(numMaxInput ? numMaxInput.value : '');
        if (minBig === null || maxBig === null) {
          poolSizeEl.textContent = '0';
        } else {
          const start = minBig <= maxBig ? minBig : maxBig;
          const end = minBig <= maxBig ? maxBig : minBig;
          poolSizeEl.textContent = formatCompactBigCount(end - start + 1n);
        }
        return;
      }
      if (state.mode === 'yesno') {
        poolSizeEl.textContent = String(YESNO_KEYS.length);
        return;
      }
      if (state.mode === 'weight') {
        const { items } = parseWeightItems(weightInput ? weightInput.value : '');
        poolSizeEl.textContent = String(items.length);
      }
    }

    function renderWeightPreview() {
      if (!weightPreviewBars) return;
      const { items, hasInvalid } = parseWeightItems(weightInput ? weightInput.value : '');
      if (weightInvalidHint) {
        weightInvalidHint.hidden = !hasInvalid;
      }

      const total = items.reduce((sum, item) => sum + item.weight, 0);
      if (weightTotalLabel) {
        weightTotalLabel.textContent = items.length ? `Σ ${Number(total.toFixed(2))}` : '—';
      }

      weightPreviewBars.replaceChildren();
      if (!items.length) {
        const empty = document.createElement('p');
        empty.className = 'ip-card-meta';
        empty.textContent = t('draw.error.emptyWeights');
        weightPreviewBars.appendChild(empty);
        renderPoolSizeStat();
        return;
      }

      for (const item of items) {
        const pct = total > 0 ? (item.weight / total) * 100 : 0;

        const row = document.createElement('div');
        row.className = 'prob-row';

        const head = document.createElement('div');
        head.className = 'prob-row-head';

        const nameSpan = document.createElement('span');
        nameSpan.textContent = `${item.name} (${Number(item.weight.toFixed(2))})`;

        const pctSpan = document.createElement('span');
        pctSpan.className = 'prob-pct';
        pctSpan.textContent = `${pct.toFixed(1)}%`;

        head.append(nameSpan, pctSpan);

        const track = document.createElement('div');
        track.className = 'prob-track';

        const fill = document.createElement('div');
        fill.className = 'prob-bar-fill';
        fill.style.width = `${Math.min(100, Math.max(0, pct)).toFixed(2)}%`;

        track.appendChild(fill);
        row.append(head, track);
        weightPreviewBars.appendChild(row);
      }

      renderPoolSizeStat();
    }

    function renderStageEntry(entry, options = {}) {
      const { isRolling = false, isWinner = false } = options;
      if (resultBox) {
        resultBox.classList.toggle('is-rolling', isRolling);
        if (isWinner) {
          resultBox.classList.remove('is-winner');
          void resultBox.offsetWidth;
          resultBox.classList.add('is-winner');
        } else {
          resultBox.classList.remove('is-winner');
        }
      }

      if (!entry) {
        if (outputText) {
          outputText.hidden = false;
          outputText.textContent = t('draw.stage.ready');
        }
        if (outputChips) {
          outputChips.hidden = true;
          outputChips.replaceChildren();
        }
        if (outputSub) {
          outputSub.hidden = true;
          outputSub.textContent = '';
        }
        return;
      }

      if (entry.kind === 'batch' && entry.values.length > 1) {
        if (outputText) {
          outputText.hidden = true;
          outputText.textContent = '';
        }
        if (outputChips) {
          outputChips.hidden = false;
          outputChips.replaceChildren();
          for (const value of entry.values) {
            const chip = document.createElement('span');
            chip.className = 'chip';
            chip.textContent = value;
            outputChips.appendChild(chip);
          }
        }
        if (outputSub) {
          outputSub.hidden = false;
          outputSub.textContent = `${t('draw.batch.label')}: ${entry.values.length}`;
        }
        return;
      }

      if (outputText) {
        outputText.hidden = false;
        outputText.textContent = formatEntryForDisplay(entry);
      }
      if (outputChips) {
        outputChips.hidden = true;
        outputChips.replaceChildren();
      }
      if (outputSub) {
        outputSub.hidden = true;
        outputSub.textContent = '';
      }
    }

    function renderStatsAndHistory() {
      if (countEl) countEl.textContent = String(state.totalDraws);
      if (uniqueEl) {
        const uniqueKeys = new Set(state.history.map(getCanonicalKey));
        uniqueEl.textContent = String(uniqueKeys.size);
      }
      renderPoolSizeStat();

      if (!historyEl) return;
      historyEl.replaceChildren();

      if (!state.history.length) {
        const emptyChip = document.createElement('span');
        emptyChip.className = 'chip';
        emptyChip.textContent = t('draw.history.empty');
        historyEl.appendChild(emptyChip);
        return;
      }

      const slice = state.history.slice(0, DISPLAY_HISTORY_LIMIT);
      for (const entry of slice) {
        const chip = document.createElement('span');
        chip.className = 'history-chip';
        chip.textContent = formatEntryForDisplay(entry);
        historyEl.appendChild(chip);
      }
    }

    function setStartButtonRolling(rolling) {
      state.isRolling = rolling;
      if (startBtn) {
        startBtn.disabled = rolling;
      }
      if (startBtnLabel) {
        startBtnLabel.textContent = rolling ? t('draw.action.rolling') : t('draw.action.start');
      }
    }

    function setMode(nextMode, focusTab = false) {
      if (!nextMode) return;
      state.mode = nextMode;

      tabs.forEach((tab) => {
        const active = tab.dataset.mode === nextMode;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        if (active && focusTab) tab.focus();
      });

      panels.forEach((panel) => {
        const active = panel.dataset.mode === nextMode;
        panel.hidden = !active;
      });

      if (nextMode === 'list') {
        syncRemainingPool(false);
      } else if (nextMode === 'weight') {
        renderWeightPreview();
      } else {
        renderPoolSizeStat();
      }
    }

    function validateAndPrepareDraw() {
      if (state.mode === 'list') {
        const allItems = getParsedListItems();
        if (!allItems.length) {
          toast(t('draw.error.emptyList'), 'warn');
          return null;
        }
        const noRepeat = Boolean(noRepeatInput && noRepeatInput.checked);
        const batchCount = Math.max(1, Number(listBatchSelect ? listBatchSelect.value : 1) || 1);

        if (noRepeat) {
          syncRemainingPool(false);
          if (!state.remainingPool.length) {
            toast(t('draw.error.poolExhausted'), 'warn');
            return null;
          }
          const source = state.remainingPool;
          const pickCount = Math.min(batchCount, source.length);
          const pickPreview = () => {
            const idxs = sampleDistinctIndices(source.length, pickCount);
            const vals = idxs.map((i) => source[i]);
            return vals.length > 1 ? { kind: 'batch', values: vals } : { kind: 'text', value: vals[0] };
          };
          const commitFinal = () => {
            const idxs = sampleDistinctIndices(state.remainingPool.length, pickCount);
            const vals = idxs.map((i) => state.remainingPool[i]);
            const removeSet = new Set(idxs);
            state.remainingPool = state.remainingPool.filter((_, idx) => !removeSet.has(idx));
            renderPoolControls();
            return vals.length > 1 ? { kind: 'batch', values: vals } : { kind: 'text', value: vals[0] };
          };
          return { pickPreview, commitFinal };
        }

        const pickCount = Math.min(batchCount, allItems.length);
        const pickFromList = () => {
          const idxs = sampleDistinctIndices(allItems.length, pickCount);
          const vals = idxs.map((i) => allItems[i]);
          return vals.length > 1 ? { kind: 'batch', values: vals } : { kind: 'text', value: vals[0] };
        };
        return { pickPreview: pickFromList, commitFinal: pickFromList };
      }

      if (state.mode === 'number') {
        const minBig = parseIntegerInput(numMinInput ? numMinInput.value : '');
        const maxBig = parseIntegerInput(numMaxInput ? numMaxInput.value : '');
        if (minBig === null || maxBig === null) {
          toast(t('draw.error.invalidRange'), 'warn');
          return null;
        }
        const start = minBig <= maxBig ? minBig : maxBig;
        const end = minBig <= maxBig ? maxBig : minBig;
        const batchCount = Math.max(1, Number(numBatchSelect ? numBatchSelect.value : 1) || 1);

        const pickNumbers = () => {
          const vals = sampleDistinctRange(start, end, batchCount);
          return vals.length > 1 ? { kind: 'batch', values: vals } : { kind: 'text', value: vals[0] };
        };
        return { pickPreview: pickNumbers, commitFinal: pickNumbers };
      }

      if (state.mode === 'yesno') {
        const pickYesNo = () => ({
          kind: 'yesno',
          key: YESNO_KEYS[secureRandomInt(YESNO_KEYS.length)]
        });
        return { pickPreview: pickYesNo, commitFinal: pickYesNo };
      }

      if (state.mode === 'weight') {
        const { items } = parseWeightItems(weightInput ? weightInput.value : '');
        if (!items.length) {
          toast(t('draw.error.emptyWeights'), 'warn');
          return null;
        }
        const pickWeight = () => ({
          kind: 'text',
          value: pickWeighted(items)
        });
        return { pickPreview: pickWeight, commitFinal: pickWeight };
      }

      return null;
    }

    function cancelPendingRoll() {
      if (state.rollTimer) {
        window.clearTimeout(state.rollTimer);
        state.rollTimer = 0;
      }
      setStartButtonRolling(false);
    }

    function finalizeDraw(entry) {
      state.currentResult = entry;
      state.totalDraws += 1;
      state.history.unshift(entry);
      saveStorage();
      setStartButtonRolling(false);
      renderStageEntry(entry, { isRolling: false, isWinner: true });
      renderStatsAndHistory();
    }

    function startDraw() {
      if (state.isRolling) return;
      const plan = validateAndPrepareDraw();
      if (!plan) return;

      cancelPendingRoll();

      if (prefersReducedMotion()) {
        const finalEntry = plan.commitFinal();
        finalizeDraw(finalEntry);
        return;
      }

      setStartButtonRolling(true);
      let stepIndex = 0;

      const tick = () => {
        if (stepIndex < ROLL_SCHEDULE_MS.length) {
          const preview = plan.pickPreview();
          renderStageEntry(preview, { isRolling: true, isWinner: false });
          const delay = ROLL_SCHEDULE_MS[stepIndex];
          stepIndex += 1;
          state.rollTimer = window.setTimeout(tick, delay);
          return;
        }
        state.rollTimer = 0;
        const finalEntry = plan.commitFinal();
        finalizeDraw(finalEntry);
      };

      tick();
    }

    function resetStage() {
      cancelPendingRoll();
      state.currentResult = null;
      renderStageEntry(null, { isRolling: false, isWinner: false });
    }

    function copyCurrentResult() {
      if (!state.currentResult) {
        toast(t('draw.error.noResultToCopy'), 'warn');
        return;
      }
      const text = formatEntryForCopy(state.currentResult);
      if (!text) {
        toast(t('draw.error.noResultToCopy'), 'warn');
        return;
      }
      copyText(text, t('draw.action.copied'), t('draw.action.copyFailed'));
    }

    function applyPreset(presetKey) {
      if (!listInput || !presetKey) return;
      const rawItems = t(`draw.preset.${presetKey}.items`);
      if (!rawItems || rawItems === `draw.preset.${presetKey}.items`) return;
      listInput.value = rawItems.split('|').join('\n');
      state.activePreset = presetKey;
      state.listTouched = false;
      syncRemainingPool(true);
    }

    function syncDefaultsForLanguage(isInitial = false) {
      if (listInput && (!state.listTouched || isInitial)) {
        if (state.activePreset) {
          const presetItems = t(`draw.preset.${state.activePreset}.items`);
          listInput.value = presetItems.split('|').join('\n');
        } else {
          listInput.value = t('draw.list.defaultItems');
        }
      }

      if (weightInput && (!state.weightTouched || isInitial)) {
        weightInput.value = t('draw.weight.defaultItems');
      }

      if (tablist) {
        tablist.setAttribute('aria-label', t('draw.modes.aria'));
      }
      if (listInput) listInput.placeholder = t('draw.list.placeholder');
      if (weightInput) weightInput.placeholder = t('draw.weight.placeholder');
      if (numMinInput) numMinInput.placeholder = t('draw.number.minPlaceholder');
      if (numMaxInput) numMaxInput.placeholder = t('draw.number.maxPlaceholder');
      if (resultBox) resultBox.setAttribute('aria-label', t('draw.stage.ariaLive'));

      syncRemainingPool(false);
      renderWeightPreview();
      if (startBtnLabel) {
        startBtnLabel.textContent = state.isRolling ? t('draw.action.rolling') : t('draw.action.start');
      }
      renderStageEntry(state.currentResult, {
        isRolling: state.isRolling,
        isWinner: Boolean(state.currentResult && !state.isRolling)
      });
      renderStatsAndHistory();
    }

    // Mode tabs click + WAI-ARIA keyboard navigation
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => setMode(tab.dataset.mode, false));
      tab.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          event.preventDefault();
          const next = tabs[(index + 1) % tabs.length];
          setMode(next.dataset.mode, true);
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          event.preventDefault();
          const prev = tabs[(index - 1 + tabs.length) % tabs.length];
          setMode(prev.dataset.mode, true);
        } else if (event.key === 'Home') {
          event.preventDefault();
          setMode(tabs[0].dataset.mode, true);
        } else if (event.key === 'End') {
          event.preventDefault();
          setMode(tabs[tabs.length - 1].dataset.mode, true);
        }
      });
    });

    if (listInput) {
      listInput.addEventListener('input', () => {
        state.listTouched = true;
        state.activePreset = null;
        syncRemainingPool(false);
      });
    }

    if (dedupeInput) {
      dedupeInput.addEventListener('change', () => {
        syncRemainingPool(false);
      });
    }

    if (noRepeatInput) {
      noRepeatInput.addEventListener('change', () => {
        syncRemainingPool(true);
      });
    }

    if (poolResetBtn) {
      poolResetBtn.addEventListener('click', () => {
        syncRemainingPool(true);
        toast(t('draw.list.remaining', { count: state.remainingPool.length }), 'info');
      });
    }

    presetButtons.forEach((button) => {
      button.addEventListener('click', () => {
        applyPreset(button.getAttribute('data-preset'));
      });
    });

    if (numMinInput) numMinInput.addEventListener('input', renderPoolSizeStat);
    if (numMaxInput) numMaxInput.addEventListener('input', renderPoolSizeStat);

    if (weightInput) {
      weightInput.addEventListener('input', () => {
        state.weightTouched = true;
        renderWeightPreview();
      });
    }

    if (startBtn) startBtn.addEventListener('click', startDraw);
    if (resetBtn) resetBtn.addEventListener('click', resetStage);
    if (copyBtn) copyBtn.addEventListener('click', copyCurrentResult);

    if (clearHistoryBtn) {
      clearHistoryBtn.addEventListener('click', () => {
        state.history = [];
        state.totalDraws = 0;
        saveStorage();
        renderStatsAndHistory();
      });
    }

    document.addEventListener('keydown', (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault();
        startDraw();
        return;
      }

      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (isTypingElement(document.activeElement)) return;

      if (event.code === 'Space' || event.key === ' ') {
        event.preventDefault();
        startDraw();
      } else if (event.key === 'r' || event.key === 'R') {
        event.preventDefault();
        resetStage();
      } else if (event.key === 'c' || event.key === 'C') {
        event.preventDefault();
        copyCurrentResult();
      }
    });

    document.addEventListener('site:language', () => {
      syncDefaultsForLanguage(false);
    });

    loadStorage();
    syncDefaultsForLanguage(true);
    setMode('list', false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDrawTool);
  } else {
    initDrawTool();
  }
})();
