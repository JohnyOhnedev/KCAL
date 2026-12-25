/* KCAL web host bridge — feeds the browser's storage, clock, files, network and
   sharing capabilities into the Blood/Wasm application (kcal.wasm), then boots
   the Blood UI runtime (host.js). Everything is local; no accounts, no servers. */

const STORAGE_KEY = 'kcal-v1';
const te = new TextEncoder();
const td = new TextDecoder('utf-8', { ignoreBOM: true });
const THEME_COLORS = {
  dark: '#0B0B0D', light: '#F5F5F7', midnight: '#070B18', forest: '#09100C', ember: '#120A08',
};

const bridge = {
  exports: null,
  foods: new Uint8Array(0),
  installPrompt: null,
  pick: { status: 0, bytes: new Uint8Array(0), input: null },
  http: { status: 0, bytes: new Uint8Array(0), token: 0 },
};

const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)
  || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isAndroid = /Android/i.test(navigator.userAgent);
const isStandalone = () => (window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true);

function applyTheme(theme) {
  if (!theme || !(theme in THEME_COLORS)) return;
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', THEME_COLORS[theme]);
}

function applyThemeFromRaw(raw) {
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.theme === 'string') applyTheme(parsed.theme);
  } catch {}
}

// React to every persisted state change so the browser chrome and HTML text
// fields follow KCAL's current theme.
try {
  const rawSet = Storage.prototype.setItem;
  Storage.prototype.setItem = function (key, value) {
    rawSet.call(this, key, value);
    if (key === STORAGE_KEY) applyThemeFromRaw(String(value));
  };
} catch {}
try {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) applyThemeFromRaw(raw);
} catch {}

/* ---- Wasm memory helpers -------------------------------------------------- */

function mem() {
  const e = bridge.exports;
  if (!e || !e.memory) return new Uint8Array(0);
  return new Uint8Array(e.memory.buffer);
}

function readStr(ptr, len) {
  if (!(len > 0) || !(ptr >= 0)) return '';
  const m = mem();
  if (ptr + len > m.length) return '';
  return td.decode(m.subarray(ptr, ptr + len));
}

function writeBytes(ptr, cap, src) {
  if (!(cap > 0) || !(ptr > 0) || src.length === 0) return 0;
  const m = mem();
  if (ptr + cap > m.length) return 0;
  const n = Math.min(cap, src.length);
  m.set(src.subarray(0, n), ptr);
  return n;
}

/* ---- Environment / clock -------------------------------------------------- */

function host_env(kind) {
  switch (kind) {
    case 0: return new Date().getHours();
    case 1: return isStandalone() ? 1 : 0;
    case 2: return isIOS ? 1 : 0;
    case 3: return isAndroid ? 1 : 0;
    case 4: return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 1 : 0;
    default: return 0;
  }
}

function host_date(offset, outPtr, outLen) {
  try {
    const now = new Date();
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + (offset | 0));
    const s = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const bytes = te.encode(s);
    writeBytes(outPtr, outLen, bytes);
    return bytes.length;
  } catch {
    return 0;
  }
}

/* ---- Persistence ---------------------------------------------------------- */

function host_load(outPtr, outLen, keyPtr, keyLen) {
  let raw = null;
  try { raw = localStorage.getItem(readStr(keyPtr, keyLen)); } catch { return 0; }
  if (raw == null || raw.length === 0) return 0;
  const bytes = te.encode(raw);
  if (outLen > 0) writeBytes(outPtr, outLen, bytes);
  return bytes.length;
}

function host_save(keyPtr, keyLen, valPtr, valLen) {
  try {
    localStorage.setItem(readStr(keyPtr, keyLen), readStr(valPtr, valLen));
    return 1;
  } catch {
    return 0;
  }
}

/* ---- Bundled food table --------------------------------------------------- */

function host_asset_len() { return bridge.foods.length; }

function host_asset_read(offset, outPtr, outLen) {
  const src = bridge.foods;
  const off = offset | 0;
  if (off < 0 || off >= src.length || !(outLen > 0)) return 0;
  const chunk = src.subarray(off, Math.min(src.length, off + outLen));
  const m = mem();
  if (outPtr <= 0 || outPtr + chunk.length > m.length) return 0;
  m.set(chunk, outPtr);
  return chunk.length;
}

/* ---- Clipboard, files, sharing -------------------------------------------- */

function host_copy(ptr, len) {
  const text = readStr(ptr, len);
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
      return 1;
    }
  } catch {}
  return 0;
}

