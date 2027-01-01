import { afterEach, describe, expect, it, vi } from 'vitest';
import { FACT_GROUPS, askPosition, describeBrowser, distanceKm, gpuName, inAppBrowser, loadPlaces, lookupFacts, nearestPlace, placeFacts, readExtras, screenRatio } from '../src/utils/visitorFacts';

const UA = {
  windows: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
  macChrome: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
  macSafari: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Safari/605.1.15',
  iphone: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1',
  iphoneApp: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148',
  android: 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36',
  androidApp: 'Mozilla/5.0 (Linux; Android 14; SM-S918B; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/143.0.0.0 Mobile Safari/537.36',
  linux: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
  firefox: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:146.0) Gecko/20100101 Firefox/146.0'
};
const NOW = new Date(2027, 0, 2, 9, 5);

const facts = ({ agent = UA.windows, nav, extras, visit, referrer = '', screen = { width: 1920, height: 1080 }, devicePixelRatio = 1 } = {}) => describeBrowser({
  nav: { userAgent: agent, language: 'en-PH', maxTouchPoints: 0, ...nav }, screen, devicePixelRatio, referrer, now: NOW,
  extras: { hints: {}, battery: null, brave: false, gpu: '', ...extras },
  visit: { sinceLoadMs: 35000, firstKeyMs: null, deleted: 0, ...visit }
});
const text = (id, options) => facts(options).find(fact => fact.id === id)?.text;

