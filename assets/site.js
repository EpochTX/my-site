const PROFILE = {
  name: 'EpochTX',
  github: 'https://github.com/epochtx',
  telegram: 'https://t.me/despairbad',
  projectRepo: 'https://github.com/zjt666666zjt/ChatGPT_Exporter',
  home: 'https://zjt666666zjt.github.io/'
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const FALLBACK_WALLPAPERS = [
  { title: 'Aurora Glass Field', css: 'radial-gradient(circle at 20% 18%, rgba(154,247,240,.22), transparent 30%), radial-gradient(circle at 78% 25%, rgba(184,255,247,.10), transparent 28%), linear-gradient(125deg, #011012, #032326 46%, #010506)' },
  { title: 'Deep Ocean Core', css: 'radial-gradient(circle at 70% 20%, rgba(184,255,247,.18), transparent 32%), radial-gradient(circle at 16% 78%, rgba(154,247,240,.12), transparent 36%), linear-gradient(135deg, #00090b, #062326 52%, #010606)' },
  { title: 'Midnight Prism', css: 'radial-gradient(circle at 45% 25%, rgba(223,253,252,.14), transparent 34%), radial-gradient(circle at 12% 42%, rgba(154,247,240,.10), transparent 34%), linear-gradient(145deg, #010507, #071c1f 48%, #02090a)' }
];


function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
}

function isNestedPage() {
  return location.pathname.includes('/Pages/');
}

function route(path) {
  return isNestedPage() ? `../${path}` : path;
}

function initNav() {
  const nav = $('#site-nav');
  const toggle = $('#menu-toggle');
  const panel = $('#mobile-panel');
  if (nav) {
    const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
  if (toggle && panel) {
    toggle.addEventListener('click', () => {
      const open = panel.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? '×' : '☰';
    });
    $$('a,button', panel).forEach((item) => item.addEventListener('click', () => {
      panel.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = '☰';
    }));
  }
}

function initMouseGlow() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let raf = 0;
  let x = innerWidth / 2;
  let y = innerHeight / 2;
  const apply = () => {
    document.documentElement.style.setProperty('--mx', `${x}px`);
    document.documentElement.style.setProperty('--my', `${y}px`);
    raf = 0;
  };
  window.addEventListener('pointermove', (event) => {
    if (document.hidden) return;
    x = event.clientX;
    y = event.clientY;
    if (!raf) raf = requestAnimationFrame(apply);
  }, { passive: true });
}

function initOrbParallax() {
  const stage = $('#orb-stage');
  if (!stage || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let raf = 0;
  let dx = 0;
  let dy = 0;
  const apply = () => {
    stage.style.setProperty('--orb-x', `${dx * 11}px`);
    stage.style.setProperty('--orb-y', `${dy * 11}px`);
    raf = 0;
  };
  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    dx = (event.clientX - rect.left) / rect.width - 0.5;
    dy = (event.clientY - rect.top) / rect.height - 0.5;
    if (!raf) raf = requestAnimationFrame(apply);
  }, { passive: true });
  stage.addEventListener('pointerleave', () => {
    dx = 0;
    dy = 0;
    if (!raf) raf = requestAnimationFrame(apply);
  });
}

