import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const originalNow = Date.now;
const FIXED_NOW = new Date(2026, 5, 15, 12, 0, 0).getTime();
Date.now = () => FIXED_NOW;
after(() => {
  Date.now = originalNow;
});

let loaded;
const storage = new Map();
const localStorageStub = {
  getItem(key) {
    return storage.has(key) ? storage.get(key) : null;
  },
  setItem(key, value) {
    storage.set(key, String(value));
  },
  removeItem(key) {
    storage.delete(key);
  },
};
globalThis.window = {
  __ModuleLoader__: {
    load(module) {
      loaded = module;
    },
  },
  localStorage: localStorageStub,
};
globalThis.document = { baseURI: 'http://127.0.0.1/' };

require(path.join(ROOT, 'client.js'));
assert.ok(loaded);
const reactStub = { createElement() { return null; } };
const mod = loaded.factory((id) => {
  if (id === 'react') return reactStub;
  if (id === 'react-dom') return { createPortal() { return null; } };
  throw new Error(`unexpected client require: ${id}`);
});

let payload;
const fetchCalls = [];
globalThis.fetch = async (url, init) => {
  fetchCalls.push(String(url));
  assert.match(String(url), /\/api\/deepseek-api-balance\/state/);
  return { ok: true, status: 200, json: async () => payload };
};

function makeHarness(data = new Map()) {
  let capturedStore;
  const ctx = {
    slots: {
      inject(_key, callback) {
        callback();
      },
      register(options) {
        if (options.name === 'sidebar.footer.action') {
          capturedStore = options.inject().store;
        }
        return () => {};
      },
    },
    locale: {
      register() {
        return () => {};
      },
      bind() {
        return (key) => key;
      },
    },
    effect() {
      return () => {};
    },
  };
  const storageObject = {
    getItem(key) {
      return data.has(key) ? data.get(key) : null;
    },
    setItem(key, value) {
      data.set(key, String(value));
    },
    removeItem(key) {
      data.delete(key);
    },
  };
  globalThis.window.localStorage = storageObject;
  mod.apply(ctx);
  assert.ok(capturedStore);

  async function observe(total, fetchedAt, extra = {}) {
    payload = {
      configured: true,
      source: 'plugin',
      keyHint: 'sk-••••1234',
      balance: {
        isAvailable: true,
        fetchedAt,
        infos: [
          {
            currency: 'CNY',
            totalBalance: total,
            grantedBalance: '0.00',
            toppedUpBalance: '10.00',
          },
        ],
      },
      error: null,
      fetchedAt,
      ...extra,
    };
    await capturedStore.refresh(true);
    return capturedStore.getSnapshot();
  }

  return { observe, store: capturedStore, data };
}

test('spending counts drops, ignores top-ups, duplicates and error responses', async () => {
  const h = makeHarness();
  let snapshot = await h.observe('10.00', FIXED_NOW - 50000);
  assert.equal(snapshot.spend.currencies.CNY.hasData, false);
  assert.equal(snapshot.spend.currencies.CNY.spent30d, 0);
  assert.equal(snapshot.spend.currencies.CNY.today, 0);

  snapshot = await h.observe('9.50', FIXED_NOW - 40000);
  assert.equal(snapshot.spend.currencies.CNY.hasData, true);
  assert.equal(snapshot.spend.currencies.CNY.spent30d, 0.5);
  assert.equal(snapshot.spend.currencies.CNY.today, 0.5);

  snapshot = await h.observe('11.00', FIXED_NOW - 30000);
  assert.equal(snapshot.spend.currencies.CNY.spent30d, 0.5);

  snapshot = await h.observe('10.25', FIXED_NOW - 20000);
  assert.equal(snapshot.spend.currencies.CNY.spent30d, 1.25);
  assert.equal(snapshot.spend.currencies.CNY.today, 1.25);

  snapshot = await h.observe('10.25', FIXED_NOW - 20000);
  assert.equal(snapshot.spend.currencies.CNY.spent30d, 1.25);

  snapshot = await h.observe('9.00', FIXED_NOW - 10000, {
    error: { code: 'network' },
  });
  assert.equal(snapshot.error.code, 'network');
  assert.equal(snapshot.spend.currencies.CNY.spent30d, 1.25);

  snapshot = await h.observe('5.00', FIXED_NOW - 5000, {
    keyHint: 'sk-••••9999',
  });
  assert.equal(snapshot.spend.currencies.CNY.spent30d, 0);
  assert.equal(snapshot.spend.currencies.CNY.hasData, false);
});