describe('system facts', () => {
  it.each([
    ['Windows 11', UA.windows, { platformVersion: '15.0.0' }, 'you are on Windows 11'],
    ['Windows 11 (first release)', UA.windows, { platformVersion: '13.0.0' }, 'you are on Windows 11'],
    ['Windows 10', UA.windows, { platformVersion: '10.0.0' }, 'you are on Windows 10'],
    ['Windows 7 or 8', UA.windows, { platformVersion: '0.0.0' }, 'you are on Windows'],
    ['no hints', UA.windows, {}, 'you are on Windows'],
    ['macOS', UA.macChrome, { platformVersion: '14.5.0' }, 'you are on macOS 14'],
    ['Android', UA.android, { platformVersion: '14.0.0', model: 'SM-S918B' }, 'you are on Android 14'],
    ['Android without hints', UA.android, {}, 'you are on Android']
  ])('names %s', (_, agent, hints, line) => expect(text('os', { agent, extras: { hints } })).toBe(line));

  it('tells an iPad, an iPhone and a Mac apart', () => {
    expect(text('os', { agent: UA.macSafari, nav: { maxTouchPoints: 5 }, screen: { width: 820, height: 1180 } })).toBe('you are on an iPad');
    expect(text('os', { agent: UA.macSafari })).toBe('you are on macOS');
    expect(text('os', { agent: UA.iphone, nav: { maxTouchPoints: 5 } })).toBe('you are on iOS');
    // An iPhone asking for the desktop site also calls itself a Mac.
    expect(text('os', { agent: UA.macSafari, nav: { maxTouchPoints: 5 }, screen: { width: 393, height: 852 } })).toBe('you are on iOS');
  });

  it('leaves the system out when an Android desktop-site request calls itself Linux', () => {
    expect(text('os', { agent: UA.linux, nav: { maxTouchPoints: 5 } })).toBeUndefined();
    expect(text('os', { agent: UA.linux })).toBe('you are on Linux');
  });

  it('gives the device model only when the browser names it', () => {
    expect(text('model', { agent: UA.android, extras: { hints: { platformVersion: '14.0.0', model: 'SM-S918B' } } })).toBe('your device calls itself SM-S918B');
    expect(text('model', { agent: UA.android })).toBeUndefined();
  });

  it('leaves out the numbers Safari and Brave fake', () => {
    const nav = { hardwareConcurrency: 12, deviceMemory: 8 };
    const extras = { gpu: 'NVIDIA GeForce RTX 3060', battery: { level: 0.43, charging: false } };
    expect(text('cpu', { nav })).toBe('your browser says your processor runs 12 threads at once');
    expect(text('memory', { nav })).toBe('your browser rounds your memory to 8 GB');
    expect(text('cpu', { nav, agent: UA.macSafari })).toBeUndefined();
    expect(text('cpu', { nav, agent: UA.iphone })).toBeUndefined();
    expect(text('cpu', { nav, agent: UA.macSafari.replace('Mac OS X 10_15_7', 'iPad; CPU OS 12_0 like Mac OS X') })).toBeUndefined();
    const brave = facts({ nav, extras: { ...extras, brave: true } }).map(fact => fact.id);
    expect(brave).toEqual(['os', 'browser', 'clock', 'referrer', 'time-here']);
  });

  it.each([
    ['ANGLE (NVIDIA, NVIDIA GeForce RTX 3060 Laptop GPU (0x00002560) Direct3D11 vs_5_0 ps_5_0, D3D11)', 'NVIDIA GeForce RTX 3060 Laptop GPU'],
    ['ANGLE (Intel, Intel(R) UHD Graphics 620 (0x00005917) Direct3D11 vs_5_0 ps_5_0, D3D11)', 'Intel(R) UHD Graphics 620'],
    ['ANGLE (Apple, ANGLE Metal Renderer: Apple M2, Unspecified Version)', 'Apple M2'],
    ['ANGLE (AMD, AMD Radeon RX 580 Series (radeonsi, polaris10, LLVM 15.0.7, DRM 3.49, 6.1.0), OpenGL 4.6)', 'AMD Radeon RX 580 Series'],
    ['ANGLE (NVIDIA, Vulkan 1.3.242 (NVIDIA NVIDIA GeForce RTX 3060 (0x00002504)), NVIDIA-535.54.3.0)', 'NVIDIA GeForce RTX 3060'],
    ['ANGLE (ARM, Mali-G78, OpenGL ES 3.2)', 'Mali-G78'],
    ['Adreno (TM) 740', 'Adreno (TM) 740'],
    ['Mali-G78', 'Mali-G78'],
    ['Apple GPU', ''],
    ['WebKit WebGL', ''],
    ['ANGLE (NVIDIA, NVIDIA GeForce GTX 980 Direct3D11 vs_5_0 ps_5_0), or similar', ''],
    ['Mozilla', ''],
    ['Generic Renderer', ''],
    ['ANGLE (Samsung Xclipse 940) on Vulkan 1.3.264', 'Samsung Xclipse 940'],
    ['ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)', ''],
    ['ANGLE (Microsoft, Microsoft Basic Render Driver (0x0000008C) Direct3D11 vs_5_0 ps_5_0, D3D11)', ''],
    ['', '']
  ])('reads the graphics name from %s', (renderer, name) => expect(gpuName(renderer)).toBe(name));

  it('shows the graphics chip only when there is one to name', () => {
    expect(text('gpu', { extras: { gpu: 'ANGLE (NVIDIA, NVIDIA GeForce RTX 3060 Laptop GPU (0x00002560) Direct3D11 vs_5_0 ps_5_0, D3D11)' } })).toBe('your graphics chip is NVIDIA GeForce RTX 3060 Laptop GPU');
    expect(text('gpu', { extras: { gpu: 'Mozilla' } })).toBeUndefined();
  });

  it.each([
    [1536, 864, 1.25, 'your screen is 1920 × 1080'],
    [393, 852, 3, 'your screen is 1179 × 2556'],
    [1920, 1080, 1, 'your screen is 1920 × 1080'],
    // The browser already rounded these, so the real pixels (1080 × 2400, 2560 × 1440) are a little off.
    [412, 915, 2.625, 'your screen is about 1082 × 2402'],
    [1707, 960, 1.5, 'your screen is about 2561 × 1440']
  ])('turns %i × %i at %f into real pixels', (width, height, devicePixelRatio, line) => expect(text('screen', { screen: { width, height }, devicePixelRatio })).toBe(line));

  it('does not pass off a scaled Apple screen as the panel (a MacBook Air M2 panel is 2560 × 1664)', () => {
    expect(text('screen', { agent: UA.macSafari, screen: { width: 1470, height: 956 }, devicePixelRatio: 2 })).toBe('your browser draws your screen at 2940 × 1912');
    expect(text('screen', { agent: UA.iphone, screen: { width: 375, height: 812 }, devicePixelRatio: 3 })).toBe('your browser draws your screen at 1125 × 2436');
  });

  it('leaves the screen out while the page is zoomed, which changes the pixel ratio', () => {
    expect(screenRatio({ devicePixelRatio: 1, innerWidth: 1920, outerWidth: 1920 })).toBe(1);
    expect(screenRatio({ devicePixelRatio: 1.25, innerWidth: 1000, outerWidth: 1016 })).toBe(1.25);
    expect(screenRatio({ devicePixelRatio: 1.1, innerWidth: 1745, outerWidth: 1920 })).toBe(0);
    expect(screenRatio({ devicePixelRatio: 0.9, innerWidth: 2133, outerWidth: 1920 })).toBe(0);
    expect(text('screen', { devicePixelRatio: 0 })).toBeUndefined();
  });

  it.each([
    [{ level: 0.43, charging: false }, 'your battery is at 43% and not charging'],
    [{ level: 0.43, charging: true }, 'your battery is at 43% and charging'],
    [{ level: 1, charging: true }, undefined],
    [null, undefined]
  ])('reads the battery %o', (battery, line) => expect(text('battery', { extras: { battery } })).toBe(line));

  it.each([
    [UA.windows, 'you browse with Chrome, in en-PH'],
    [UA.windows + ' Edg/143.0.0.0', 'you browse with Edge, in en-PH'],
    [UA.android + ' EdgA/120.0.0.0', 'you browse with Edge, in en-PH'],
    [UA.iphone.replace('Version/18.5', 'Version/18.5 EdgiOS/120.0'), 'you browse with Edge, in en-PH'],
    [UA.android + ' XiaoMi/MiuiBrowser/17.1', 'you browse with Mi Browser, in en-PH'],
    [UA.android.replace('Mobile', 'Mobile DuckDuckGo/5'), 'you browse with DuckDuckGo, in en-PH'],
    [UA.windows.replace('Safari', 'YaBrowser/25.1 Safari'), 'you browse with Yandex, in en-PH'],
    [UA.firefox, 'you browse with Firefox, in en-PH'],
    [UA.macSafari, 'you browse with Safari, in en-PH'],
    [UA.iphoneApp + ' [FBAN/MessengerForiOS;FBAV/500.0]', 'you browse inside Messenger, in en-PH'],
    [UA.iphoneApp + ' Instagram 300.0 (iPhone14,5; iOS 18_5)', 'you browse inside Instagram, in en-PH'],
    [UA.androidApp + ' [FB_IAB/Orca-Android;FBAV/500.0;]', 'you browse inside Messenger, in en-PH'],
    [UA.androidApp + ' [FB_IAB/FB4A;FBAV/500.0;]', 'you browse inside Facebook, in en-PH'],
    // An app nobody can name is not Chrome or Safari.
    [UA.androidApp, 'you browse in en-PH', 'language'],
    [UA.iphoneApp, 'you browse in en-PH', 'language']
  ])('names the browser in %s', (agent, line, id = 'browser') => expect(text(id, { agent })).toBe(line));

  it('names Brave, and does not call an unknown Chromium browser Chrome', () => {
    expect(text('browser', { extras: { brave: true } })).toBe('you browse with Brave, in en-PH');
    expect(text('language', { nav: { userAgentData: { brands: [{ brand: 'Chromium' }, { brand: 'Not_A Brand' }] } } })).toBe('you browse in en-PH');
    expect(text('browser', { nav: { userAgentData: { brands: [{ brand: 'Chromium' }, { brand: 'Google Chrome' }] } } })).toBe('you browse with Chrome, in en-PH');
  });

  it.each([['LinkedInApp/9.1', 'LinkedIn'], ['BytedanceWebview/d8a21c6', 'TikTok'], ['musical_ly_2022', 'TikTok'], ['Line/13.1', 'LINE'], ['Snapchat/12.1', 'Snapchat'], ['Chrome/143', '']])('spots the app in %s', (agent, name) => expect(inAppBrowser(agent)).toBe(name));

  it('tells the visitor their own time', () => {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    expect(text('clock')).toMatch(new RegExp('^your timezone is ' + zone.replace('/', '\\/') + ', so it is 0?9:05.* for you$'));
  });
});

