const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const tr = (text) => (typeof window.toolText === 'function' ? window.toolText(text) : String(text));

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

function isIPv4(value) {
  const parts = String(value || '').trim().split('.');
  if (parts.length !== 4) return false;
  return parts.every((part) => /^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/.test(part));
}

function isIPv6(value) {
  const str = String(value || '').trim();
  if (!str.includes(':') || /[^0-9a-fA-F:.]/.test(str)) return false;
  if ((str.match(/::/g) || []).length > 1) return false;
  if (/^:(?!:)|(?<!:):$/.test(str)) return false;
  const [left, right] = str.split('::');
  const leftGroups = left ? left.split(':') : [];
  const rightGroups = right ? right.split(':') : [];
  const allGroups = [...leftGroups, ...rightGroups];
  let extra = 0;
  for (let i = 0; i < allGroups.length; i += 1) {
    const g = allGroups[i];
    if (i === allGroups.length - 1 && g.includes('.')) {
      if (!isIPv4(g)) return false;
      extra = 1;
    } else if (!/^[0-9a-fA-F]{1,4}$/.test(g)) {
      return false;
    }
  }
  const totalGroups = allGroups.length + extra;
  return str.includes('::') ? totalGroups < 8 : totalGroups === 8;
}

function isIpAddress(value) {
  return isIPv4(value) || isIPv6(value);
}

function extractIp(text) {
  const str = String(text || '').trim();
  if (isIpAddress(str)) return str;
  const v4Matches = str.match(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g) || [];
  for (const candidate of v4Matches) {
    if (isIPv4(candidate)) return candidate;
  }
  const v6Matches = str.match(/(?:[0-9a-fA-F]{0,4}:){2,7}[0-9a-fA-F]{0,4}/g) || [];
  for (const candidate of v6Matches) {
    if (isIPv6(candidate)) return candidate;
  }
  return '';
}

function parseQueryTarget(rawInput) {
  let text = String(rawInput || '').trim();
  if (!text) return { kind: 'self', host: '' };
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(text)) {
    try {
      const parsed = new URL(text);
      text = parsed.hostname.replace(/^\[|\]$/g, '');
    } catch {
      return { kind: 'invalid', host: text };
    }
  } else if (text.startsWith('[')) {
    const end = text.indexOf(']');
    if (end > 1) text = text.slice(1, end);
  } else if ((text.match(/:/g) || []).length === 1) {
    const [maybeHost, maybePort] = text.split(':');
    if (/^\d{1,5}$/.test(maybePort)) text = maybeHost;
  }
  text = text.replace(/\/.*$/, '').replace(/\.$/, '').trim();
  if (isIpAddress(text)) return { kind: 'ip', host: text };
  if (/^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(text)) {
    return { kind: 'domain', host: text.toLowerCase() };
  }
  return { kind: 'invalid', host: text };
}

async function resolveDomainToIp(domain) {
  const endpoints = [
    (type) => `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=${type}`,
    (type) => `https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=${type}`
  ];
  for (const buildUrl of endpoints) {
    for (const recordType of ['A', 'AAAA']) {
      try {
        const res = await fetchWithTimeout(buildUrl(recordType), {
          cache: 'no-store',
          headers: { Accept: 'application/dns-json' }
        }, 4000);
        if (!res.ok) continue;
        const json = await res.json();
        const answers = Array.isArray(json.Answer) ? json.Answer : [];
        const match = answers.find((ans) => (ans.type === 1 || ans.type === 28) && isIpAddress(ans.data));
        if (match) return match.data.trim();
      } catch {
        /* Try next DoH resolver or record type. */
      }
    }
  }
  throw new Error('域名解析失败');
}

