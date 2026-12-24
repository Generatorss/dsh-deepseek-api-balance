import test from 'node:test';
import assert from 'node:assert/strict';

import { apply, inject } from '../index.js';

const API_ROOT = '/api/deepseek-api-balance';
const BALANCE_URL = 'https://api.deepseek.com/user/balance';
const KEY_RECORD = 'deepseek-api-balance/api-key';

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

function balanceResponse(overrides = {}) {
  return jsonResponse({
    is_available: true,
    balance_infos: [
      {
        currency: 'CNY',
        total_balance: '110.00',
        granted_balance: '10.00',
        topped_up_balance: '100.00',
      },
    ],
    ...overrides,
  });
}

function makeHarness(t, options = {}) {
  const realFetch = globalThis.fetch;
  const fetchCalls = [];
  let record = options.storedKey
    ? { kind: 'api-key', key: options.storedKey }
    : null;
  const shared = options.sharedKey ?? null;
  const routes = new Map();

  globalThis.fetch = async (url, init) => {
    fetchCalls.push({ url: String(url), init });
    if (options.respond) return options.respond(String(url), init, fetchCalls.length);
    return balanceResponse();
  };
  t.after(() => {
    globalThis.fetch = realFetch;
  });

  const credentials = {
    async readRecord(key) {
      assert.equal(key, KEY_RECORD);
      return record ? { ...record } : null;
    },
    async modifyRecord(key, update) {
      assert.equal(key, KEY_RECORD);
      const next = await update(record);
      assert.ok(next && typeof next === 'object');
      record = { ...next };
    },
    async deleteRecord(key) {
      assert.equal(key, KEY_RECORD);
      record = null;
    },
    async resolve(reference) {
      assert.equal(reference, 'DEEPSEEK_API_KEY');
      return shared === null ? null : { value: shared };
    },
  };

  const ctx = {
    credentials,
    connection: {
      fetch: {
        register(route) {
          routes.set(route.path, route);
          return () => {};
        },
      },
    },
    effect(fn) {
      fn();
      return () => {};
    },
  };
  apply(ctx);

  async function call(path, init = {}) {
    const route = routes.get(`${API_ROOT}${path.split('?')[0]}`);
    assert.ok(route, `route ${path} is registered`);
    const request = new Request(`http://localhost${API_ROOT}${path}`, {
      method: init.method ?? 'GET',
      headers: init.body === undefined ? undefined : { 'content-type': 'application/json' },
      body: init.body === undefined ? undefined : JSON.stringify(init.body),
    });
    const response = await route.fetch(request);
    return { status: response.status, body: await response.json() };
  }

  return {
    fetchCalls,
    routes,
    get record() {
      return record;
    },
    call,
    state: (refresh = false) => call(`/state${refresh ? '?refresh=1' : ''}`),
    save: (key) => call('/key', { method: 'POST', body: { key } }),
  };
}

test('host declares the expected services and routes', (t) => {
  assert.deepEqual(inject, ['credentials', 'connection']);
  const h = makeHarness(t);
  assert.deepEqual([...h.routes.keys()].sort(), [
    `${API_ROOT}/key`,
    `${API_ROOT}/state`,
  ]);
  for (const route of h.routes.values()) {
    assert.equal(route.requestBody, 'buffered');
    assert.equal(route.fetch.length, 1);
  }
});

test('state is unconfigured when neither plugin nor shared key exists', async (t) => {
  const h = makeHarness(t);
  const result = await h.state();
  assert.equal(result.status, 200);
  assert.deepEqual(result.body, {
    configured: false,
    source: null,
    keyHint: null,
    balance: null,
    error: null,
    fetchedAt: null,
  });
  assert.equal(h.fetchCalls.length, 0);
});

test('state falls back to the shared DEEPSEEK_API_KEY and normalizes balance', async (t) => {
  const h = makeHarness(t, { sharedKey: 'test-shared-key-12345678' });
  const result = await h.state();
  assert.equal(result.status, 200);
  assert.equal(result.body.configured, true);
  assert.equal(result.body.source, 'shared');
  assert.equal(result.body.keyHint, 'tes••••5678');
  assert.equal(result.body.error, null);
  assert.equal(typeof result.body.fetchedAt, 'number');
  assert.equal(result.body.balance.isAvailable, true);
  assert.deepEqual(result.body.balance.infos, [
    {
      currency: 'CNY',
      totalBalance: '110.00',
      grantedBalance: '10.00',
      toppedUpBalance: '100.00',
    },
  ]);
  assert.equal(h.fetchCalls.length, 1);
  assert.equal(h.fetchCalls[0].url, BALANCE_URL);
  assert.equal(h.fetchCalls[0].init.method, 'GET');
  assert.equal(h.fetchCalls[0].init.headers.authorization, 'Bearer test-shared-key-12345678');
});

test('saving a key probes it, stores it and prefers it over the shared key', async (t) => {
  const h = makeHarness(t, { sharedKey: 'test-shared-key-12345678' });
  const saved = await h.save('test-plugin-key-12345678');
  assert.equal(saved.status, 200);
  assert.deepEqual(saved.body, { ok: true });
  assert.deepEqual(h.record, { kind: 'api-key', key: 'test-plugin-key-12345678' });
  assert.equal(h.fetchCalls[0].init.headers.authorization, 'Bearer test-plugin-key-12345678');

  const state = await h.state();
  assert.equal(state.body.source, 'plugin');
  assert.equal(state.body.configured, true);
  assert.equal(state.body.keyHint, 'tes••••5678');
  assert.equal(state.body.balance.infos[0].totalBalance, '110.00');
});