describe('network facts', () => {
  it.each([
    [{ effectiveType: '4g', downlink: 10 }, 'your connection is at least 10 Mbps (browsers stop counting at 10)'],
    // Chromium gives made-up speeds near 1.5 and 2.7 until it has measured enough, so only its 10 counts.
    [{ downlink: 1.45, type: 'cellular' }, 'your connection is on mobile data'],
    [{ effectiveType: '4g', downlink: 1.55 }, undefined],
    [{ downlink: 10, type: 'wifi', saveData: true }, 'your connection is on Wi-Fi, at least 10 Mbps (browsers stop counting at 10), with Data Saver on'],
    [{ saveData: true }, 'your connection has Data Saver on'],
    [{}, undefined]
  ])('describes the connection %o', (connection, line) => expect(text('connection', { nav: { connection } })).toBe(line));

  const lookup = { success: true, ip: '203.0.113.7', city: 'Quezon City', region: 'Metro Manila', country: 'Philippines', latitude: 14.676, longitude: 121.0437, connection: { isp: 'Example Fiber', type: 'isp' }, timezone: { offset: 28800 } };
  const ip = { id: 'ip', group: 'Network', text: 'your IP address is 203.0.113.7' };
  const place = { id: 'place', group: 'Location', text: 'IP lookups place that address around Quezon City, Metro Manila, Philippines (a guess, not your door)' };

  it('calls the internet-address spot a guess', () => {
    expect(lookupFacts(lookup, 28800)).toEqual([ip, { id: 'isp', group: 'Network', text: 'your internet comes from Example Fiber' }, place]);
  });

  it('hints at a VPN when the clock and the address disagree', () => {
    expect(lookupFacts(lookup, -28800).find(fact => fact.id === 'vpn')).toEqual({ id: 'vpn', group: 'Network', text: 'your clock and your IP address are in different time zones: a VPN, or are you travelling?' });
    expect(lookupFacts({ ...lookup, timezone: undefined }, 0).map(fact => fact.id)).toEqual(['ip', 'isp', 'place']);
  });

  it('names a hosting company once, without a second VPN line', () => {
    expect(lookupFacts({ ...lookup, connection: { isp: 'Example Host', type: 'hosting' } }, -28800)).toEqual([ip, { id: 'isp', group: 'Network', text: 'your traffic leaves through Example Host, a hosting company, which usually means a VPN' }, place]);
  });

  it('says nothing when the lookup fails', () => {
    expect(lookupFacts({ success: false }, 28800)).toEqual([]);
    expect(lookupFacts(null, 28800)).toEqual([]);
  });
});

