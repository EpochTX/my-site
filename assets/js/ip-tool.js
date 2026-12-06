(() => {
  'use strict';

  const TIMEOUT_GEO_MS = 6500;
  const TIMEOUT_LOCAL_MS = 4000;
  const MAP_DELTA_LON = 0.08;
  const MAP_DELTA_LAT = 0.05;
  const rateLimitedProviders = new Set();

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
        toast(successMsg || t('actions.copied'), 'success');
        return true;
      }
    } catch (_) {
      // Fall through to failure toast
    }
    toast(failMsg || t('actions.copyFailed'), 'danger');
    return false;
  }

  function createIcon(name, size = 16) {
    if (window.EpochIcons && typeof window.EpochIcons.create === 'function') {
      return window.EpochIcons.create(name, { size });
    }
    return null;
  }

  function createToolError(code, detail = '') {
    const err = new Error(detail || code);
    err.code = code;
    err.detail = detail;
    return err;
  }

  function formatErrorReason(err) {
    if (!err) return t('ip.error.networkUnavailable');
    switch (err.code) {
      case 'TIMEOUT':
        return t('ip.error.timeout');
      case 'DNS_FAILED':
        return t('ip.error.dnsFailed');
      case 'INVALID_TARGET':
        return t('ip.error.invalidTarget');
      case 'LOCAL_UNAVAILABLE':
        return t('ip.error.localUnavailable');
      default:
        return err.detail || err.message || t('ip.error.networkUnavailable');
    }
  }

  function toFiniteNumber(value) {
    if (value === null || value === undefined || value === '' || typeof value === 'boolean') {
      return NaN;
    }
    const n = Number(value);
    return Number.isFinite(n) ? n : NaN;
  }

  function hasValidCoords(lat, lon) {
    return (
      Number.isFinite(lat) &&
      Number.isFinite(lon) &&
      lat >= -90 &&
      lat <= 90 &&
      lon >= -180 &&
      lon <= 180
    );
  }

  function isValidIPv4(value) {
    if (typeof value !== 'string') return false;
    const match = value.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
    if (!match) return false;
    for (let i = 1; i <= 4; i += 1) {
      const part = match[i];
      if (part.length > 1 && part.startsWith('0')) return false;
      const num = Number(part);
      if (num < 0 || num > 255) return false;
    }
    return true;
  }

  function isValidIPv6(value) {
    if (typeof value !== 'string' || value.length < 2 || value.length > 45) return false;
    if (!value.includes(':') || !/^[0-9a-fA-F:.]+$/.test(value)) return false;

    const doubleColonParts = value.split('::');
    if (doubleColonParts.length > 2) return false;

    const expandSide = (side) => {
      if (!side) return [];
      return side.split(':');
    };

    const left = expandSide(doubleColonParts[0]);
    const right = doubleColonParts.length === 2 ? expandSide(doubleColonParts[1]) : [];

    // Check optional embedded IPv4 tail (e.g. ::ffff:192.0.2.128)
    let ipv4TailGroups = 0;
    const targetSide = doubleColonParts.length === 2 ? right : left;
    if (targetSide.length > 0 && targetSide[targetSide.length - 1].includes('.')) {
      const tail = targetSide.pop();
      if (!isValidIPv4(tail)) return false;
      ipv4TailGroups = 2;
    }

    const hexPattern = /^[0-9a-fA-F]{1,4}$/;
    for (const group of left) {
      if (!hexPattern.test(group)) return false;
    }
    for (const group of right) {
      if (!hexPattern.test(group)) return false;
    }

    const totalGroups = left.length + right.length + ipv4TailGroups;
    if (doubleColonParts.length === 2) {
      return totalGroups < 8;
    }
    return totalGroups === 8;
  }

  function detectIpVersion(ip) {
    if (isValidIPv4(ip)) return 'IPv4';
    if (isValidIPv6(ip)) return 'IPv6';
    return '';
  }

  function extractIpAddress(text) {
    const raw = String(text || '').trim();
    if (!raw) return '';
    if (isValidIPv4(raw) || isValidIPv6(raw)) return raw;

    const ipv4Matches = raw.match(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g) || [];
    for (const candidate of ipv4Matches) {
      if (isValidIPv4(candidate)) return candidate;
    }

    const ipv6Matches = raw.match(/[0-9a-fA-F:.]{2,45}/g) || [];
    for (const candidate of ipv6Matches) {
      if ((candidate.match(/:/g) || []).length >= 2 && isValidIPv6(candidate)) {
        return candidate;
      }
    }
    return '';
  }

  function isValidDomain(value) {
    if (typeof value !== 'string') return false;
    const domain = value.toLowerCase();
    if (domain.length < 3 || domain.length > 253) return false;
    if (!domain.includes('.') || domain.startsWith('.') || domain.endsWith('.')) return false;
    const labels = domain.split('.');
    if (labels.length < 2) return false;
    const labelRe = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
    for (const label of labels) {
      if (!labelRe.test(label)) return false;
    }
    const tld = labels[labels.length - 1];
    return /^(?:[a-z]{2,63}|xn--[a-z0-9-]{2,59})$/.test(tld);
  }

  function parseTarget(rawInput) {
    const trimmed = String(rawInput || '').trim();
    if (!trimmed) return { kind: 'empty', value: '' };

    // Strip optional URL scheme, auth, path, query, hash, and port
    let candidate = trimmed
      .replace(/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//, '')
      .replace(/^\/\//, '');
    candidate = candidate.split(/[/?#]/)[0];
    if (candidate.includes('@')) {
      candidate = candidate.slice(candidate.lastIndexOf('@') + 1);
    }

    if (candidate.startsWith('[')) {
      const closing = candidate.indexOf(']');
      if (closing > 1) {
        candidate = candidate.slice(1, closing);
      }
    } else if (!isValidIPv6(candidate)) {
      const colonIdx = candidate.indexOf(':');
      if (colonIdx > 0 && candidate.indexOf(':', colonIdx + 1) === -1) {
        const maybePort = candidate.slice(colonIdx + 1);
        if (/^\d{1,5}$/.test(maybePort)) {
          candidate = candidate.slice(0, colonIdx);
        }
      }
    }

    candidate = candidate.trim().replace(/\.$/, '');

    if (isValidIPv4(candidate)) {
      return { kind: 'ip', version: 'IPv4', value: candidate };
    }
    if (isValidIPv6(candidate)) {
      return { kind: 'ip', version: 'IPv6', value: candidate };
    }

    const lower = candidate.toLowerCase();
    if (isValidDomain(lower)) {
      return { kind: 'domain', value: lower };
    }

    return { kind: 'invalid', value: trimmed };
  }

  async function fetchWithTimeout(url, options = {}, timeoutMs = TIMEOUT_GEO_MS) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(url, {
        cache: 'no-store',
        ...options,
        signal: controller.signal
      });
      return response;
    } catch (error) {
      if (error && error.name === 'AbortError') {
        throw createToolError('TIMEOUT');
      }
      throw createToolError('NETWORK', error && error.message ? error.message : '');
    } finally {
      window.clearTimeout(timer);
    }
  }

  async function queryCloudflareDoH(domain, recordType) {
    const url =
      `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=${recordType}`;
    const response = await fetchWithTimeout(
      url,
      { headers: { Accept: 'application/dns-json' } },
      TIMEOUT_GEO_MS
    );
    if (!response.ok) {
      throw createToolError('HTTP', `DoH HTTP ${response.status}`);
    }
    const data = await response.json();
    if (!data || data.Status !== 0 || !Array.isArray(data.Answer)) {
      return [];
    }
    const expectedType = recordType === 'A' ? 1 : 28;
    const validator = recordType === 'A' ? isValidIPv4 : isValidIPv6;
    const results = [];
    for (const answer of data.Answer) {
      if (Number(answer.type) === expectedType && typeof answer.data === 'string') {
        const ip = answer.data.trim();
        if (validator(ip) && !results.includes(ip)) {
          results.push(ip);
        }
      }
    }
    return results;
  }

  async function resolveDomainViaDoH(domain) {
    let lastError = null;
    try {
      const ipv4s = await queryCloudflareDoH(domain, 'A');
      if (ipv4s.length > 0) {
        return { ip: ipv4s[0], allIps: ipv4s, recordType: 'A' };
      }
    } catch (error) {
      lastError = error;
    }

    try {
      const ipv6s = await queryCloudflareDoH(domain, 'AAAA');
      if (ipv6s.length > 0) {
        return { ip: ipv6s[0], allIps: ipv6s, recordType: 'AAAA' };
      }
    } catch (error) {
      lastError = error;
    }

    if (lastError && lastError.code === 'TIMEOUT') {
      throw lastError;
    }
    throw createToolError('DNS_FAILED');
  }

  function parseAsnField(asnValue) {
    if (asnValue === null || asnValue === undefined || asnValue === '') {
      return { asn: '', org: '', route: '' };
    }
    if (typeof asnValue === 'number' && Number.isFinite(asnValue)) {
      return { asn: `AS${asnValue}`, org: '', route: '' };
    }
    if (typeof asnValue === 'string') {
      const cleaned = asnValue.trim();
      const match = cleaned.match(/^(AS\d+)\s*(.*)$/i);
      if (match) {
        return { asn: match[1].toUpperCase(), org: match[2].trim(), route: '' };
      }
      if (/^\d+$/.test(cleaned)) {
        return { asn: `AS${cleaned}`, org: '', route: '' };
      }
      return { asn: cleaned, org: '', route: '' };
    }
    if (typeof asnValue === 'object') {
      const rawCode = asnValue.asn !== undefined && asnValue.asn !== null
        ? String(asnValue.asn).trim()
        : '';
      const asn = rawCode ? `AS${rawCode.replace(/^AS/i, '')}` : '';
      return {
        asn,
        org: String(asnValue.org || asnValue.descr || '').trim(),
        route: String(asnValue.route || '').trim()
      };
    }
    return { asn: '', org: '', route: '' };
  }

  function parseCompanyField(companyValue) {
    if (!companyValue) return { name: '', network: '' };
    if (typeof companyValue === 'string') {
      return { name: companyValue.trim(), network: '' };
    }
    if (typeof companyValue === 'object') {
      return {
        name: String(companyValue.name || '').trim(),
        network: String(companyValue.network || '').trim()
      };
    }
    return { name: '', network: '' };
  }

  function formatCountry(name, code) {
    const cleanName = String(name || '').trim();
    const cleanCode = String(code || '').trim().toUpperCase();
    if (cleanName && cleanCode && cleanName.toUpperCase() !== cleanCode) {
      return `${cleanName} (${cleanCode})`;
    }
    return cleanName || cleanCode || '';
  }

  function normalizeIpWhoIs(data, fallbackTarget) {
    const ip = String(data.ip || fallbackTarget || '').trim();
    const conn = data.connection && typeof data.connection === 'object' ? data.connection : {};
    const tz = data.timezone && typeof data.timezone === 'object' ? data.timezone : {};
    const sec = data.security && typeof data.security === 'object' ? data.security : null;

    const lat = toFiniteNumber(data.latitude);
    const lon = toFiniteNumber(data.longitude);
    const asnParsed = parseAsnField(conn.asn);

    let tzUtc = '';
    if (tz.utc) {
      const rawUtc = String(tz.utc).trim();
      tzUtc = rawUtc.toUpperCase().startsWith('UTC') ? rawUtc : `UTC${rawUtc}`;
    }
    const timezone = [tz.id ? String(tz.id).trim() : '', tzUtc].filter(Boolean).join(' · ');

    let riskKey = 'ip.risk.unknown';
    if (sec) {
      if (sec.proxy || sec.vpn || sec.tor) {
        riskKey = 'ip.risk.proxy';
      } else if (sec.hosting || sec.datacenter) {
        riskKey = 'ip.risk.datacenter';
      } else {
        riskKey = 'ip.risk.clean';
      }
    }

    return {
      ip,
      version: String(data.type || detectIpVersion(ip) || '').trim(),
      country: formatCountry(data.country, data.country_code),
      region: String(data.region || '').trim(),
      city: String(data.city || '').trim(),
      isp: String(conn.isp || conn.org || '').trim(),
      org: String(conn.org || conn.isp || '').trim(),
      asn: asnParsed.asn,
      route: '',
      hostname: '',
      timezone,
      riskKey,
      lat,
      lon,
      source: 'ipwho.is',
      isBogon: false
    };
  }

  function normalizeIpApiIs(data, fallbackTarget) {
    const ip = String(data.ip || fallbackTarget || '').trim();
    const loc = data.location && typeof data.location === 'object' ? data.location : {};
    const company = parseCompanyField(data.company);
    const asnParsed = parseAsnField(data.asn);

    const lat = toFiniteNumber(loc.latitude ?? data.latitude ?? data.lat);
    const lon = toFiniteNumber(loc.longitude ?? data.longitude ?? data.lon);

    let riskKey = 'ip.risk.unknown';
    if (data.is_proxy || data.is_vpn || data.is_tor) {
      riskKey = 'ip.risk.proxy';
    } else if (data.is_datacenter) {
      riskKey = 'ip.risk.datacenter';
    } else if (
      typeof data.is_proxy === 'boolean' ||
      typeof data.is_vpn === 'boolean' ||
      typeof data.is_tor === 'boolean' ||
      typeof data.is_datacenter === 'boolean'
    ) {
      riskKey = 'ip.risk.clean';
    }

    const hostname =
      typeof data.hostname === 'string'
        ? data.hostname.trim()
        : typeof data.reverse === 'string'
          ? data.reverse.trim()
          : '';

    const timezone = String(loc.timezone || data.timezone || '').trim();
    const version = detectIpVersion(ip) || (ip.includes(':') ? 'IPv6' : (ip ? 'IPv4' : ''));
    const dcName =
      data.datacenter && typeof data.datacenter === 'object'
        ? String(data.datacenter.datacenter || '').trim()
        : '';

    return {
      ip,
      version,
      country: formatCountry(loc.country || data.country, loc.country_code || data.country_code),
      region: String(loc.state || data.region || '').trim(),
      city: String(loc.city || data.city || '').trim(),
      isp: company.name || asnParsed.org || dcName || '',
      org: asnParsed.org || company.name || dcName || '',
      asn: asnParsed.asn,
      route: asnParsed.route || company.network || '',
      hostname,
      timezone,
      riskKey,
      lat,
      lon,
      source: 'api.ipapi.is',
      isBogon: Boolean(data.is_bogon)
    };
  }

  async function fetchIpWhoIs(target = '') {
    const url = target
      ? `https://ipwho.is/${encodeURIComponent(target)}`
      : 'https://ipwho.is/';
    const response = await fetchWithTimeout(url, {}, TIMEOUT_GEO_MS);
    if (response.status === 429) {
      rateLimitedProviders.add('ipwho.is');
      throw createToolError('HTTP', 'ipwho.is HTTP 429');
    }
    if (!response.ok) {
      throw createToolError('HTTP', `ipwho.is HTTP ${response.status}`);
    }
    const data = await response.json();
    if (!data || data.success === false || data.error) {
      throw createToolError('API', data && (data.message || data.reason) ? String(data.message || data.reason) : 'ipwho.is failed');
    }
    return normalizeIpWhoIs(data, target);
  }

  async function fetchIpApiIs(target = '') {
    const url = target
      ? `https://api.ipapi.is/?q=${encodeURIComponent(target)}`
      : 'https://api.ipapi.is/';
    const response = await fetchWithTimeout(url, {}, TIMEOUT_GEO_MS);
    if (response.status === 429) {
      rateLimitedProviders.add('api.ipapi.is');
      throw createToolError('HTTP', 'api.ipapi.is HTTP 429');
    }
    if (!response.ok) {
      throw createToolError('HTTP', `api.ipapi.is HTTP ${response.status}`);
    }
    const data = await response.json();
    if (!data || data.error) {
      throw createToolError('API', data && (data.message || data.error) ? String(data.message || data.error) : 'api.ipapi.is failed');
    }
    return normalizeIpApiIs(data, target);
  }


  // Net.Coffee IP intelligence. These endpoints are browser-dependent;
  // the existing providers remain available if CORS, rate limits or schemas change.
  async function fetchNetCoffeeJson(kind, ip) {
    const name = 'ip.net.coffee/' + kind;
    if (rateLimitedProviders.has(name)) throw createToolError('HTTP', name + ' HTTP 429');
    const response = await fetchWithTimeout(
      'https://ip.net.coffee/api/' + kind + '/' + encodeURIComponent(ip),
      { credentials: 'omit' }, TIMEOUT_GEO_MS
    );
    if (response.status === 429) rateLimitedProviders.add(name);
    if (!response.ok) throw createToolError('HTTP', name + ' HTTP ' + response.status);
    const data = await response.json();
    if (!data || typeof data !== 'object' || Array.isArray(data) || data.error || data.success === false) {
      throw createToolError('API', name + ' returned invalid data');
    }
    return data.data && typeof data.data === 'object' && !Array.isArray(data.data) ? data.data : data;
  }

  async function detectPublicExitIp() {
    // The address seen by this echo service is not necessarily the ChatGPT exit.
    const response = await fetchWithTimeout('https://api64.ipify.org?format=json',
      { credentials: 'omit' }, TIMEOUT_LOCAL_MS);
    if (!response.ok) throw createToolError('HTTP', 'ipify HTTP ' + response.status);
    const data = await response.json();
    const ip = String(data && data.ip || '').trim();
    if (!detectIpVersion(ip)) throw createToolError('API', 'Invalid public IP');
    return ip;
  }

  function normalizeNetCoffee(geo, risk, ip) {
    const g = geo || {};
    const r = risk || {};
    const location = g.location && typeof g.location === 'object' ? g.location : {};
    const firstText = (...values) => {
      for (const value of values) {
        if ((typeof value === 'string' || typeof value === 'number') && String(value).trim()) return String(value).trim();
      }
      return '';
    };
    const asn = parseAsnField(g.asn ?? r.asn ?? g.as);
    const org = firstText(g.asOrganization, r.asOrganization, g.org, g.organization, asn.org);
    const scoreValue = toFiniteNumber(r.trust_score ?? r.trustScore);
    const trustScore = Number.isFinite(scoreValue) && scoreValue >= 0 && scoreValue <= 100 ? scoreValue : null;
    const riskType = firstText(r.type, r.ip_type, r.ipType).toLowerCase();
    const flags = {};
    for (const key of ['vpn', 'proxy', 'tor', 'datacenter', 'crawler', 'abuse']) {
      const value = r['is_' + key] ?? r[key];
      if (typeof value === 'boolean') flags[key] = value;
    }
    let riskKey = 'ip.risk.unknown';
    if (flags.proxy === true || flags.vpn === true || flags.tor === true || ['vpn','proxy','tor'].includes(riskType)) {
      riskKey = 'ip.risk.proxy';
    } else if (flags.datacenter === true || ['datacenter','hosting'].includes(riskType)) {
      riskKey = 'ip.risk.datacenter';
    } else if (['residential','mobile','isp'].includes(riskType) && flags.proxy === false && flags.vpn === false && flags.tor === false && flags.datacenter === false) {
      riskKey = 'ip.risk.clean';
    }
    const country = formatCountry(firstText(g.country, location.country, r.country), firstText(g.countryCode, g.country_code, location.country_code, r.countryCode));
    const city = firstText(g.city, location.city, r.city);
    if (!country && !city && !asn.asn && trustScore === null && !Object.keys(flags).length && !riskType) {
      throw createToolError('API', 'Net.Coffee returned no recognizable IP intelligence');
    }
    return {
      ip, version: detectIpVersion(ip), country,
      region: firstText(g.region, location.region, r.region),
      city, isp: firstText(g.isp, r.isp, org), org, asn: asn.asn,
      route: firstText(g.route, asn.route), hostname: firstText(g.hostname, g.reverse, r.hostname),
      timezone: firstText(g.timezone, location.timezone, r.timezone),
      riskKey, trustScore, riskType, riskFlags: flags,
      riskAvailable: Boolean(risk),
      lat: toFiniteNumber(g.latitude ?? g.lat ?? location.latitude ?? location.lat ?? r.latitude ?? r.lat),
      lon: toFiniteNumber(g.longitude ?? g.lon ?? g.lng ?? location.longitude ?? location.lon ?? r.longitude ?? r.lon),
      source: 'ip.net.coffee (' + [geo && 'geoip', risk && 'iprisk'].filter(Boolean).join(' + ') + ')',
      isBogon: g.is_bogon === true || r.is_bogon === true
    };
  }

  async function fetchNetCoffee(target = '') {
    const ip = target || await detectPublicExitIp();
    if (!detectIpVersion(ip)) throw createToolError('INVALID_TARGET');
    const [geo, risk] = await Promise.allSettled([
      fetchNetCoffeeJson('geoip', ip),
      fetchNetCoffeeJson('iprisk', ip)
    ]);
    if (geo.status !== 'fulfilled' && risk.status !== 'fulfilled') throw geo.reason;
    return normalizeNetCoffee(
      geo.status === 'fulfilled' ? geo.value : null,
      risk.status === 'fulfilled' ? risk.value : null,
      ip
    );
  }

  async function fetchIpInfo(target = '') {
    const cleanTarget = String(target || '').trim();
    const providers = [
      { name: 'ip.net.coffee', run: fetchNetCoffee },
      { name: 'api.ipapi.is', run: fetchIpApiIs },
      { name: 'ipwho.is', run: fetchIpWhoIs }
    ];
    let lastError = null;
    for (const provider of providers) {
      if (rateLimitedProviders.has(provider.name)) continue;
      try {
        return await provider.run(cleanTarget);
      } catch (error) {
        lastError = error;
      }
    }
    throw lastError || createToolError('NETWORK');
  }

  async function fetchLocalIp() {
    const providers = [
      {
        name: 'my.ip.cn',
        url: 'https://my.ip.cn/?json=true',
        parse: async (res) => {
          const text = await res.text();
          try {
            const json = JSON.parse(text);
            const ip = extractIpAddress(json.ip || '') || extractIpAddress(text);
            const raw = String(json.address || json.addr || '').trim();
            return { ip, raw };
          } catch (_) {
            const ip = extractIpAddress(text);
            return { ip, raw: '' };
          }
        }
      },
      {
        name: 'api64.ipify.org',
        url: 'https://api64.ipify.org?format=json',
        parse: async (res) => {
          const json = await res.json();
          return { ip: extractIpAddress(json && json.ip), raw: '' };
        }
      },
      {
        name: 'api.ipify.org',
        url: 'https://api.ipify.org?format=json',
        parse: async (res) => {
          const json = await res.json();
          return { ip: extractIpAddress(json && json.ip), raw: '' };
        }
      },
      {
        name: 'db-ip',
        url: 'https://api.db-ip.com/v2/free/self',
        parse: async (res) => {
          const json = await res.json();
          const raw = [json && json.countryName, json && json.stateProv, json && json.city]
            .filter(Boolean)
            .join(', ');
          return { ip: extractIpAddress(json && json.ipAddress), raw };
        }
      }
    ];

    let lastError = null;
    for (const provider of providers) {
      if (rateLimitedProviders.has(provider.name)) continue;
      try {
        const res = await fetchWithTimeout(provider.url, {}, TIMEOUT_LOCAL_MS);
        if (res.status === 429) {
          rateLimitedProviders.add(provider.name);
          throw createToolError('HTTP', `${provider.name} HTTP 429`);
        }
        if (!res.ok) {
          throw createToolError('HTTP', `${provider.name} HTTP ${res.status}`);
        }
        const parsed = await provider.parse(res);
        if (parsed.ip) {
          return {
            ip: parsed.ip,
            source: provider.name,
            raw: parsed.raw || ''
          };
        }
      } catch (error) {
        lastError = error;
      }
    }

    throw lastError || createToolError('LOCAL_UNAVAILABLE');
  }

  function buildOsmEmbedUrl(lat, lon) {
    const minLon = Math.max(-180, lon - MAP_DELTA_LON).toFixed(5);
    const maxLon = Math.min(180, lon + MAP_DELTA_LON).toFixed(5);
    const minLat = Math.max(-85, lat - MAP_DELTA_LAT).toFixed(5);
    const maxLat = Math.min(85, lat + MAP_DELTA_LAT).toFixed(5);
    const mLat = lat.toFixed(5);
    const mLon = lon.toFixed(5);
    return (
      `https://www.openstreetmap.org/export/embed.html` +
      `?bbox=${minLon}%2C${minLat}%2C${maxLon}%2C${maxLat}` +
      `&layer=mapnik&marker=${mLat}%2C${mLon}`
    );
  }

  function buildOsmLinkUrl(lat, lon) {
    const mLat = lat.toFixed(5);
    const mLon = lon.toFixed(5);
    return `https://www.openstreetmap.org/?mlat=${mLat}&mlon=${mLon}#map=12/${mLat}/${mLon}`;
  }

  function updateMapView(frame, footerEl, lat, lon, noteText, resetIfInvalid = false) {
    const valid = hasValidCoords(lat, lon);
    if (frame) {
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      if (valid) {
        const nextUrl = buildOsmEmbedUrl(lat, lon);
        if (frame.dataset.mapSrc !== nextUrl) {
          frame.dataset.mapSrc = nextUrl;
          frame.src = nextUrl;
        }
      } else if (resetIfInvalid) {
        if (frame.dataset.mapSrc !== '') {
          frame.dataset.mapSrc = '';
          frame.src = 'about:blank';
        }
      }
    }

    if (!footerEl) return;
    footerEl.replaceChildren();

    const noteSpan = document.createElement('span');
    if (noteText) {
      noteSpan.textContent = noteText;
    } else if (valid) {
      noteSpan.textContent = `${lat.toFixed(4)}, ${lon.toFixed(4)}`;
    } else {
      noteSpan.textContent = '';
    }
    footerEl.appendChild(noteSpan);

    if (valid) {
      const link = document.createElement('a');
      link.href = buildOsmLinkUrl(lat, lon);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.appendChild(document.createTextNode(t('ip.map.openOsm')));
      const icon = createIcon('external-link', 14);
      if (icon) link.appendChild(icon);
      footerEl.appendChild(link);
    }
  }

  function buildSummaryText(cardState) {
    const data = cardState.data;
    if (!data || !data.ip) return '';
    const rows = getSpecRows(cardState);
    const lines = [`${t('ip.field.ip')}: ${data.ip}`];
    for (const [label, value] of rows) {
      if (value && value !== '—') {
        lines.push(`${label}: ${value}`);
      }
    }
    return lines.join('\n');
  }

  function getSpecRows(cardState) {
    const data = cardState.data;
    if (!data) return [];

    if (cardState.status === 'partial') {
      const rows = [];
      const version = data.version || detectIpVersion(data.ip);
      if (version) rows.push([t('ip.field.version'), version]);
      if (cardState.source) rows.push([t('ip.field.source'), cardState.source]);
      if (cardState.raw) rows.push([t('ip.field.raw'), cardState.raw]);
      rows.push([t('ip.field.note'), t('ip.note.partialDetails')]);
      return rows;
    }

    const rows = [];
    if (data.domain) {
      rows.push([t('ip.field.domain'), data.domain]);
      rows.push([t('ip.field.resolvedIp'), data.resolvedIp || data.ip]);
    }
    const version = data.version || detectIpVersion(data.ip);
    if (version) rows.push([t('ip.field.version'), version]);
    rows.push([t('ip.field.country'), data.country || '—']);
    rows.push([t('ip.field.region'), data.region || '—']);
    rows.push([t('ip.field.city'), data.city || '—']);
    rows.push([t('ip.field.isp'), data.isp || '—']);
    rows.push([t('ip.field.org'), data.org || '—']);
    rows.push([t('ip.field.asn'), data.asn || '—']);
    if (data.route) rows.push([t('ip.field.route'), data.route]);
    if (data.hostname) rows.push([t('ip.field.hostname'), data.hostname]);
    rows.push([t('ip.field.timezone'), data.timezone || '—']);
    rows.push([t('ip.field.risk'), t(data.riskKey || 'ip.risk.unknown')]);
    if (data.source && data.source.startsWith('ip.net.coffee')) {
      const en = getLang() === 'en';
      rows.push([en ? 'Trust score (Net.Coffee)' : 'IP 信任评分（Net.Coffee）',
        Number.isFinite(data.trustScore) ? data.trustScore + ' / 100' : (en ? 'Unavailable' : '暂不可用')]);
      const names = {residential: ['住宅','Residential'], mobile: ['移动网络','Mobile'], hosting: ['机房','Hosting'], datacenter: ['机房','Datacenter'], vpn: ['VPN','VPN'], proxy: ['代理','Proxy'], tor: ['Tor','Tor'], isp: ['ISP','ISP']};
      const type = names[data.riskType];
      rows.push([en ? 'IP type' : 'IP 属性', type ? type[en ? 1 : 0] : (data.riskType || '—')]);
      const labels = {vpn: ['VPN','VPN'], proxy: ['代理','Proxy'], tor: ['Tor','Tor'], datacenter: ['机房','Datacenter'], crawler: ['爬虫','Crawler'], abuse: ['滥用记录','Abuse']};
      for (const key of Object.keys(labels)) {
        const value = (data.riskFlags || {})[key];
        rows.push([labels[key][en ? 1 : 0], value === true ? (en ? 'Detected' : '检测到') :
          value === false ? (en ? 'Not reported' : '未报告') : (en ? 'Unknown' : '未知')]);
      }
    }
    rows.push([
      t('ip.field.coords'),
      hasValidCoords(data.lat, data.lon)
        ? `${data.lat.toFixed(4)}, ${data.lon.toFixed(4)}`
        : '—'
    ]);

    const sourceLabel = [cardState.source, data.source]
      .filter((part, idx, arr) => part && arr.indexOf(part) === idx)
      .join(' + ');
    if (sourceLabel) rows.push([t('ip.field.source'), sourceLabel]);
    if (data.isBogon) {
      rows.push([
        t('ip.field.note'),
        getLang() === 'en' ? 'Bogon / Private / Reserved IP range' : '私有 / 保留地址段 (Bogon)'
      ]);
    }
    if (cardState.raw) rows.push([t('ip.field.raw'), cardState.raw]);
    return rows;
  }

  function createKvList(rows) {
    const dl = document.createElement('dl');
    dl.className = 'ip-kv-grid';
    for (const [label, value] of rows) {
      const item = document.createElement('div');
      item.className = 'ip-kv-item';

      const dt = document.createElement('dt');
      dt.className = 'ip-kv-label';
      dt.textContent = label;

      const dd = document.createElement('dd');
      dd.className = 'ip-kv-val';
      dd.textContent = value || '—';

      item.append(dt, dd);
      dl.appendChild(item);
    }
    return dl;
  }

  function createHeroIpRow(ipValue) {
    const box = document.createElement('div');
    box.className = 'ip-hero-value';

    const addr = document.createElement('span');
    addr.className = 'ip-address';
    addr.textContent = ipValue;

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'btn btn-secondary btn-sm';
    const icon = createIcon('copy', 15);
    if (icon) copyBtn.appendChild(icon);
    const label = document.createElement('span');
    label.textContent = t('ip.query.copyIp');
    copyBtn.appendChild(label);
    copyBtn.addEventListener('click', () => {
      copyText(ipValue, t('actions.copied'), t('actions.copyFailed'));
    });

    box.append(addr, copyBtn);
    return box;
  }

  function renderCardBody(container, cardState, copySummaryBtn) {
    if (!container) return;
    container.replaceChildren();

    const hasIp = Boolean(cardState.data && cardState.data.ip);
    if (copySummaryBtn) {
      copySummaryBtn.hidden = !hasIp;
    }

    if (cardState.status === 'idle') {
      container.appendChild(createKvList([[t('ip.field.status'), t('ip.status.waiting')]]));
      return;
    }

    if (cardState.status === 'loading') {
      const statusText = cardState.loadingKey ? t(cardState.loadingKey, cardState.loadingParams) : t('ip.status.detecting');
      container.appendChild(createKvList([[t('ip.field.status'), statusText]]));
      return;
    }

    if (cardState.status === 'error') {
      const reason = cardState.errorObj
        ? formatErrorReason(cardState.errorObj)
        : t(cardState.errorKey || 'ip.error.networkUnavailable');
      container.appendChild(
        createKvList([
          [t('ip.field.status'), t(cardState.statusBadgeKey || 'ip.error.failedBadge')],
          [t('ip.field.note'), reason]
        ])
      );
      return;
    }

    if (hasIp) {
      container.appendChild(createHeroIpRow(cardState.data.ip));
      container.appendChild(createKvList(getSpecRows(cardState)));
    }
  }

  function initIpTool() {
    const form = $('#ip-form');
    if (!form) return;

    const input = $('#ip-input');
    const statusEl = $('#ip-status');
    const refreshBtn = $('#refresh-ip');
    const clearBtn = $('#clear-ip');
    const quickChips = $$('[data-ip-sample]');

    const comparisonBanner = $('#ip-comparison');
    const comparisonTitle = $('#ip-comparison-title');
    const comparisonDetail = $('#ip-comparison-detail');
    const comparisonBadge = $('#ip-comparison-badge');

    const queryDetails = $('#query-details');
    const queryResultEl = $('#query-ip-result');
    const queryMapFrame = $('#query-map');
    const queryMapFooter = $('#query-map-footer');
    const copyQuerySummaryBtn = $('#copy-query-summary');

    const localResultEl = $('#local-ip-result');
    const localMapFrame = $('#local-map');
    const localMapFooter = $('#local-map-footer');
    const copyLocalSummaryBtn = $('#copy-local-summary');

    const exitResultEl = $('#exit-ip-result');
    const exitMapFrame = $('#exit-map');
    const exitMapFooter = $('#exit-map-footer');
    const copyExitSummaryBtn = $('#copy-exit-summary');

    const state = {
      statusKey: 'ip.status.ready',
      statusParams: null,
      statusRaw: '',
      local: {
        status: 'loading',
        loadingKey: 'ip.status.fetchingLocal',
        data: null,
        source: '',
        raw: '',
        errorObj: null,
        statusBadgeKey: 'ip.error.localUnavailable'
      },
      exit: {
        status: 'loading',
        loadingKey: 'ip.status.fetchingExit',
        data: null,
        source: '',
        raw: '',
        errorObj: null,
        statusBadgeKey: 'ip.error.failedBadge'
      },
      query: {
        status: 'idle',
        loadingKey: 'ip.status.querying',
        loadingParams: null,
        target: '',
        data: null,
        source: '',
        raw: '',
        errorObj: null,
        statusBadgeKey: 'ip.error.failedBadge'
      }
    };

    let localSeq = 0;
    let exitSeq = 0;
    let querySeq = 0;

    function setStatus(key, params = null) {
      state.statusKey = key;
      state.statusParams = params;
      state.statusRaw = '';
      renderStatus();
    }

    function setStatusError(key, err) {
      state.statusKey = key;
      state.statusParams = { reason: formatErrorReason(err) };
      state.statusRaw = '';
      state.statusErrorObj = err;
      renderStatus();
    }

    function renderStatus() {
      if (!statusEl) return;
      if (state.statusErrorObj && (state.statusKey === 'ip.error.exitFailed' || state.statusKey === 'ip.error.lookupFailed')) {
        statusEl.textContent = t(state.statusKey, { reason: formatErrorReason(state.statusErrorObj) });
        return;
      }
      statusEl.textContent = t(state.statusKey, state.statusParams || undefined);
    }

    function renderComparison() {
      if (!comparisonBanner || !comparisonTitle || !comparisonDetail || !comparisonBadge) return;
      comparisonBanner.classList.remove('is-pending', 'is-match', 'is-split');
      comparisonBadge.className = 'chip';

      const localLoading = state.local.status === 'loading';
      const exitLoading = state.exit.status === 'loading';

      if (localLoading || exitLoading) {
        comparisonBanner.classList.add('is-pending');
        comparisonTitle.textContent = t('ip.compare.pending');
        comparisonDetail.textContent = '';
        comparisonBadge.hidden = true;
        return;
      }

      const localIp = state.local.data && state.local.data.ip ? state.local.data.ip : '';
      const exitIp = state.exit.data && state.exit.data.ip ? state.exit.data.ip : '';

      if (localIp && exitIp) {
        const same = localIp.toLowerCase() === exitIp.toLowerCase();
        const isEn = getLang() === 'en';
        if (same) {
          comparisonBanner.classList.add('is-match');
          comparisonTitle.textContent = t('ip.compare.directMatch');
          comparisonDetail.textContent = localIp;
          comparisonBadge.classList.add('chip-success');
          comparisonBadge.textContent = isEn ? 'Direct Match' : '直连一致';
        } else {
          comparisonBanner.classList.add('is-split');
          comparisonTitle.textContent = t('ip.compare.proxied');
          comparisonDetail.textContent = `${localIp} → ${exitIp}`;
          comparisonBadge.classList.add('chip-warn');
          comparisonBadge.textContent = isEn ? 'Split / Proxy' : '分流 / 代理';
        }
        comparisonBadge.hidden = false;
        return;
      }

      comparisonBanner.classList.add('is-pending');
      if (exitIp && !localIp) {
        comparisonTitle.textContent = t('ip.error.localUnavailable');
        comparisonDetail.textContent = `${t('ip.exit.title')}: ${exitIp}`;
      } else if (localIp && !exitIp) {
        comparisonTitle.textContent = t('ip.error.failedBadge');
        comparisonDetail.textContent = `${t('ip.local.title')}: ${localIp}`;
      } else {
        comparisonTitle.textContent = t('ip.error.networkUnavailable');
        comparisonDetail.textContent = '';
      }
      comparisonBadge.hidden = true;
    }

    function renderLocalCard() {
      renderCardBody(localResultEl, state.local, copyLocalSummaryBtn);

      let note = '';
      let lat = NaN;
      let lon = NaN;
      if (state.local.status === 'loading') {
        note = t('ip.local.waitingNote');
      } else if (state.local.status === 'ready' && state.local.data) {
        lat = state.local.data.lat;
        lon = state.local.data.lon;
        note = hasValidCoords(lat, lon)
          ? `${lat.toFixed(4)}, ${lon.toFixed(4)}`
          : state.local.data.ip;
      } else if (state.local.status === 'partial' && state.local.data) {
        note = state.local.data.ip;
      } else if (state.local.status === 'error') {
        note = t('ip.error.localUnavailable');
      }

      updateMapView(localMapFrame, localMapFooter, lat, lon, note, state.local.status === 'error');
    }

    function renderExitCard() {
      renderCardBody(exitResultEl, state.exit, copyExitSummaryBtn);

      let note = '';
      let lat = NaN;
      let lon = NaN;
      if (state.exit.status === 'loading') {
        note = t('ip.exit.waitingNote');
      } else if (state.exit.status === 'ready' && state.exit.data) {
        lat = state.exit.data.lat;
        lon = state.exit.data.lon;
        note = hasValidCoords(lat, lon)
          ? `${lat.toFixed(4)}, ${lon.toFixed(4)}`
          : state.exit.data.ip;
      } else if (state.exit.status === 'error') {
        note = formatErrorReason(state.exit.errorObj);
      }

      updateMapView(exitMapFrame, exitMapFooter, lat, lon, note, state.exit.status === 'error');
    }

    function renderQueryCard() {
      renderCardBody(queryResultEl, state.query, copyQuerySummaryBtn);

      let note = '';
      let lat = NaN;
      let lon = NaN;
      const shouldResetMap = state.query.status === 'idle' || state.query.status === 'error';

      if (state.query.status === 'ready' && state.query.data) {
        lat = state.query.data.lat;
        lon = state.query.data.lon;
        note = hasValidCoords(lat, lon)
          ? `${lat.toFixed(4)}, ${lon.toFixed(4)}`
          : state.query.data.ip;
      } else if (state.query.status === 'error') {
        note = formatErrorReason(state.query.errorObj);
      }

      updateMapView(queryMapFrame, queryMapFooter, lat, lon, note, shouldResetMap);
    }

    function syncLocalizedAttributes() {
      if (input) {
        input.placeholder = t('ip.query.placeholder');
        input.setAttribute('aria-label', t('ip.query.inputLabel'));
      }
      if (localMapFrame) localMapFrame.title = t('ip.local.mapTitle');
      if (exitMapFrame) exitMapFrame.title = t('ip.exit.mapTitle');
      if (queryMapFrame) queryMapFrame.title = t('ip.query.mapTitle');
    }

    function renderAll() {
      syncLocalizedAttributes();
      renderStatus();
      renderComparison();
      renderLocalCard();
      renderExitCard();
      renderQueryCard();
    }

    async function loadLocal(isBatch = false) {
      const seq = ++localSeq;
      state.local = {
        status: 'loading',
        loadingKey: 'ip.status.fetchingLocal',
        data: null,
        source: '',
        raw: '',
        errorObj: null,
        statusBadgeKey: 'ip.error.localUnavailable'
      };
      renderLocalCard();
      renderComparison();
      if (!isBatch) {
        state.statusErrorObj = null;
        setStatus('ip.status.fetchingLocal');
      }

      try {
        const local = await fetchLocalIp();
        if (seq !== localSeq) return false;

        try {
          const geo = await fetchIpInfo(local.ip);
          if (seq !== localSeq) return false;
          state.local = {
            status: 'ready',
            loadingKey: '',
            data: { ...geo, ip: local.ip },
            source: local.source,
            raw: local.raw,
            errorObj: null,
            statusBadgeKey: ''
          };
        } catch (_) {
          if (seq !== localSeq) return false;
          state.local = {
            status: 'partial',
            loadingKey: '',
            data: {
              ip: local.ip,
              version: detectIpVersion(local.ip),
              lat: NaN,
              lon: NaN
            },
            source: local.source,
            raw: local.raw,
            errorObj: null,
            statusBadgeKey: ''
          };
        }

        renderLocalCard();
        renderComparison();
        if (!isBatch) {
          state.statusErrorObj = null;
          setStatus('ip.status.localReturned', { ip: local.ip });
        }
        return true;
      } catch (error) {
        if (seq !== localSeq) return false;
        state.local = {
          status: 'error',
          loadingKey: '',
          data: null,
          source: '',
          raw: '',
          errorObj: error,
          statusBadgeKey: 'ip.error.localUnavailable'
        };
        renderLocalCard();
        renderComparison();
        return false;
      }
    }

    async function loadExit(isBatch = false) {
      const seq = ++exitSeq;
      state.exit = {
        status: 'loading',
        loadingKey: 'ip.status.fetchingExit',
        data: null,
        source: '',
        raw: '',
        errorObj: null,
        statusBadgeKey: 'ip.error.failedBadge'
      };
      renderExitCard();
      renderComparison();
      if (!isBatch) {
        state.statusErrorObj = null;
        setStatus('ip.status.fetchingExit');
      }

      try {
        const geo = await fetchIpInfo('');
        if (seq !== exitSeq) return false;
        state.exit = {
          status: 'ready',
          loadingKey: '',
          data: geo,
          source: '',
          raw: '',
          errorObj: null,
          statusBadgeKey: ''
        };
        renderExitCard();
        renderComparison();
        if (!isBatch) {
          state.statusErrorObj = null;
          setStatus('ip.status.exitRefreshed');
        }
        return true;
      } catch (error) {
        if (seq !== exitSeq) return false;
        state.exit = {
          status: 'error',
          loadingKey: '',
          data: null,
          source: '',
          raw: '',
          errorObj: error,
          statusBadgeKey: 'ip.error.failedBadge'
        };
        renderExitCard();
        renderComparison();
        if (!isBatch) {
          setStatusError('ip.error.exitFailed', error);
        }
        return false;
      }
    }

    async function loadAll() {
      state.statusErrorObj = null;
      setStatus('ip.status.detecting');
      const [localRes, exitRes] = await Promise.allSettled([loadLocal(true), loadExit(true)]);
      const localOk = localRes.status === 'fulfilled' && localRes.value;
      const exitOk = exitRes.status === 'fulfilled' && exitRes.value;

      if (localOk || exitOk) {
        state.statusErrorObj = null;
        setStatus('ip.status.updated');
      } else if (state.exit.errorObj) {
        setStatusError('ip.error.exitFailed', state.exit.errorObj);
      } else {
        state.statusErrorObj = null;
        setStatus('ip.error.networkUnavailable');
      }
    }

    async function runCustomQuery(rawTarget) {
      const parsed = parseTarget(rawTarget);

      if (parsed.kind === 'empty') {
        state.statusErrorObj = null;
        setStatus('ip.status.refreshingExit');
        await loadExit(false);
        return;
      }

      if (queryDetails) {
        queryDetails.hidden = false;
        queryDetails.open = true;
      }

      if (parsed.kind === 'invalid') {
        const invalidErr = createToolError('INVALID_TARGET');
        state.query = {
          status: 'error',
          loadingKey: '',
          loadingParams: null,
          target: parsed.value,
          data: null,
          source: '',
          raw: '',
          errorObj: invalidErr,
          statusBadgeKey: 'ip.error.failedBadge'
        };
        renderQueryCard();
        setStatusError('ip.error.lookupFailed', invalidErr);
        toast(t('ip.error.invalidTarget'), 'warn');
        return;
      }

      const seq = ++querySeq;
      let lookupIp = parsed.value;
      let domainName = '';

      if (parsed.kind === 'domain') {
        domainName = parsed.value;
        state.query = {
          status: 'loading',
          loadingKey: 'ip.status.dnsResolving',
          loadingParams: { domain: domainName },
          target: domainName,
          data: null,
          source: '',
          raw: '',
          errorObj: null,
          statusBadgeKey: 'ip.error.failedBadge'
        };
        renderQueryCard();
        state.statusErrorObj = null;
        setStatus('ip.status.dnsResolving', { domain: domainName });

        try {
          const dns = await resolveDomainViaDoH(domainName);
          if (seq !== querySeq) return;
          lookupIp = dns.ip;
          state.query.loadingKey = 'ip.status.dnsResolved';
          state.query.loadingParams = { domain: domainName, ip: lookupIp };
          renderQueryCard();
          setStatus('ip.status.dnsResolved', { domain: domainName, ip: lookupIp });
        } catch (error) {
          if (seq !== querySeq) return;
          state.query = {
            status: 'error',
            loadingKey: '',
            loadingParams: null,
            target: domainName,
            data: null,
            source: '',
            raw: '',
            errorObj: error,
            statusBadgeKey: 'ip.error.failedBadge'
          };
          renderQueryCard();
          setStatusError('ip.error.lookupFailed', error);
          return;
        }
      } else {
        state.query = {
          status: 'loading',
          loadingKey: 'ip.status.queryingTarget',
          loadingParams: { target: lookupIp },
          target: lookupIp,
          data: null,
          source: '',
          raw: '',
          errorObj: null,
          statusBadgeKey: 'ip.error.failedBadge'
        };
        renderQueryCard();
        state.statusErrorObj = null;
        setStatus('ip.status.queryingTarget', { target: lookupIp });
      }

      try {
        const geo = await fetchIpInfo(lookupIp);
        if (seq !== querySeq) return;
        const enriched = domainName
          ? { ...geo, domain: domainName, resolvedIp: lookupIp, ip: geo.ip || lookupIp }
          : { ...geo, ip: geo.ip || lookupIp };
        state.query = {
          status: 'ready',
          loadingKey: '',
          loadingParams: null,
          target: domainName || lookupIp,
          data: enriched,
          source: domainName ? 'Cloudflare DoH' : '',
          raw: '',
          errorObj: null,
          statusBadgeKey: ''
        };
        renderQueryCard();
        state.statusErrorObj = null;
        setStatus('ip.status.customDone');
      } catch (error) {
        if (seq !== querySeq) return;
        state.query = {
          status: 'error',
          loadingKey: '',
          loadingParams: null,
          target: domainName || lookupIp,
          data: null,
          source: '',
          raw: '',
          errorObj: error,
          statusBadgeKey: 'ip.error.failedBadge'
        };
        renderQueryCard();
        setStatusError('ip.error.lookupFailed', error);
      }
    }

    function clearQuery() {
      querySeq += 1;
      if (input) input.value = '';
      state.query = {
        status: 'idle',
        loadingKey: 'ip.status.querying',
        loadingParams: null,
        target: '',
        data: null,
        source: '',
        raw: '',
        errorObj: null,
        statusBadgeKey: 'ip.error.failedBadge'
      };
      if (queryDetails) {
        queryDetails.open = false;
        queryDetails.hidden = true;
      }
      renderQueryCard();
      state.statusErrorObj = null;
      setStatus('ip.status.cleared');
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      runCustomQuery(input ? input.value : '');
    });

    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => {
        loadAll();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', clearQuery);
    }

    quickChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const sample = chip.getAttribute('data-ip-sample') || '';
        if (!sample) return;
        if (input) input.value = sample;
        runCustomQuery(sample);
      });
    });

    if (copyLocalSummaryBtn) {
      copyLocalSummaryBtn.addEventListener('click', () => {
        const summary = buildSummaryText(state.local);
        if (summary) copyText(summary, t('actions.copied'), t('actions.copyFailed'));
      });
    }

    if (copyExitSummaryBtn) {
      copyExitSummaryBtn.addEventListener('click', () => {
        const summary = buildSummaryText(state.exit);
        if (summary) copyText(summary, t('actions.copied'), t('actions.copyFailed'));
      });
    }

    if (copyQuerySummaryBtn) {
      copyQuerySummaryBtn.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        const summary = buildSummaryText(state.query);
        if (summary) copyText(summary, t('actions.copied'), t('actions.copyFailed'));
      });
    }

    document.addEventListener('site:language', renderAll);

    syncLocalizedAttributes();
    renderAll();
    loadAll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initIpTool);
  } else {
    initIpTool();
  }
})();