test('an explicitly rejected key does not replace a working saved key', async (t) => {
  const h = makeHarness(t, {
    storedKey: 'test-old-key-12345678',
    respond: (_url, init) => {
      const auth = init.headers.authorization;
      return auth === 'Bearer test-old-key-12345678'
        ? balanceResponse()
        : jsonResponse({ error: { message: 'invalid key' } }, 401);
    },
  });

  const saved = await h.save('test-new-key-12345678');
  assert.equal(saved.status, 400);
  assert.deepEqual(saved.body, { error: 'invalid-key' });
  assert.equal(h.record.key, 'test-old-key-12345678');

  const state = await h.state();
  assert.equal(state.body.source, 'plugin');
  assert.equal(state.body.error, null);
  assert.equal(state.body.balance.infos[0].totalBalance, '110.00');
});

test('a network failure during the probe does not block saving a formatted key', async (t) => {
  const h = makeHarness(t, {
    respond: () => Promise.reject(new Error('offline')),
  });
  const saved = await h.save('test-offline-key-12345678');
  assert.equal(saved.status, 200);
  assert.deepEqual(saved.body, { ok: true });
  assert.equal(h.record.key, 'test-offline-key-12345678');

  const state = await h.state();
  assert.equal(state.body.configured, true);
  assert.equal(state.body.source, 'plugin');
  assert.equal(state.body.balance, null);
  assert.deepEqual(state.body.error, { code: 'network' });
});

test('invalid key payloads are rejected without touching the credential store', async (t) => {
  const h = makeHarness(t);
  const wrongType = await h.call('/key', { method: 'POST', body: { key: 42 } });
  assert.equal(wrongType.status, 400);
  assert.deepEqual(wrongType.body, { error: 'invalid-body' });

  const withSpace = await h.save('sk-has space-12345678');
  assert.equal(withSpace.status, 400);
  assert.deepEqual(withSpace.body, { error: 'invalid-key-format' });
  assert.equal(h.record, null);
  assert.equal(h.fetchCalls.length, 0);

  const empty = await h.call('/key', { method: 'POST', body: {} });
  assert.equal(empty.status, 400);
  assert.deepEqual(empty.body, { error: 'invalid-body' });
});

test('errors are mapped and the last known balance is kept as stale', async (t) => {
  let mode = 'ok';
  const h = makeHarness(t, {
    sharedKey: 'test-shared-key-12345678',
    respond: () => {
      if (mode === 'ok') return balanceResponse();
      if (mode === 'rate-limit') return jsonResponse({ error: 'slow down' }, 429);
      if (mode === 'server') return jsonResponse({ error: 'down' }, 503);
      if (mode === 'auth') return jsonResponse({ error: 'bad key' }, 401);
      return Promise.reject(new Error('offline'));
    },
  });

  const initial = await h.state();
  assert.equal(initial.body.status, undefined);
  assert.equal(initial.body.error, null);
  const firstBalance = initial.body.balance;
  assert.equal(firstBalance.infos[0].totalBalance, '110.00');

  mode = 'rate-limit';
  const limited = await h.state(true);
  assert.deepEqual(limited.body.error, { code: 'rate-limit', status: 429 });
  assert.equal(limited.body.balance.fetchedAt, firstBalance.fetchedAt);

  mode = 'server';
  const server = await h.state(true);
  assert.deepEqual(server.body.error, { code: 'server-error', status: 503 });
  assert.equal(server.body.balance.fetchedAt, firstBalance.fetchedAt);

  mode = 'network';
  const network = await h.state(true);
  assert.deepEqual(network.body.error, { code: 'network' });
  assert.equal(network.body.balance.fetchedAt, firstBalance.fetchedAt);

  mode = 'auth';
  const auth = await h.state(true);
  assert.deepEqual(auth.body.error, { code: 'invalid-key', status: 401 });
  assert.equal(auth.body.balance.fetchedAt, firstBalance.fetchedAt);
});

test('a malformed balance payload is reported as invalid-response', async (t) => {
  const h = makeHarness(t, {
    sharedKey: 'test-shared-key-12345678',
    respond: () => balanceResponse({
      balance_infos: [{ currency: '  ', total_balance: '1.00' }],
    }),
  });
  const result = await h.state();
  assert.equal(result.body.error.code, 'invalid-response');
  assert.equal(result.body.balance, null);
});

test('removing the plugin key falls back to the shared credential', async (t) => {
  const h = makeHarness(t, {
    storedKey: 'test-plugin-key-12345678',
    sharedKey: 'test-shared-key-12345678',
  });
  const removed = await h.save('');
  assert.equal(removed.status, 200);
  assert.deepEqual(removed.body, { ok: true, removed: true });
  assert.equal(h.record, null);

  const state = await h.state();
  assert.equal(state.body.source, 'shared');
  assert.equal(state.body.balance.infos[0].totalBalance, '110.00');
  const lastCall = h.fetchCalls.at(-1);
  assert.equal(lastCall.init.headers.authorization, 'Bearer test-shared-key-12345678');
});