describe('this visit', () => {
  it.each([
    ['https://www.linkedin.com/feed/', UA.windows, 'you came from www.linkedin.com'],
    ['', UA.iphoneApp + ' [FBAN/MessengerForiOS]', 'you tapped a link inside Messenger'],
    ['', UA.windows, 'no referrer: you typed the address, used a bookmark, or tapped a link in an app or email']
  ])('reads the referrer "%s"', (referrer, agent, line) => expect(text('referrer', { referrer, agent })).toBe(line));

  it.each([
    [245000, 'you have been on this site for 4 minutes'],
    [35000, 'you have been on this site for 35 seconds'],
    [60000, 'you have been on this site for 1 minute'],
    [119000, 'you have been on this site for 1 minute']
  ])('counts %i ms on the site', (sinceLoadMs, line) => expect(text('time-here', { visit: { sinceLoadMs } })).toBe(line));

  it.each([
    [6200, 9, 'you waited 6 seconds before typing, and deleted 9 letters on the way'],
    [400, 1, 'you started typing right away, and deleted 1 letter on the way'],
    [6200, 0, 'you waited 6 seconds before typing'],
    [1000, 0, 'you waited 1 second before typing'],
    [null, 3, undefined]
  ])('reads a first key at %s ms with %i deleted', (firstKeyMs, deleted, line) => expect(text('hesitation', { visit: { firstKeyMs, deleted } })).toBe(line));
});

it('shows a Safari visitor only what Safari tells the truth about', () => {
  const list = describeBrowser({
    nav: { userAgent: UA.macSafari, maxTouchPoints: 0, hardwareConcurrency: 8, language: 'en-US' },
    screen: { width: 1440, height: 900 }, devicePixelRatio: 2, referrer: '', now: NOW,
    extras: { hints: {}, battery: null, brave: false, gpu: 'Apple GPU' }, visit: { sinceLoadMs: 35000, firstKeyMs: 6200, deleted: 0 }
  });
  expect(list.map(fact => fact.id)).toEqual(['os', 'screen', 'browser', 'clock', 'referrer', 'time-here', 'hesitation']);
  expect(list.filter(fact => fact.id !== 'clock').map(fact => fact.text)).toEqual([
    'you are on macOS', 'your browser draws your screen at 2880 × 1800', 'you browse with Safari, in en-US',
    'no referrer: you typed the address, used a bookmark, or tapped a link in an app or email',
    'you have been on this site for 35 seconds', 'you waited 6 seconds before typing'
  ]);
});