function initWallpaper() {
  const layer = $('#wallpaper-layer') || $('.wallpaper-layer');
  const title = $('#wallpaper-title');
  const buttons = $$('[data-action="change-wallpaper"]');
  if (!layer) return;
  const dayStamp = new Date().toISOString().slice(0, 10);
  const randomPath = innerWidth < 680 ? 'rand_m.php' : 'rand_uhd.php';
  const dailySource = { title: 'Bing Daily UHD', url: `https://bing.img.run/uhd.php?d=${dayStamp}` };
  const fallback = FALLBACK_WALLPAPERS.map((item) => ({ ...item, fallback: true }));
  const cacheKey = 'epochtx.wallpaper.choice.v8';
  const isSafeWallpaperUrl = (u) => typeof u === 'string' && /^https:\/\/bing\.img\.run\/[a-z0-9_.-]+\.php(?:\?[a-zA-Z0-9=&_-]+)?$/.test(u);
  let saved = null;
  try {
    const parsed = JSON.parse(localStorage.getItem(cacheKey) || 'null');
    if (parsed && parsed.date === dayStamp && isSafeWallpaperUrl(parsed.url)) {
      saved = { title: String(parsed.title || 'Bing Daily UHD'), url: parsed.url };
    }
  } catch {}
  let fallbackIndex = 0;
  let requestId = 0;
  const label = (item) => {
    if (title) title.textContent = `Wallpaper · ${item?.title || 'Fallback'}`;
  };
  const cacheBust = () => `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const randomSource = () => ({
    title: innerWidth < 680 ? 'Bing Random Mobile' : 'Bing Random UHD',
    url: `https://bing.img.run/${randomPath}?t=${cacheBust()}`
  });
  const setFallback = (token) => {
    if (token !== requestId) return;
    const item = fallback[fallbackIndex % fallback.length];
    fallbackIndex += 1;
    layer.style.backgroundImage = item.css;
    label(item);
    layer.classList.remove('is-changing');
  };
  const apply = (item) => {
    if (!item) return;
    const token = ++requestId;
    layer.classList.add('is-changing');
    if (item.css && item.fallback) {
      layer.style.backgroundImage = item.css;
      label(item);
      setTimeout(() => layer.classList.remove('is-changing'), 90);
      return;
    }
    if (!isSafeWallpaperUrl(item.url)) {
      setFallback(token);
      return;
    }
    const image = new Image();
    const failTimer = setTimeout(() => setFallback(token), 8000);
    image.decoding = 'async';
    image.referrerPolicy = 'no-referrer';
    image.onload = () => {
      clearTimeout(failTimer);
      if (token !== requestId) return;
      layer.style.backgroundImage = `url("${item.url}")`;
      label(item);
      try { localStorage.setItem(cacheKey, JSON.stringify({ date: dayStamp, title: item.title, url: item.url })); } catch {}
      setTimeout(() => layer.classList.remove('is-changing'), 90);
    };
    image.onerror = () => {
      clearTimeout(failTimer);
      setFallback(token);
    };
    image.src = item.url;
  };
  const next = () => {
    apply(randomSource());
  };
  buttons.forEach((button) => button.addEventListener('click', next));
  window.EpochTXChangeWallpaper = next;
  apply(saved || dailySource);
}

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function jumpToHomeAnchor(anchor) {
  if ($('#' + anchor)) scrollToId(anchor);
  else location.href = route(`index.html#${anchor}`);
}

function initCommandPalette() {
  const backdrop = $('#palette-backdrop');
  if (!backdrop) return;
  const openBtn = $('#open-palette');
  const commands = {
    github: () => open(PROFILE.github, '_blank', 'noopener,noreferrer'),
    telegram: () => open(PROFILE.telegram, '_blank', 'noopener,noreferrer'),
    projects: () => jumpToHomeAnchor('projects'),
    wallpaper: () => window.EpochTXChangeWallpaper?.(),
    stack: () => jumpToHomeAnchor('stack'),
    labs: () => { location.href = route('tools.html'); },
    ip: () => { location.href = route('ip.html'); },
    draw: () => { location.href = route('chouqian.html'); }
  };
  const openPalette = () => {
    backdrop.classList.add('open');
    document.body.classList.add('palette-open');
    setTimeout(() => $('.command', backdrop)?.focus(), 20);
  };
  const closePalette = () => {
    backdrop.classList.remove('open');
    document.body.classList.remove('palette-open');
  };
  openBtn?.addEventListener('click', openPalette);
  document.addEventListener('keydown', (event) => {
    const isMac = navigator.platform.toUpperCase().includes('MAC');
    if ((isMac ? event.metaKey : event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      backdrop.classList.contains('open') ? closePalette() : openPalette();
    }
    if (event.key === 'Escape') closePalette();
  });
  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop) closePalette();
  });
  $$('[data-command]', backdrop).forEach((button) => button.addEventListener('click', () => {
    const action = commands[button.dataset.command];
    closePalette();
    action?.();
  }));
}

function firstCoord(...candidates) {
  for (const v of candidates) {
    if (v === null || v === undefined || v === '' || typeof v === 'boolean') continue;
    const num = Number(v);
    if (Number.isFinite(num)) return num;
  }
  return null;
}