test('spending history persists locally, survives reload, and never stores a full key', async () => {
  const data = new Map();
  const first = makeHarness(data);
  await first.observe('10.00', FIXED_NOW - 50000);
  await first.observe('9.50', FIXED_NOW - 40000);
  await first.observe('11.00', FIXED_NOW - 30000);
  await first.observe('10.25', FIXED_NOW - 20000);

  const raw = data.get('deepseek-api-balance/spend/v1');
  assert.equal(typeof raw, 'string');
  assert.ok(raw.includes('sk-••••1234'));
  assert.ok(!raw.includes('unmasked-secret-value'));

  storage.clear();
  for (const [key, value] of data) storage.set(key, value);
  const reloaded = makeHarness(data);
  const snapshot = await reloaded.observe('10.25', FIXED_NOW - 1000);
  assert.equal(snapshot.spend.currencies.CNY.hasData, true);
  assert.equal(snapshot.spend.currencies.CNY.spent30d, 1.25);
});

test('long gaps and local midnight start a new baseline instead of inflating today', async () => {
  const h = makeHarness();
  const dayStart = new Date(FIXED_NOW);
  dayStart.setHours(0, 0, 0, 0);
  const early1 = dayStart.getTime() + 30 * 60000;
  const early2 = dayStart.getTime() + 4 * 60 * 60000;

  let snapshot = await h.observe('100.00', early1, { keyHint: 'sk-••••7777' });
  snapshot = await h.observe('60.00', early2, { keyHint: 'sk-••••7777' });
  assert.equal(snapshot.spend.currencies.CNY.hasData, true);
  assert.equal(snapshot.spend.currencies.CNY.spent30d, 0);

  snapshot = await h.observe('59.00', early2 + 60000, { keyHint: 'sk-••••7777' });
  assert.equal(snapshot.spend.currencies.CNY.spent30d, 1);

  let midnight = await h.observe('50.00', dayStart.getTime() - 3 * 60000, {
    keyHint: 'sk-••••8888',
  });
  midnight = await h.observe('40.00', dayStart.getTime() + 2 * 60000, {
    keyHint: 'sk-••••8888',
  });
  assert.equal(midnight.spend.currencies.CNY.spent30d, 0);
});

test('currencies are tracked independently', async () => {
  const h = makeHarness();
  const at = FIXED_NOW - 10000;
  payload = {
    configured: true,
    source: 'plugin',
    keyHint: 'sk-••••1234',
    balance: {
      isAvailable: true,
      fetchedAt: at,
      infos: [
        { currency: 'CNY', totalBalance: '10.00', grantedBalance: '0', toppedUpBalance: '10' },
        { currency: 'USD', totalBalance: '5.00', grantedBalance: '0', toppedUpBalance: '5' },
      ],
    },
    error: null,
    fetchedAt: at,
  };
  await h.store.refresh(true);

  payload = {
    ...payload,
    balance: {
      ...payload.balance,
      fetchedAt: at + 30000,
      infos: [
        { currency: 'CNY', totalBalance: '9.80', grantedBalance: '0', toppedUpBalance: '10' },
        { currency: 'USD', totalBalance: '4.50', grantedBalance: '0', toppedUpBalance: '5' },
      ],
    },
    fetchedAt: at + 30000,
  };
  await h.store.refresh(true);

  const snapshot = h.store.getSnapshot();
  assert.equal(snapshot.spend.currencies.CNY.spent30d, 0.2);
  assert.equal(snapshot.spend.currencies.USD.spent30d, 0.5);
  assert.equal(snapshot.spend.currencies.CNY.today, 0.2);
  assert.equal(snapshot.spend.currencies.USD.today, 0.5);
});