it('keeps the facts in the order of the sheet', () => {
  const groups = facts({ nav: { connection: { downlink: 10 } } }).map(fact => FACT_GROUPS.indexOf(fact.group));
  expect(groups).toEqual([...groups].sort());
  expect(FACT_GROUPS).toEqual(['System', 'Network', 'Location', 'This visit']);
});

describe('readExtras', () => {
  afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks(); });
  const canvas = gl => vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(gl);

  it('reads hints, battery, Brave and the graphics name, then lets the context go', async () => {
    const loseContext = vi.fn();
    canvas({ RENDERER: 7937, getParameter: name => (name === 37446 ? 'Mali-G78' : 'WebKit WebGL'), getExtension: name => (name === 'WEBGL_lose_context' ? { loseContext } : { UNMASKED_RENDERER_WEBGL: 37446 }) });
    const nav = {
      userAgentData: { getHighEntropyValues: vi.fn(async () => ({ platformVersion: '14.0.0', model: 'SM-S918B' })) },
      getBattery: async () => ({ level: 0.43, charging: false }), brave: { isBrave: async () => true }
    };
    expect(await readExtras(nav)).toEqual({ hints: { platformVersion: '14.0.0', model: 'SM-S918B' }, battery: { level: 0.43, charging: false }, brave: true, gpu: 'Mali-G78' });
    expect(nav.userAgentData.getHighEntropyValues).toHaveBeenCalledWith(['platformVersion', 'model']);
    expect(loseContext).toHaveBeenCalledTimes(1);
  });

  it('falls back when the browser has none of it or refuses', async () => {
    canvas(null);
    const empty = { hints: {}, battery: null, brave: false, gpu: '' };
    expect(await readExtras({})).toEqual(empty);
    expect(await readExtras({ userAgentData: { getHighEntropyValues: () => { throw new Error('no'); } }, getBattery: async () => { throw new Error('no'); } })).toEqual(empty);
  });

  it('stops waiting after 800 ms', async () => {
    vi.useFakeTimers();
    canvas(null);
    const never = () => new Promise(() => {});
    const done = vi.fn();
    readExtras({ userAgentData: { getHighEntropyValues: never }, getBattery: never }).then(done);
    await vi.advanceTimersByTimeAsync(799);
    expect(done).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    expect(done).toHaveBeenCalledWith({ hints: {}, battery: null, brave: false, gpu: '' });
  });
});

