// What a page can read about its visitor without asking, as plain sentences for Ask the Duck.
// A value a browser hides, fakes or caps is left out or worded as such, never guessed.

export const FACT_GROUPS = ['System', 'Network', 'Location', 'This visit'];

const count = (amount, unit) => amount + ' ' + unit + (amount === 1 ? '' : 's');
const duration = ms => (ms < 60000 ? count(Math.round(ms / 1000), 'second') : count(Math.floor(ms / 60000), 'minute'));

// Messenger and Instagram come before Facebook: their in-app browsers can carry Facebook's marks too.
const APPS = [
  [/Messenger|Orca-Android/i, 'Messenger'], [/Instagram/, 'Instagram'], [/FBAN|FBAV|FB_IAB/, 'Facebook'], [/LinkedInApp/, 'LinkedIn'],
  [/BytedanceWebview|musical_ly/, 'TikTok'], [/\bLine\//, 'LINE'], [/Snapchat/, 'Snapchat']
];
const BROWSERS = [
  [/Edg(A|iOS)?\//, 'Edge'], [/OPR\/|OPT\/|Opera/, 'Opera'], [/SamsungBrowser/, 'Samsung Internet'], [/MiuiBrowser/, 'Mi Browser'],
  [/DuckDuckGo\/|Ddg\//, 'DuckDuckGo'], [/YaBrowser/, 'Yandex'], [/Firefox|FxiOS/, 'Firefox']
];
const nameIn = (list, agent) => list.find(([pattern]) => pattern.test(agent))?.[1] || '';

export const inAppBrowser = agent => nameIn(APPS, agent);

function browserName(nav, agent) {
  const name = nameIn(BROWSERS, agent);
  if (name) return name;
  if (/CriOS\//.test(agent)) return 'Chrome';
  if (/Chrome\//.test(agent)) {
    // "wv" is some app's built-in browser; a brand list without Google Chrome is another Chromium browser.
    const brands = nav.userAgentData?.brands;
    return /; wv\)/.test(agent) || (brands?.length && !brands.some(({ brand }) => brand === 'Google Chrome')) ? '' : 'Chrome';
  }
  return /Version\/.*Safari\//.test(agent) ? 'Safari' : '';
}

// The user-agent text freezes its versions (Android 10, macOS 10.15.7), so versions come only from the hints.
function osName(nav, agent, screen, platformVersion) {
  const major = parseInt(platformVersion, 10) || 0;
  const touch = nav.maxTouchPoints > 1;
  if (/Android/.test(agent)) return major ? 'Android ' + major : 'Android';
  if (/iPhone|iPod/.test(agent)) return 'iOS';
  if (/iPad/.test(agent)) return 'an iPad';
  if (/CrOS/.test(agent)) return 'ChromeOS';
  if (/Windows/.test(agent)) return major >= 13 ? 'Windows 11' : major ? 'Windows 10' : 'Windows';
  // iPads, and iPhones asking for the desktop site, call themselves a Mac; no Mac has a touch screen.
  if (/Macintosh/.test(agent)) return touch ? (Math.min(screen.width, screen.height) < 600 ? 'iOS' : 'an iPad') : major ? 'macOS ' + major : 'macOS';
  // Android asking for the desktop site calls itself Linux.
  return /Linux/.test(agent) && !touch ? 'Linux' : '';
}

// Real graphics names only: Firefox and Safari give stand-ins, and software renderers are not a chip.
export function gpuName(renderer) {
  if (!renderer || /or similar|^Mozilla$|^Generic Renderer$|^Apple GPU$|^WebKit WebGL$|SwiftShader|llvmpipe|Basic Render Driver/i.test(renderer)) return '';
  const angle = renderer.match(/^ANGLE \((.*)\)( on .*)?$/)?.[1];
  // "ANGLE (vendor, name, driver)"; commas inside brackets belong to the name.
  const parts = angle ? angle.split(/,\s*(?![^()]*\))/) : [renderer];
  return (parts[1] || parts[0])
    .replace(/^ANGLE Metal Renderer: /, '')
    .replace(/^Vulkan [\d.]+ \((.*)\)$/, '$1')
    .replace(/ Direct3D.*$/, '')
    .replace(/ \(0x[0-9a-f]+\)/i, '')
    .replace(/ \([^()]*(LLVM|DRM)[^()]*\)/, '')
    .replace(/^(\w+) \1 /, '$1 ')
    .trim();
}

// Zooming a Chromium page changes its pixel ratio but not its screen size, so a zoomed page cannot tell (0).
export function screenRatio(win = window) {
  return Math.abs(win.outerWidth / win.innerWidth - 1) < 0.06 ? win.devicePixelRatio : 0;
}

function screenText({ width, height }, ratio) {
  if (!width || !height || !ratio) return '';
  const real = [width * ratio, height * ratio];
  return (real.every(Number.isInteger) ? '' : 'about ') + real.map(Math.round).join(' × ');
}

function connectionText(connection) {
  const { type, downlink, saveData } = connection || {};
  const parts = [
    { cellular: 'on mobile data', wifi: 'on Wi-Fi' }[type],
    // Until it has measured enough, Chromium gives a made-up speed under 3, so lower numbers are left out.
    downlink >= 10 && 'at least 10 Mbps (browsers stop counting at 10)'
  ].filter(Boolean);
  if (!parts.length) return saveData ? 'your connection has Data Saver on' : '';
  return 'your connection is ' + parts.join(', ') + (saveData ? ', with Data Saver on' : '');
}

function clockText(now) {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const time = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    return (zone ? 'your timezone is ' + zone + ', so it is ' : 'it is ') + time + ' for you';
  } catch {
    return '';
  }
}

function referrerText(referrer, app) {
  let host = '';
  try { host = referrer ? new URL(referrer).host : ''; } catch { /* An unreadable referrer counts as none. */ }
  if (host) return 'you came from ' + host;
  return app ? 'you tapped a link inside ' + app : 'no referrer: you typed the address, used a bookmark, or tapped a link in an app or email';
}

function hesitationText({ firstKeyMs, deleted }) {
  if (firstKeyMs === null) return '';
  const start = Math.round(firstKeyMs / 1000) ? 'you waited ' + duration(firstKeyMs) + ' before typing' : 'you started typing right away';
  return start + (deleted ? ', and deleted ' + count(deleted, 'letter') + ' on the way' : '');
}

export function describeBrowser({ nav, screen, devicePixelRatio, referrer, now, extras, visit }) {
  const agent = nav.userAgent || '';
  const { hints, battery, brave } = extras;
  const app = inAppBrowser(agent);
  const os = osName(nav, agent, screen, hints.platformVersion);
  const browser = app ? 'inside ' + app : brave ? 'with Brave' : browserName(nav, agent) && 'with ' + browserName(nav, agent);
  // Safari's engine always reports 4 or 8 processors. Brave randomizes processors and memory, and fakes graphics, battery and screen.
  const webkit = /AppleWebKit/.test(agent) && !/Chrome\//.test(agent);
  // Macs and some iPhones draw at one size and scale it to the panel.
  const apple = /Macintosh|iPhone|iPad|iPod/.test(agent);
  const gpu = gpuName(extras.gpu);
  const size = screenText(screen, devicePixelRatio);
  // A desktop PC reports a full, charging battery too.
  const hasBattery = battery && !(battery.level === 1 && battery.charging);
  return [
    ['os', 'System', os && 'you are on ' + os],
    ['model', 'System', hints.model && 'your device calls itself ' + hints.model],
    ['cpu', 'System', !brave && !webkit && nav.hardwareConcurrency && 'your browser says your processor runs ' + count(nav.hardwareConcurrency, 'thread') + ' at once'],
    ['memory', 'System', !brave && nav.deviceMemory && 'your browser rounds your memory to ' + nav.deviceMemory + ' GB'],
    ['gpu', 'System', !brave && gpu && 'your graphics chip is ' + gpu],
    ['screen', 'System', !brave && size && (apple ? 'your browser draws your screen at ' : 'your screen is ') + size],
    ['battery', 'System', !brave && hasBattery && 'your battery is at ' + Math.round(battery.level * 100) + '% and ' + (battery.charging ? '' : 'not ') + 'charging'],
    [browser ? 'browser' : 'language', 'System', (browser || nav.language) && 'you browse ' + [browser, nav.language && 'in ' + nav.language].filter(Boolean).join(', ')],
    ['clock', 'System', clockText(now)],
    ['connection', 'Network', connectionText(nav.connection)],
    ['referrer', 'This visit', referrerText(referrer, app)],
    ['time-here', 'This visit', 'you have been on this site for ' + duration(visit.sinceLoadMs)],
    ['hesitation', 'This visit', hesitationText(visit)]
  ].filter(([, , text]) => text).map(([id, group, text]) => ({ id, group, text }));
}

export function lookupFacts(data, browserOffsetSeconds) {
  if (!data || data.success === false || !data.ip) return [];
  const { isp, type } = data.connection || {};
  const hosting = isp && type === 'hosting';
  const offset = data.timezone?.offset;
  const place = [data.city, data.region, data.country].filter(Boolean).join(', ');
  return [
    ['ip', 'Network', 'your IP address is ' + data.ip],
    ['isp', 'Network', hosting ? 'your traffic leaves through ' + isp + ', a hosting company, which usually means a VPN' : isp && 'your internet comes from ' + isp],
    ['vpn', 'Network', !hosting && Number.isFinite(offset) && offset !== browserOffsetSeconds && 'your clock and your IP address are in different time zones: a VPN, or are you travelling?'],
    ['place', 'Location', place && 'IP lookups place that address around ' + place + ' (a guess, not your door)']
  ].filter(([, , text]) => text).map(([id, group, text]) => ({ id, group, text }));
}

// One small context on its own canvas, let go at once, so phones never load Three.js for this.
function readRenderer() {
  try {
    const gl = document.createElement('canvas').getContext('webgl');
    if (!gl) return '';
    let renderer = gl.getParameter(gl.RENDERER);
    if (renderer === 'WebKit WebGL') {
      const info = gl.getExtension('WEBGL_debug_renderer_info');
      renderer = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : '';
    }
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return renderer || '';
  } catch {
    return '';
  }
}

// The slower details, read together. Anything missing, refused or later than capMs keeps its fallback.
export async function readExtras(nav = navigator, capMs = 800) {
  const cap = new Promise(resolve => setTimeout(resolve, capMs));
  const read = async (ask, fallback) => {
    try {
      return await Promise.race([ask(), cap]) ?? fallback;
    } catch {
      return fallback;
    }
  };
  const [hints, battery, brave] = await Promise.all([
    read(() => nav.userAgentData?.getHighEntropyValues(['platformVersion', 'model']), {}),
    read(() => nav.getBattery?.(), null),
    read(() => nav.brave?.isBrave?.(), false)
  ]);
  return { hints, battery: battery && { level: battery.level, charging: battery.charging }, brave, gpu: readRenderer() };
}

// Finding the visitor, only after they click Find me and say yes to the browser. Nothing here is stored or sent.
const PH_BOX = { south: 4.2, north: 21.3, west: 116, east: 127 };

// A list that cannot load counts as an empty one: then no place is named.
export const loadPlaces = () => import('../data/phTowns.json').then(module => module.default).catch(() => []);

export function askPosition(geo = navigator.geolocation) {
  return new Promise(resolve => {
    if (!geo) { resolve({ status: 'unavailable' }); return; }
    geo.getCurrentPosition(
      ({ coords: { latitude, longitude, accuracy } }) => resolve({ status: 'ok', position: { latitude, longitude, accuracy } }),
      ({ code }) => resolve({ status: code === 1 ? 'denied' : 'unavailable' }),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  });
}

// Haversine, on a round earth.
export function distanceKm(a, b) {
  const rad = degrees => degrees * Math.PI / 180;
  const half = (one, other) => Math.sin(rad(other - one) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(half(a.latitude, b.latitude) + Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) * half(a.longitude, b.longitude)));
}

export function nearestPlace(point, places, { unique = false } = {}) {
  let nearest = null;
  for (const [name, latitude, longitude, shared] of places) {
    if (unique && shared) continue;
    const km = distanceKm(point, { latitude, longitude });
    if (!nearest || km < nearest.km) nearest = { name, km, shared: Boolean(shared), latitude, longitude };
  }
  return nearest;
}

function distanceText(km) {
  const metres = Math.round(km * 100) * 10;
  if (metres < 1000) return metres + ' m';
  return (km < 9.95 ? km.toFixed(1) : Math.round(km)) + ' km';
}

const accuracyText = metres => (Math.round(metres) < 1000 ? Math.round(metres) + ' m' : (metres / 1000).toFixed(1) + ' km');

// "San Isidro" alone could be any of 18, so a shared name also gets its nearest neighbour with a name of its own.
function placeName(place, places) {
  const neighbour = place.shared && nearestPlace(place, places, { unique: true });
  if (!neighbour) return place.name;
  return place.name + ' (the one ' + (neighbour.km < 0.1 ? 'right by ' : distanceText(neighbour.km) + ' from ') + neighbour.name + ')';
}

// `places` may still be loading; it is waited for only when a Philippine place could be named.
export async function placeFacts(position, lookup, places) {
  const { latitude, longitude, accuracy } = position;
  const give = ', give or take ' + accuracyText(accuracy);
  const inBox = latitude >= PH_BOX.south && latitude <= PH_BOX.north && longitude >= PH_BOX.west && longitude <= PH_BOX.east;
  const list = inBox && accuracy <= 5000 ? await places : [];
  const place = nearestPlace(position, list);
  const off = Number.isFinite(lookup?.latitude) && Number.isFinite(lookup?.longitude) && distanceText(distanceKm(position, lookup)) + ' from where your IP address put you';
  const fact = (id, text) => ({ id, group: 'Location', text });
  if (place && place.km <= 25) {
    const where = place.km <= 5 ? 'near ' : distanceText(place.km) + ' from ';
    return [fact('exact-place', 'found you: ' + where + placeName(place, list) + give), ...(off ? [fact('exact-distance', 'that is ' + off)] : [])];
  }
  return [off ? fact('exact-distance', 'found you: ' + off + give) : fact('exact-place', 'found you' + give)];
}