function formatAsn(rawAsn) {
  if (rawAsn === null || rawAsn === undefined || rawAsn === '') return '-';
  const str = String(rawAsn).trim();
  if (!str) return '-';
  return /^AS\d+/i.test(str) ? str.toUpperCase() : `AS${str}`;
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
  const hasProxyFlag = Boolean(data.is_proxy || data.is_vpn || data.is_tor || data.security?.proxy || data.security?.vpn || data.security?.tor);
  return {
    ip: data.ip || data.query || data.ipAddress || '-',
    country: countryName,
    region: location.state || data.region || data.regionName || '-',
    city: location.city || data.city || '-',
    isp: company.name || conn.isp || data.isp || data.org || asnObj.org || conn.org || '-',
    org: asnObj.org || conn.org || company.name || data.org || '-',
    asn: formatAsn(rawAsn),
    route: asnObj.route || company.network || data.network || '-',
    timezone: location.timezone || (typeof data.timezone === 'object' ? data.timezone?.id : data.timezone) || '-',
    risk: hasProxyFlag ? '可能存在代理特征' : '未发现明显代理风险',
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
  if (data.error) throw new Error(data.message || data.error || 'IPAPI.IS lookup failed');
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

async function fetchIpApiCo(target = '') {
  const url = target ? `https://ipapi.co/${encodeURIComponent(target)}/json/` : 'https://ipapi.co/json/';
  const response = await fetchWithTimeout(url, { cache: 'no-store' }, 5000);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = await response.json();
  if (data.error) throw new Error(data.reason || 'ipapi.co lookup failed');
  return normalizeIpData(data, 'ipapi.co');
}

const ipInfoCache = new Map();
const IP_CACHE_TTL_MS = 30000;

async function fetchIpInfo(value = '', { bypassCache = false } = {}) {
  const parsed = parseQueryTarget(value);
  if (parsed.kind === 'invalid') throw new Error('输入的 IP 或域名格式无效');
  let targetIp = parsed.host;
  let resolvedDomain = '';
  if (parsed.kind === 'domain') {
    resolvedDomain = parsed.host;
    targetIp = await resolveDomainToIp(parsed.host);
  }
  const cacheKey = targetIp || '__self__';
  if (!bypassCache) {
    const cached = ipInfoCache.get(cacheKey);
    if (cached && Date.now() - cached.ts < IP_CACHE_TTL_MS) {
      const result = await cached.promise;
      return resolvedDomain ? { ...result, resolvedDomain } : result;
    }
  }
  const lookupPromise = (async () => {
    let lastError;
    for (const fn of [fetchIpApiIs, fetchIpWhoIs, fetchIpApiCo]) {
      try {
        const result = await fn(targetIp);
        if (result.ip && result.ip !== '-') {
          ipInfoCache.set(result.ip, { ts: Date.now(), promise: Promise.resolve(result) });
        }
        return result;
      } catch (error) {
        lastError = error;
      }
    }
    ipInfoCache.delete(cacheKey);
    throw lastError || new Error('Lookup failed');
  })();
  ipInfoCache.set(cacheKey, { ts: Date.now(), promise: lookupPromise });
  const data = await lookupPromise;
  return resolvedDomain ? { ...data, resolvedDomain } : data;
}

async function fetchLocalIpFromProvidedApi(timeout = 3600) {
  const services = [
    { name: 'my.ip.cn', url: 'https://my.ip.cn/?json=true', parser: async (res) => {
      const text = await res.text();
      try {
        const json = JSON.parse(text);
        return { ip: json.ip || extractIp(JSON.stringify(json)), raw: json.address || json.addr || text };
      } catch {
        return { ip: extractIp(text), raw: text };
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
      const ip = extractIp(parsed.ip || '');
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
  const queryDetails = document.querySelector('.query-details');
  let localReqId = 0;
  let exitReqId = 0;
  let queryReqId = 0;
  let pendingQueryCoords = null;

  const renderIp = (target, data, extra = []) => {
    const domainRow = data.resolvedDomain ? [['解析域名', data.resolvedDomain]] : [];
    renderRows(target, [
      ...domainRow,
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
  };

  queryDetails?.addEventListener('toggle', () => {
    if (queryDetails.open && pendingQueryCoords) {
      setMapFrame(queryMap, pendingQueryCoords.lat, pendingQueryCoords.lon);
      pendingQueryCoords = null;
    }
  });

  const loadLocal = async ({ bypassCache = false } = {}) => {
    const token = ++localReqId;
    renderRows(localResult, [['状态', '正在调用本地 IP 接口']]);
    try {
      const local = await fetchLocalIpFromProvidedApi();
      if (token !== localReqId) return;
      status.textContent = `本地 IP 接口返回：${local.ip}`;
      try {
        const data = await fetchIpInfo(local.ip, { bypassCache });
        if (token !== localReqId) return;
        renderIp(localResult, data, [['接口', `${local.source} / ${data.source || '-'}`], ['原始返回', local.raw]]);
        setMapFrame(localMap, data.lat, data.lon);
        if (localNote) localNote.textContent = `本地 / 直连 IP：${local.ip}，数据来自 ${local.source}，地图已按接口返回的公网地址定位。`;
      } catch {
        if (token !== localReqId) return;
        renderRows(localResult, [['本地 IP', local.ip], ['接口', local.source], ['原始返回', local.raw], ['说明', '接口已返回 IP，但详情接口暂时不可用']]);
        if (localNote) localNote.textContent = `本地 / 直连 IP：${local.ip}，详情接口暂时不可用。`;
      }
    } catch (error) {
      if (token !== localReqId) return;
      renderRows(localResult, [['状态', '本地 IP 接口不可用'], ['说明', error?.message || '网络请求失败']]);
      if (localNote) localNote.textContent = '本地 IP 接口请求失败，请检查网络分流或接口可用性。';
    }
  };

  const loadExit = async ({ bypassCache = false } = {}) => {
    const token = ++exitReqId;
    status.textContent = '正在识别出口公网 IP...';
    try {
      const data = await fetchIpInfo('', { bypassCache });
      if (token !== exitReqId) return;
      renderIp(exitResult, data, [['接口', data.source || 'api.ipapi.is / ipwho.is']]);
      setMapFrame(exitMap, data.lat, data.lon);
      if (queryDetails?.open) {
        setMapFrame(queryMap, data.lat, data.lon);
      } else {
        pendingQueryCoords = { lat: data.lat, lon: data.lon };
      }
      status.textContent = 'IP 信息已更新。你也可以输入 IP / 域名继续查询。';
    } catch (error) {
      if (token !== exitReqId) return;
      status.textContent = `出口 IP 查询失败：${error?.message || '网络不可用'}`;
    }
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const token = ++queryReqId;
    queryDetails?.setAttribute('open', '');
    pendingQueryCoords = null;
    const target = input.value.trim();
    status.textContent = target ? `正在查询 ${target}...` : '正在刷新当前出口 IP...';
    renderRows(queryResult, [['状态', '查询中']]);
    try {
      const data = await fetchIpInfo(target, { bypassCache: !target });
      if (token !== queryReqId) return;
      const sourceLabel = data.source || 'api.ipapi.is / ipwho.is';
      renderIp(queryResult, data, [['接口', sourceLabel]]);
      setMapFrame(queryMap, data.lat, data.lon);
      status.textContent = target ? '自定义查询完成，右侧查询地图已更新。' : '当前出口 IP 已刷新。';
      if (!target) {
        renderIp(exitResult, data, [['接口', sourceLabel]]);
        setMapFrame(exitMap, data.lat, data.lon);
      }
    } catch (error) {
      if (token !== queryReqId) return;
      status.textContent = `查询失败：${error?.message || '网络不可用'}`;
      renderRows(queryResult, [['状态', '查询失败'], ['说明', error?.message || '网络不可用']]);
    }
  });

  $('#refresh-ip')?.addEventListener('click', () => {
    ipInfoCache.clear();
    loadLocal({ bypassCache: true });
    loadExit({ bypassCache: true });
  });

  $('#clear-ip')?.addEventListener('click', () => {
    queryReqId += 1;
    input.value = '';
    renderRows(queryResult, [['状态', '等待查询']]);
  });

  loadLocal();
  loadExit();
}

function parseWeightLine(line) {
  const trimmed = String(line || '').trim();
  if (!trimmed) return null;
  let name = trimmed;
  let weight = 1;
  const pipeIdx = trimmed.lastIndexOf('|');
  if (pipeIdx !== -1) {
    name = trimmed.slice(0, pipeIdx).trim();
    const rawW = trimmed.slice(pipeIdx + 1).trim();
    if (rawW !== '') {
      const num = Number(rawW);
      if (Number.isFinite(num)) {
        if (num <= 0) return null;
        weight = num;
      }
    }
  } else {
    const colonMatch = trimmed.match(/^(.*?)\s*[：:]\s*([+-]?\d+(?:\.\d+)?)$/);
    if (colonMatch) {
      name = colonMatch[1].trim();
      const num = Number(colonMatch[2]);
      if (!Number.isFinite(num) || num <= 0) return null;
      weight = num;
    }
  }
  return name ? { name, weight } : null;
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

function pickNumberInRange(minVal, maxVal) {
  const rawMin = String(minVal ?? '').trim();
  const rawMax = String(maxVal ?? '').trim();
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

function initDrawTool() {
  const root = $('#draw-tool');
  if (!root) return;
  const tabs = $$('.draw-tab', root);
  const modes = $$('.draw-mode', root);
  const output = $('#draw-output');
  output.textContent = tr(output.textContent);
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
  let lastResult = history[0] || '';

  const saveHistory = () => {
    history = history.slice(0, 30);
    try { localStorage.setItem(storeKey, JSON.stringify(history)); } catch {}
  };

  const renderHistory = () => {
    if (!historyBox) return;
    if (!history.length) {
      const emptyTag = document.createElement('span');
      emptyTag.className = 'tag';
      emptyTag.textContent = tr('暂无历史');
      historyBox.replaceChildren(emptyTag);
    } else {
      const tags = history.slice(0, 12).map((item) => {
        const tag = document.createElement('span');
        tag.className = 'tag';
        tag.textContent = item;
        return tag;
      });
      historyBox.replaceChildren(...tags);
    }
    if (countEl) countEl.textContent = String(history.length);
    if (uniqueEl) uniqueEl.textContent = String(new Set(history).size);
  };

  const setMode = (mode) => {
    tabs.forEach((tab) => {
      const selected = tab.dataset.mode === mode;
      tab.classList.toggle('active', selected);
      tab.setAttribute('aria-selected', String(selected));
    });
    modes.forEach((panel) => panel.classList.toggle('active', panel.dataset.mode === mode));
  };
  tabs.forEach((tab) => tab.addEventListener('click', () => setMode(tab.dataset.mode)));

  const splitList = (value) => value.split(/\n|,|，|、/).map((item) => item.trim()).filter(Boolean);
  const splitWeightLines = (value) => {
    const lines = String(value || '').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
    if (lines.length === 1 && /,|，|、/.test(lines[0])) return splitList(lines[0]);
    return lines;
  };

  const choose = () => {
    const mode = $('.draw-tab.active', root)?.dataset.mode || 'list';
    if (mode === 'number') {
      return pickNumberInRange($('#num-min')?.value, $('#num-max')?.value);
    }
    if (mode === 'yesno') {
      const options = [tr('是'), tr('否'), tr('再想想')];
      return options[Math.floor(Math.random() * options.length)];
    }
    if (mode === 'weight') {
      const parsed = splitWeightLines($('#weight-items')?.value).map(parseWeightLine).filter(Boolean);
      const pool = parsed.length ? parsed : [{ name: tr('选项 A'), weight: 1 }, { name: tr('选项 B'), weight: 1 }];
      return weightedPick(pool);
    }
    let items = splitList($('#draw-items')?.value || '');
    if ($('#dedupe-items')?.checked) items = Array.from(new Set(items));
    if (!items.length) return '';
    return items[Math.floor(Math.random() * items.length)];
  };

  const spin = () => {
    clearInterval(rollingTimer);
    let tick = 0;
    output.classList.add('rolling');
    rollingTimer = setInterval(() => {
      output.textContent = choose() || tr('先写选项');
      tick += 1;
      if (tick >= 26) {
        clearInterval(rollingTimer);
        const rawChoice = choose();
        const emptyPrompt = tr('先写选项');
        output.classList.remove('rolling');
        output.textContent = rawChoice || emptyPrompt;
        if (rawChoice) {
          lastResult = rawChoice;
          history.unshift(rawChoice);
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
    lastResult = '';
    output.textContent = tr('准备开始');
  });
  $('#draw-copy')?.addEventListener('click', async () => {
    const textToCopy = lastResult || history[0] || '';
    if (!textToCopy) {
      output.textContent = tr('暂无可复制的结果');
      setTimeout(() => {
        if (output.textContent === tr('暂无可复制的结果')) output.textContent = tr('准备开始');
      }, 900);
      return;
    }
    try {
      await navigator.clipboard.writeText(textToCopy);
      output.textContent = tr('已复制');
      setTimeout(() => { if (output.textContent === tr('已复制')) output.textContent = textToCopy; }, 700);
    } catch {
      output.textContent = tr('复制失败');
    }
  });
  $('#history-clear')?.addEventListener('click', () => {
    history = [];
    lastResult = '';
    saveHistory();
    renderHistory();
  });
  $$('.sample-btn', root).forEach((button) => button.addEventListener('click', () => {
    const target = $('#draw-items');
    if (target && button.dataset.sample) target.value = button.dataset.sample.split('|').join('\n');
  }));
  document.addEventListener('site:language', () => {
    const dict = window.TOOL_TRANSLATIONS || {};
    const key = Object.keys(dict).find((k) => output.textContent === k || output.textContent === dict[k]);
    if (key) output.textContent = tr(key);
    renderHistory();
  });
  renderHistory();
}

document.addEventListener('DOMContentLoaded', () => {
  initIpLookup();
  initDrawTool();
});