function setMapFrame(frame, lat, lon, zoom = 0.08) {
  const safeLat = firstCoord(lat);
  const safeLon = firstCoord(lon);
  if (!frame || safeLat === null || safeLon === null) return;
  if (Math.abs(safeLat) > 90 || Math.abs(safeLon) > 180) return;
  const minLon = Math.max(-180, safeLon - zoom);
  const maxLon = Math.min(180, safeLon + zoom);
  const minLat = Math.max(-90, safeLat - zoom * 0.62);
  const maxLat = Math.min(90, safeLat + zoom * 0.62);
  frame.src = `https://www.openstreetmap.org/export/embed.html?bbox=${minLon}%2C${minLat}%2C${maxLon}%2C${maxLat}&layer=mapnik&marker=${safeLat}%2C${safeLon}`;
}

function renderRows(target, rows) {
  if (!target) return;
  const nodes = rows.map(([label, value]) => {
    const row = document.createElement('div');
    row.className = 'info-row';
    const span = document.createElement('span');
    span.textContent = String(label ?? '');
    const strong = document.createElement('strong');
    strong.textContent = String(value || '-');
    row.append(span, strong);
    return row;
  });
  target.replaceChildren(...nodes);
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 5000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function normalizeIpData(data, sourceName = '') {
  const location = data.location || {};
  const company = data.company || {};
  const asnObj = typeof data.asn === 'object' && data.asn !== null ? data.asn : {};
  const conn = data.connection || {};
  const lat = firstCoord(data.latitude, data.lat, location.latitude);
  const lon = firstCoord(data.longitude, data.lon, location.longitude);
  const countryCode = location.country_code || data.country_code || data.countryCode || '';
  const countryName = location.country || data.country_name || data.country || countryCode || '-';
  const rawAsn = asnObj.asn ?? conn.asn ?? (typeof data.asn !== 'object' ? data.asn : '');
  const asnText = rawAsn ? (/^AS\d+/i.test(String(rawAsn)) ? String(rawAsn).toUpperCase() : `AS${rawAsn}`) : '-';
  return {
    ip: data.ip || data.query || data.ipAddress || '-',
    country: countryName,
    region: location.state || data.region || data.regionName || '-',
    city: location.city || data.city || '-',
    isp: company.name || conn.isp || data.isp || data.org || asnObj.org || conn.org || '-',
    org: asnObj.org || conn.org || company.name || data.org || '-',
    asn: asnText,
    route: asnObj.route || company.network || data.network || '-',
    timezone: location.timezone || (typeof data.timezone === 'object' ? data.timezone?.id : data.timezone) || '-',
    risk: data.is_proxy || data.is_vpn || data.is_tor ? '可能存在代理特征' : '未发现明显代理风险',
    coords: lat !== null && lon !== null ? `${lat}, ${lon}` : '-',
    lat,
    lon,
    countryCode,
    source: sourceName
  };
}

async function fetchIpApiIs(target = '') {
  const q = target ? `?q=${encodeURIComponent(target)}` : '';
  const response = await fetchWithTimeout(`https://api.ipapi.is/${q}`, { cache: 'no-store' }, 5000);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = await response.json();
  if (data.error) throw new Error(data.message || 'IPAPI.IS lookup failed');
  return normalizeIpData(data, 'api.ipapi.is');
}

async function fetchIpWhoIs(target = '') {
  const url = target ? `https://ipwho.is/${encodeURIComponent(target)}` : 'https://ipwho.is/';
  const response = await fetchWithTimeout(url, { cache: 'no-store' }, 5000);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = await response.json();
  if (data.success === false || data.error) throw new Error(data.message || data.reason || 'Lookup failed');
  return normalizeIpData(data, 'ipwho.is');
}

async function fetchIpInfo(value = '') {
  const target = value.trim();
  let lastError;
  for (const fn of [fetchIpApiIs, fetchIpWhoIs]) {
    try {
      return await fn(target);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error('Lookup failed');
}

function extractIPv4(text) {
  const match = String(text || '').match(/\b(?:\d{1,3}\.){3}\d{1,3}\b/);
  return match ? match[0] : '';
}

async function fetchLocalIpFromProvidedApi(timeout = 3600) {
  const services = [
    { name: 'my.ip.cn', url: 'https://my.ip.cn/?json=true', parser: async (res) => {
      const text = await res.text();
      try {
        const json = JSON.parse(text);
        return { ip: json.ip || extractIPv4(JSON.stringify(json)), raw: json.address || json.addr || text };
      } catch {
        return { ip: extractIPv4(text), raw: text };
      }
    }},
    { name: 'ipify', url: 'https://api.ipify.org?format=json', parser: async (res) => {
      const json = await res.json();
      return { ip: json.ip, raw: 'fallback' };
    }},
    { name: 'ifconfig.me', url: 'https://ifconfig.me/ip', parser: async (res) => ({ ip: (await res.text()).trim(), raw: 'fallback' }) },
    { name: 'db-ip', url: 'https://api.db-ip.com/v2/free/self', parser: async (res) => {
      const json = await res.json();
      return { ip: json.ipAddress, raw: json.city || 'fallback' };
    }}
  ];
  let lastError;
  for (const svc of services) {
    try {
      const response = await fetchWithTimeout(svc.url, { cache: 'no-store' }, timeout);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const parsed = await svc.parser(response);
      const ip = extractIPv4(parsed.ip || '');
      if (ip) return { ip, source: svc.name, raw: parsed.raw || '' };
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error('Local IP service failed');
}

function initIpLookup() {
  const form = $('#ip-form');
  if (!form) return;
  const input = $('#ip-input');
  const status = $('#ip-status');
  const localResult = $('#local-ip-result');
  const exitResult = $('#exit-ip-result');
  const queryResult = $('#query-ip-result');
  const localMap = $('#local-map');
  const exitMap = $('#exit-map');
  const queryMap = $('#query-map');
  const localNote = $('#local-map-note');
  const renderIp = (target, data, extra = []) => renderRows(target, [
    ['IP', data.ip],
    ['国家 / 地区', data.country],
    ['省州', data.region],
    ['城市', data.city],
    ['ISP', data.isp],
    ['组织', data.org],
    ['ASN', data.asn],
    ['路由', data.route],
    ['时区', data.timezone],
    ['风险', data.risk],
    ['坐标', data.coords],
    ...extra
  ]);
  const loadLocal = async () => {
    renderRows(localResult, [['状态', '正在调用本地 IP 接口']]);
    try {
      const local = await fetchLocalIpFromProvidedApi();
      status.textContent = `本地 IP 接口返回：${local.ip}`;
      try {
        const data = await fetchIpInfo(local.ip);
        renderIp(localResult, data, [['接口', local.source], ['原始返回', local.raw]]);
        setMapFrame(localMap, data.lat, data.lon);
        if (localNote) localNote.textContent = `本地 / 直连 IP：${local.ip}，数据来自 ${local.source}，地图已按接口返回的公网地址定位。`;
      } catch {
        renderRows(localResult, [['本地 IP', local.ip], ['接口', local.source], ['原始返回', local.raw], ['说明', '接口已返回 IP，但详情接口暂时不可用']]);
        if (localNote) localNote.textContent = `本地 / 直连 IP：${local.ip}，详情接口暂时不可用。`;
      }
    } catch (error) {
      renderRows(localResult, [['状态', '本地 IP 接口不可用'], ['说明', error?.message || '网络请求失败']]);
      if (localNote) localNote.textContent = '本地 IP 接口请求失败，请检查网络分流或接口可用性。';
    }
  };
  const loadExit = async () => {
    status.textContent = '正在识别出口公网 IP...';
    try {
      const data = await fetchIpInfo('');
      renderIp(exitResult, data, [['接口', data.source || 'api.ipapi.is / ipwho.is']]);
      setMapFrame(exitMap, data.lat, data.lon);
      setMapFrame(queryMap, data.lat, data.lon);
      status.textContent = 'IP 信息已更新。你也可以输入 IP / 域名继续查询。';
    } catch (error) {
      status.textContent = `出口 IP 查询失败：${error?.message || '网络不可用'}`;
    }
  };
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const target = input.value.trim();
    status.textContent = target ? `正在查询 ${target}...` : '正在刷新当前出口 IP...';
    renderRows(queryResult, [['状态', '查询中']]);
    try {
      const data = await fetchIpInfo(target);
      renderIp(queryResult, data, [['接口', data.source || 'api.ipapi.is / ipwho.is']]);
      setMapFrame(queryMap, data.lat, data.lon);
      status.textContent = target ? '自定义查询完成，右侧查询地图已更新。' : '当前出口 IP 已刷新。';
      if (!target) {
        renderIp(exitResult, data, [['接口', data.source || 'api.ipapi.is / ipwho.is']]);
        setMapFrame(exitMap, data.lat, data.lon);
      }
    } catch (error) {
      status.textContent = `查询失败：${error?.message || '网络不可用'}`;
      renderRows(queryResult, [['状态', '查询失败'], ['说明', error?.message || '网络不可用']]);
    }
  });
  $('#refresh-ip')?.addEventListener('click', () => {
    loadLocal();
    loadExit();
  });
  $('#clear-ip')?.addEventListener('click', () => {
    input.value = '';
    renderRows(queryResult, [['状态', '等待查询']]);
  });
  loadLocal();
  loadExit();
}

function weightedPick(items) {
  const valid = items.filter((item) => item && Number.isFinite(item.weight) && item.weight > 0);
  if (!valid.length) return '';
  const total = valid.reduce((sum, item) => sum + item.weight, 0);
  let point = Math.random() * total;
  for (const item of valid) {
    point -= item.weight;
    if (point < 0) return item.name;
  }
  return valid[valid.length - 1]?.name || '';
}

function initDrawTool() {
  const root = $('#draw-tool');
  if (!root) return;
  const tabs = $$('.draw-tab', root);
  const modes = $$('.draw-mode', root);
  const output = $('#draw-output');
  const historyBox = $('#draw-history');
  const countEl = $('#draw-count');
  const uniqueEl = $('#draw-unique');
  const storeKey = 'epochtx.draw.history.v2';
  let history = [];
  let rollingTimer = 0;
  try {
    const parsed = JSON.parse(localStorage.getItem(storeKey) || '[]');
    if (Array.isArray(parsed)) {
      history = parsed.filter((item) => typeof item === 'string' && item.trim()).slice(0, 30);
    }
  } catch {}
  const saveHistory = () => {
    history = history.slice(0, 30);
    try { localStorage.setItem(storeKey, JSON.stringify(history)); } catch {}
  };
  const renderHistory = () => {
    if (!historyBox) return;
    if (!history.length) {
      const emptyTag = document.createElement('span');
      emptyTag.className = 'tag';
      emptyTag.textContent = '暂无历史';
      historyBox.replaceChildren(emptyTag);
    } else {
      historyBox.replaceChildren(...history.slice(0, 12).map((item) => {
        const tag = document.createElement('span');
        tag.className = 'tag';
        tag.textContent = item;
        return tag;
      }));
    }
    if (countEl) countEl.textContent = String(history.length);
    if (uniqueEl) uniqueEl.textContent = String(new Set(history).size);
  };
  const setMode = (mode) => {
    tabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.mode === mode));
    modes.forEach((panel) => panel.classList.toggle('active', panel.dataset.mode === mode));
  };
  tabs.forEach((tab) => tab.addEventListener('click', () => setMode(tab.dataset.mode)));
  const splitList = (value) => value.split(/\n|,|，|、/).map((item) => item.trim()).filter(Boolean);
  const choose = () => {
    const mode = $('.draw-tab.active', root)?.dataset.mode || 'list';
    if (mode === 'number') {
      const rawMin = String($('#num-min')?.value ?? '').trim();
      const rawMax = String($('#num-max')?.value ?? '').trim();
      const parsedMin = rawMin === '' ? 1 : Number(rawMin);
      const parsedMax = rawMax === '' ? 100 : Number(rawMax);
      const a = Number.isFinite(parsedMin) ? Math.trunc(parsedMin) : 1;
      const b = Number.isFinite(parsedMax) ? Math.trunc(parsedMax) : 100;
      const start = Math.min(a, b);
      const end = Math.max(a, b);
      const span = end - start + 1;
      if (!Number.isFinite(span) || span <= 1) return String(start);
      return String(Math.floor(Math.random() * span) + start);
    }
    if (mode === 'yesno') {
      const opts = ['是', '否', '再想想'];
      return opts[Math.floor(Math.random() * opts.length)];
    }
    if (mode === 'weight') {
      const lines = String($('#weight-items')?.value || '').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
      const rawLines = lines.length === 1 && /,|，|、/.test(lines[0]) ? splitList(lines[0]) : lines;
      const parsed = rawLines.map((line) => {
        let name = line;
        let weight = 1;
        const pipeIdx = line.lastIndexOf('|');
        if (pipeIdx !== -1) {
          name = line.slice(0, pipeIdx).trim();
          const rawW = line.slice(pipeIdx + 1).trim();
          if (rawW !== '') {
            const num = Number(rawW);
            if (Number.isFinite(num)) {
              if (num <= 0) return null;
              weight = num;
            }
          }
        } else {
          const colonMatch = line.match(/^(.*?)\s*[：:]\s*([+-]?\d+(?:\.\d+)?)$/);
          if (colonMatch) {
            name = colonMatch[1].trim();
            const num = Number(colonMatch[2]);
            if (!Number.isFinite(num) || num <= 0) return null;
            weight = num;
          }
        }
        return name ? { name, weight } : null;
      }).filter(Boolean);
      const pool = parsed.length ? parsed : [{ name: '选项 A', weight: 1 }, { name: '选项 B', weight: 1 }];
      return weightedPick(pool);
    }
    let items = splitList($('#draw-items').value);
    if ($('#dedupe-items').checked) items = Array.from(new Set(items));
    if (!items.length) return '';
    return items[Math.floor(Math.random() * items.length)];
  };
  const spin = () => {
    clearInterval(rollingTimer);
    let tick = 0;
    output.classList.add('rolling');
    rollingTimer = setInterval(() => {
      output.textContent = choose() || '先写选项';
      tick += 1;
      if (tick >= 26) {
        clearInterval(rollingTimer);
        const result = choose();
        output.classList.remove('rolling');
        output.textContent = result || '先写选项';
        if (result) {
          history.unshift(result);
          saveHistory();
          renderHistory();
        }
      }
    }, 42);
  };
  $('#draw-start')?.addEventListener('click', spin);
  $('#draw-reset')?.addEventListener('click', () => {
    clearInterval(rollingTimer);
    output.classList.remove('rolling');
    output.textContent = '准备开始';
  });
  $('#draw-copy')?.addEventListener('click', async () => {
    const textToCopy = history[0] || '';
    if (!textToCopy) return;
    try {
      await navigator.clipboard.writeText(textToCopy);
      output.textContent = '已复制';
      setTimeout(() => { if (output.textContent === '已复制') output.textContent = textToCopy; }, 700);
    } catch {
      output.textContent = '复制失败';
    }
  });
  $('#history-clear')?.addEventListener('click', () => {
    history = [];
    saveHistory();
    renderHistory();
  });
  $$('.sample-btn', root).forEach((button) => button.addEventListener('click', () => {
    const target = $('#draw-items');
    target.value = button.dataset.sample.split('|').join('\n');
  }));
  renderHistory();
}


function initCodeWindow() {
  const stage = $('#code-stage');
  const panel = $('#code-window');
  if (!stage || !panel) return;
  const tabs = $$('.code-tab-btn', stage);
  const panes = $$('.code-pane', stage);
  const copyBtn = $('#code-copy');
  const selectTab = (key) => {
    tabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.codeTab === key));
    panes.forEach((pane) => pane.classList.toggle('active', pane.dataset.codePane === key));
  };
  tabs.forEach((tab) => tab.addEventListener('click', () => selectTab(tab.dataset.codeTab)));
  const paneText = () => {
    const active = $('.code-pane.active', stage);
    return active ? active.innerText.replace(/\n{2,}/g, '\n').trim() : '';
  };
  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(paneText());
      const old = copyBtn.textContent;
      copyBtn.textContent = '已复制';
      setTimeout(() => { copyBtn.textContent = old || '复制'; }, 900);
    } catch {}
  });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let raf = 0;
    let rx = 0;
    let ry = 0;
    const resetTilt = () => {
      rx = 0;
      ry = 0;
      panel.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
      panel.classList.remove('is-tilting');
    };
    const apply = () => {
      panel.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      panel.classList.add('is-tilting');
      raf = 0;
    };
    stage.addEventListener('pointermove', (event) => {
      if (event.target instanceof Element && event.target.closest('.code-window-head')) {
        resetTilt();
        return;
      }
      const rect = stage.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      rx = py * -5;
      ry = px * 7;
      if (!raf) raf = requestAnimationFrame(apply);
    }, { passive: true });
    stage.addEventListener('pointerleave', resetTilt);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const boot = [
    initNav,
    initMouseGlow,
    initOrbParallax,
    initWallpaper,
    initCommandPalette,
    initCodeWindow,
    initIpLookup,
    initDrawTool
  ];
  boot.forEach((fn) => {
    try {
      fn();
    } catch (error) {
      console.error('[EpochTX]', fn.name, error);
    }
  });
});