function host_download(namePtr, nameLen, dataPtr, dataLen) {
  try {
    const name = readStr(namePtr, nameLen) || 'kcal-backup.json';
    const data = readStr(dataPtr, dataLen);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.rel = 'noopener';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 15000);
    return 1;
  } catch {
    return 0;
  }
}

function host_share(titlePtr, titleLen, textPtr, textLen) {
  const title = readStr(titlePtr, titleLen);
  const text = readStr(textPtr, textLen);
  try {
    if (typeof navigator.share === 'function') {
      navigator.share({ title, text }).catch(() => {});
      return 1;
    }
  } catch {}
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
      return 1;
    }
  } catch {}
  return 0;
}

function ensurePickInput() {
  if (bridge.pick.input) return bridge.pick.input;
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json,application/json,text/plain';
  input.style.display = 'none';
  input.setAttribute('aria-hidden', 'true');
  input.tabIndex = -1;
  input.addEventListener('change', () => {
    const file = input.files && input.files[0];
    if (!file) { bridge.pick.status = 0; bridge.pick.bytes = new Uint8Array(0); return; }
    const token = ++pickSeq;
    file.arrayBuffer().then(buf => {
      if (token !== pickSeq) return;
      bridge.pick.bytes = new Uint8Array(buf);
      bridge.pick.status = 1;
    }).catch(() => {
      if (token !== pickSeq) return;
      bridge.pick.status = -1;
      bridge.pick.bytes = new Uint8Array(0);
    });
    input.value = '';
  });
  input.addEventListener('cancel', () => {
    pickSeq++;
    bridge.pick.status = 0;
    bridge.pick.bytes = new Uint8Array(0);
  });
  document.body.appendChild(input);
  bridge.pick.input = input;
  return input;
}

let pickSeq = 0;

function host_pick_start() {
  try {
    const input = ensurePickInput();
    pickSeq++;
    bridge.pick.status = 0;
    bridge.pick.bytes = new Uint8Array(0);
    input.value = '';
    input.click();
    return 1;
  } catch {
    return 0;
  }
}

function host_pick_status() { return bridge.pick.status; }
function host_pick_len() { return bridge.pick.status === 1 ? bridge.pick.bytes.length : 0; }

function host_pick_read(offset, outPtr, outLen) {
  const src = bridge.pick.bytes;
  const off = offset | 0;
  if (bridge.pick.status !== 1 || off < 0 || off >= src.length || !(outLen > 0)) return 0;
  const chunk = src.subarray(off, Math.min(src.length, off + outLen));
  const m = mem();
  if (outPtr <= 0 || outPtr + chunk.length > m.length) return 0;
  m.set(chunk, outPtr);
  return chunk.length;
}

function host_pick_clear() {
  pickSeq++;
  bridge.pick.status = 0;
  bridge.pick.bytes = new Uint8Array(0);
  return 1;
}

/* ---- Haptics, install, outbound links ------------------------------------- */

function host_vibrate(ms) {
  try {
    if (typeof navigator.vibrate === 'function') { navigator.vibrate(ms | 0); return 1; }
  } catch {}
  return 0;
}

function host_install() {
  const prompt = bridge.installPrompt;
  if (!prompt) return 0;
  bridge.installPrompt = null;
  try {
    prompt.prompt();
    prompt.userChoice?.catch?.(() => {});
    return 1;
  } catch {
    return 0;
  }
}

function host_open_url(ptr, len) {
  try {
    const url = readStr(ptr, len);
    if (!/^https?:\/\//i.test(url)) return 0;
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
    return 1;
  } catch {
    return 0;
  }
}

/* ---- Network lookups (GitHub releases + Open Food Facts) ------------------ */

function host_http_start(urlPtr, urlLen, mode) {
  const url = readStr(urlPtr, urlLen);
  bridge.http.token++;
  const token = bridge.http.token;
  bridge.http.status = 0;
  bridge.http.bytes = new Uint8Array(0);
  if (!url) { bridge.http.status = -1; return 0; }
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => { try { ctrl.abort(); } catch {} }, 18000) : 0;
  try {
    fetch(url, {
      method: 'GET',
      cache: 'no-store',
      signal: ctrl ? ctrl.signal : undefined,
      headers: { Accept: 'application/json' },
    }).then(res => res.arrayBuffer()).then(buf => {
      if (timer) clearTimeout(timer);
      if (bridge.http.token !== token) return;
      bridge.http.bytes = new Uint8Array(buf);
      bridge.http.status = 2;
    }).catch(() => {
      if (timer) clearTimeout(timer);
      if (bridge.http.token !== token) return;
      bridge.http.bytes = new Uint8Array(0);
      bridge.http.status = -1;
    });
  } catch {
    if (timer) clearTimeout(timer);
    bridge.http.status = -1;
    return 0;
  }
  return 1;
}

