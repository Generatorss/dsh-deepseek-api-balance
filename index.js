/**
 * Host half of the DeepSeek API balance plugin.
 *
 * The Host owns the API key and the outbound request. The browser receives
 * only a masked key hint, the balance, and a small error code.
 */

const API_ROOT = '/api/deepseek-api-balance';
const BALANCE_URL = 'https://api.deepseek.com/user/balance';
const KEY_RECORD = 'deepseek-api-balance/api-key';
const SHARED_KEY_REF = 'DEEPSEEK_API_KEY';
const FETCH_TIMEOUT_MS = 15000;
const MAX_BODY_CHARS = 8192;
const CACHE_TTL_MS = 15000;

export const inject = ['credentials', 'connection'];

export function apply(ctx) {
  const credentials = ctx.credentials;
  const connection = ctx.connection;
  let cache;
  let lastBalance;

  function apiError(code) {
    const error = new Error(code);
    error.code = code;
    return error;
  }

  function json(body, status = 200) {
    return Response.json(body, {
      status,
      headers: { 'cache-control': 'no-store' },
    });
  }

  function maskKey(key) {
    if (key.length <= 8) return '••••';
    return `${key.slice(0, 3)}••••${key.slice(-4)}`;
  }

  async function resolveKey() {
    const record = await credentials.readRecord(KEY_RECORD);
    if (record && record.kind === 'api-key' && typeof record.key === 'string') {
      const ownKey = record.key.trim();
      if (ownKey.length > 0) return { key: ownKey, source: 'plugin' };
    }

    const shared = await credentials.resolve(SHARED_KEY_REF);
    const sharedKey = shared && typeof shared.value === 'string' ? shared.value.trim() : '';
    if (sharedKey.length > 0) return { key: sharedKey, source: 'shared' };
    return null;
  }

  function numericText(value) {
    if (typeof value === 'number') {
      return Number.isFinite(value) ? String(value) : null;
    }
    if (typeof value !== 'string') return null;
    const text = value.trim();
    return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(text) ? text : null;
  }

  function normalizeBalance(payload) {
    if (
      !payload ||
      typeof payload !== 'object' ||
      typeof payload.is_available !== 'boolean' ||
      !Array.isArray(payload.balance_infos)
    ) {
      return null;
    }

    const infos = [];
    for (const raw of payload.balance_infos) {
      if (!raw || typeof raw !== 'object') continue;
      const currency = typeof raw.currency === 'string' ? raw.currency.trim() : '';
      const totalBalance = numericText(raw.total_balance);
      if (currency.length === 0 || totalBalance === null) continue;
      infos.push({
        currency,
        totalBalance,
        grantedBalance: numericText(raw.granted_balance),
        toppedUpBalance: numericText(raw.topped_up_balance),
      });
    }

    if (infos.length === 0 && payload.balance_infos.length > 0) return null;
    return {
      isAvailable: payload.is_available,
      infos,
      fetchedAt: Date.now(),
    };
  }

  async function fetchBalance(key) {
    let response;
    try {
      response = await fetch(BALANCE_URL, {
        method: 'GET',
        headers: {
          accept: 'application/json',
          authorization: `Bearer ${key}`,
        },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });
    } catch {
      return { error: { code: 'network' } };
    }

    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        return { error: { code: 'invalid-key', status: response.status } };
      }
      if (response.status === 429) {
        return { error: { code: 'rate-limit', status: response.status } };
      }
      if (response.status >= 500) {
        return { error: { code: 'server-error', status: response.status } };
      }
      return { error: { code: 'http-error', status: response.status } };
    }

    let payload;
    try {
      payload = await response.json();
    } catch {
      return { error: { code: 'invalid-response' } };
    }
    const balance = normalizeBalance(payload);
    if (balance === null) return { error: { code: 'invalid-response' } };
    return { balance };
  }

  async function readState(force) {
    let resolved;
    try {
      resolved = await resolveKey();
    } catch {
      return {
        configured: false,
        source: null,
        keyHint: null,
        balance: null,
        error: { code: 'credentials-error' },
        fetchedAt: null,
      };
    }

    if (resolved === null) {
      cache = undefined;
      lastBalance = undefined;
      return {
        configured: false,
        source: null,
        keyHint: null,
        balance: null,
        error: null,
        fetchedAt: null,
      };
    }

    const base = {
      configured: true,
      source: resolved.source,
      keyHint: maskKey(resolved.key),
    };
    const now = Date.now();
    if (
      !force &&
      cache !== undefined &&
      cache.key === resolved.key &&
      now - cache.at < CACHE_TTL_MS
    ) {
      return cache.state;
    }

    const result = await fetchBalance(resolved.key);
    if (result.balance) {
      lastBalance = { key: resolved.key, balance: result.balance };
      const state = {
        ...base,
        balance: result.balance,
        error: null,
        fetchedAt: result.balance.fetchedAt,
      };
      cache = { key: resolved.key, at: now, state };
      return state;
    }

    cache = undefined;
    const previous =
      lastBalance !== undefined && lastBalance.key === resolved.key
        ? lastBalance.balance
        : null;
    return {
      ...base,
      balance: previous,
      error: result.error,
      fetchedAt: previous === null ? null : previous.fetchedAt,
    };
  }

  async function readJson(request) {
    const text = await request.text();
    if (text.length > MAX_BODY_CHARS) throw apiError('too-large');
    let value;
    try {
      value = JSON.parse(text);
    } catch {
      throw apiError('invalid-json');
    }
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      throw apiError('invalid-body');
    }
    return value;
  }

  function guarded(handler) {
    return async (request) => {
      try {
        return await handler(request);
      } catch (error) {
        const code =
          error && typeof error.code === 'string' && typeof error.message === 'string'
            ? error.code
            : 'internal-error';
        return json({ error: code }, code === 'internal-error' ? 500 : 400);
      }
    };
  }

  const routes = [
    {
      path: `${API_ROOT}/state`,
      methods: ['GET'],
      requestBody: 'buffered',
      fetch: guarded(async (request) => {
        const force = new URL(request.url).searchParams.get('refresh') === '1';
        return json(await readState(force));
      }),
    },
    {
      path: `${API_ROOT}/key`,
      methods: ['POST'],
      requestBody: 'buffered',
      fetch: guarded(async (request) => {
        const body = await readJson(request);
        if (typeof body.key !== 'string') throw apiError('invalid-body');
        const key = body.key.trim();

        if (key.length === 0) {
          await credentials.deleteRecord(KEY_RECORD);
          cache = undefined;
          lastBalance = undefined;
          return json({ ok: true, removed: true });
        }

        if (key.length < 8 || key.length > 512 || !/^[\x21-\x7E]+$/.test(key)) {
          throw apiError('invalid-key-format');
        }

        // Reject a key that DeepSeek explicitly refuses before replacing a
        // working credential. Network and server failures do not block saving.
        const probe = await fetchBalance(key);
        if (probe.error && probe.error.code === 'invalid-key') {
          throw apiError('invalid-key');
        }

        await credentials.modifyRecord(KEY_RECORD, async () => ({ kind: 'api-key', key }));
        cache = undefined;
        lastBalance = undefined;
        if (probe.balance) {
          lastBalance = { key, balance: probe.balance };
          cache = {
            key,
            at: Date.now(),
            state: {
              configured: true,
              source: 'plugin',
              keyHint: maskKey(key),
              balance: probe.balance,
              error: null,
              fetchedAt: probe.balance.fetchedAt,
            },
          };
        }
        return json({ ok: true });
      }),
    },
  ];

  for (const route of routes) {
    ctx.effect(
      () => connection.fetch.register(route),
      `deepseek-api-balance: ${route.path}`,
    );
  }
}