// One degree of latitude is 111.195 km.
describe('finding the visitor', () => {
  const at = (latitude, longitude, accuracy) => ({ latitude, longitude, accuracy });
  const towns = [['Alpha', 14, 121], ['Beta', 14.1, 121]];
  const texts = async (...args) => (await placeFacts(...args)).map(fact => fact.text);

  it('measures the distance between two spots', () => {
    expect(distanceKm(at(10, 123), at(10.05, 123))).toBeCloseTo(5.56, 2);
    expect(distanceKm(at(14, 121), at(14.1, 121))).toBeCloseTo(11.12, 2);
    // Along the 60th parallel a degree of longitude is half as long: 55.6 km.
    expect(distanceKm(at(60, 10), at(60, 11))).toBeCloseTo(55.6, 1);
  });

  it('finds the nearest place, or the nearest one with a name of its own', () => {
    expect(nearestPlace(at(14.01, 121), towns)).toMatchObject({ name: 'Alpha', km: expect.closeTo(1.11, 2), shared: false });
    expect(nearestPlace(at(14, 121), [['San Isidro', 14, 121, 1], ['Cabiao', 14.03, 121]], { unique: true })).toMatchObject({ name: 'Cabiao', km: expect.closeTo(3.34, 2), shared: false });
    expect(nearestPlace(at(14, 121), [])).toBeNull();
  });

  it('names a place up to 25 km away and gives its distance past 5 km', async () => {
    expect(await texts(at(14.01, 121, 20), null, towns)).toEqual(['found you: near Alpha, give or take 20 m']);
    expect(await texts(at(14.3, 121, 20), null, towns)).toEqual(['found you: 22 km from Beta, give or take 20 m']);
    expect(await texts(at(14.4, 121, 20), null, towns)).toEqual(['found you, give or take 20 m']);
  });

  it.each([
    // 0.044 and 0.046 degrees are 4.9 and 5.1 km; 0.224 and 0.226 are 24.9 and 25.1 km.
    [14.144, 'found you: near Beta, give or take 20 m'], [14.146, 'found you: 5.1 km from Beta, give or take 20 m'],
    [14.324, 'found you: 25 km from Beta, give or take 20 m'], [14.326, 'found you, give or take 20 m']
  ])('keeps the 5 km and 25 km limits at latitude %s', async (latitude, line) => expect(await texts(at(latitude, 121, 20), null, towns)).toEqual([line]));

  it.each([
    // Town halls, from the far north to the far south and west.
    ['Basco', 20.449, 121.97], ['Baguio', 16.4134, 120.591], ['Cebu City', 10.293, 123.902], ['Davao', 7.0648, 125.608], ['Puerto Princesa', 9.739, 118.735], ['Bongao', 5.029, 119.773]
  ])('names the right place at the town hall of %s', async (name, latitude, longitude) => {
    expect(await texts(at(latitude, longitude, 20), null, loadPlaces())).toEqual([expect.stringMatching(new RegExp('^found you: near ' + name + '( City)?, give or take 20 m$'))]);
  });

  it('says which one when places share a name', async () => {
    const shared = [['San Isidro', 14, 121, 1], ['Cabiao', 14.03, 121], ['San Isidro', 16, 122, 1]];
    expect(await texts(at(14.001, 121, 20), null, shared)).toEqual(['found you: near San Isidro (the one 3.3 km from Cabiao), give or take 20 m']);
    expect(await texts(at(14.001, 121, 20), null, [['Santa Cruz', 14, 121, 1], ['Quiapo', 14, 121]])).toEqual(['found you: near Santa Cruz (the one right by Quiapo), give or take 20 m']);
  });

  it('adds how far off the IP address was', async () => {
    expect(await placeFacts(at(14.01, 121, 20), at(14.2, 121), towns)).toEqual([
      { id: 'exact-place', group: 'Location', text: 'found you: near Alpha, give or take 20 m' },
      { id: 'exact-distance', group: 'Location', text: 'that is 21 km from where your IP address put you' }
    ]);
    expect(await texts(at(14.01, 121, 20), at(14.0131, 121), towns)).toContain('that is 340 m from where your IP address put you');
  });

  it('gives only the distance outside the Philippines, without waiting for the list', async () => {
    expect(await placeFacts(at(48.85, 2.35, 35), at(48.9, 2.35), new Promise(() => {}))).toEqual([
      { id: 'exact-distance', group: 'Location', text: 'found you: 5.6 km from where your IP address put you, give or take 35 m' }
    ]);
    expect(await placeFacts(at(48.85, 2.35, 35), {}, towns)).toEqual([{ id: 'exact-place', group: 'Location', text: 'found you, give or take 35 m' }]);
  });

  it('names no place near Sabah, or from a fix vaguer than 5 km', async () => {
    expect(await texts(at(6, 116.1, 20), at(6.05, 116.1), towns)).toEqual(['found you: 5.6 km from where your IP address put you, give or take 20 m']);
    expect(await texts(at(14.01, 121, 5000), null, towns)).toEqual(['found you: near Alpha, give or take 5.0 km']);
    expect(await texts(at(14.01, 121, 6000), null, towns)).toEqual(['found you, give or take 6.0 km']);
    expect(await texts(at(14.01, 121, 999.6), null, towns)).toEqual(['found you: near Alpha, give or take 1.0 km']);
  });

  it('ships the GeoNames list for the Philippines', async () => {
    const places = await loadPlaces();
    expect(places).toHaveLength(4523);
    expect(places.filter(place => place[3])).toHaveLength(1273);
    // Rizal Park, Manila: 14.5826, 120.9787.
    expect(nearestPlace(at(14.5826, 120.9787), places).km).toBeLessThan(2);
  });

  it('asks the browser for a fresh, exact spot and keeps only three numbers', async () => {
    const getCurrentPosition = vi.fn(done => done({ coords: { latitude: 14, longitude: 121, accuracy: 20, altitude: 5, speed: 1 } }));
    expect(await askPosition({ getCurrentPosition })).toEqual({ status: 'ok', position: { latitude: 14, longitude: 121, accuracy: 20 } });
    expect(getCurrentPosition.mock.calls[0][2]).toEqual({ enableHighAccuracy: true, timeout: 10000, maximumAge: 0 });
  });

  it.each([[1, 'denied'], [2, 'unavailable'], [3, 'unavailable']])('reads refusal code %i as %s', async (code, status) => {
    expect(await askPosition({ getCurrentPosition: (done, fail) => fail({ code }) })).toEqual({ status });
  });

  it('counts a browser without location as unavailable', async () => expect(await askPosition(undefined)).toEqual({ status: 'unavailable' }));
});