function host_http_status() { return bridge.http.status; }
function host_http_len() { return bridge.http.status === 2 ? bridge.http.bytes.length : 0; }

function host_http_read(offset, outPtr, outLen) {
  const src = bridge.http.bytes;
  const off = offset | 0;
  if (bridge.http.status !== 2 || off < 0 || off >= src.length || !(outLen > 0)) return 0;
  const chunk = src.subarray(off, Math.min(src.length, off + outLen));
  const m = mem();
  if (outPtr <= 0 || outPtr + chunk.length > m.length) return 0;
  m.set(chunk, outPtr);
  return chunk.length;
}

function host_http_clear() {
  bridge.http.token++;
  bridge.http.status = 0;
  bridge.http.bytes = new Uint8Array(0);
  return 1;
}

/* ---- Install the bridge before the Blood runtime loads -------------------- */

globalThis.__bloodImports = {
  env: {
    host_now_ms: () => Date.now(),
    host_load,
    host_save,
    host_date,
    host_asset_len,
    host_asset_read,
    host_copy,
    host_download,
    host_share,
    host_pick_start,
    host_pick_status,
    host_pick_len,
    host_pick_read,
    host_pick_clear,
    host_vibrate,
    host_http_start,
    host_http_status,
    host_http_len,
    host_http_read,
    host_http_clear,
    host_install,
    host_env,
    host_open_url,
  },
};

globalThis.__bloodOnInstance = (exports) => {
  bridge.exports = exports;
};

/* ---- Bootstrapping -------------------------------------------------------- */

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  bridge.installPrompt = e;
});

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
if (navigator.storage && navigator.storage.persist) {
  try { navigator.storage.persist().catch(() => {}); } catch {}
}

function showBootError(err) {
  const el = document.getElementById('boot-error');
  if (!el) return;
  el.hidden = false;
  el.textContent = `KCAL couldn't start here: ${err && err.message ? err.message : err}`;
}

async function loadFonts() {
  if (!document.fonts || !document.fonts.load) return;
  const wants = [
    '400 14px Manrope', '500 14px Manrope', '600 14px Manrope', '700 14px Manrope',
    '500 14px "Noto Sans Malayalam"', '600 14px "Noto Sans Malayalam"',
  ];
  const loads = wants.map(f => document.fonts.load(f).catch(() => {}));
  await Promise.race([
    Promise.all(loads),
    new Promise(resolve => setTimeout(resolve, 1800)),
  ]);
}

async function loadFoods() {
  try {
    const res = await fetch('foods.kcal', { cache: 'force-cache' });
    if (!res.ok) return;
    bridge.foods = new Uint8Array(await res.arrayBuffer());
  } catch {}
}

function tapBoot() {
  const surface = document.getElementById('surface');
  if (!surface) return;
  const rect = surface.getBoundingClientRect();
  if (!(rect.width > 0 && rect.height > 0)) return;
  // The invisible Boot hotspot sits at the top-left 2x2 corner of the UI.
  const clientX = rect.left + 1;
  const clientY = rect.top + 1;
  const base = {
    bubbles: true, cancelable: true, composed: true,
    clientX, clientY, screenX: clientX, screenY: clientY,
    pointerId: 1, pointerType: 'mouse', isPrimary: true, button: 0,
  };
  try {
    surface.dispatchEvent(new PointerEvent('pointerdown', { ...base, buttons: 1 }));
    surface.dispatchEvent(new PointerEvent('pointerup', { ...base, buttons: 0 }));
  } catch {}
}

function scheduleBootTap() {
  let tries = 0;
  const poll = () => {
    const access = document.getElementById('access');
    const ready = access && access.childElementCount > 0;
    if (ready || tries > 120) {
      requestAnimationFrame(() => {
        tapBoot();
        setTimeout(tapBoot, 250);
        setTimeout(tapBoot, 800);
      });
      return;
    }
    tries++;
    setTimeout(poll, 40);
  };
  poll();
}

async function boot() {
  await Promise.all([loadFonts(), loadFoods()]);
  try {
    await import('./host.js');
    scheduleBootTap();
  } catch (err) {
    showBootError(err);
  }
}

boot().catch(showBootError);
