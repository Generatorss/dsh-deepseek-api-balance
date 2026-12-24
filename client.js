window.__ModuleLoader__.load({
  id: 'dsh-plugin-deepseek-api-balance',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const NS = 'deepseek-api-balance';
    const API_ROOT = 'api/deepseek-api-balance';
    const POLL_MS = 60000;

    const DICTIONARIES = {
      en: {
        brand: 'DeepSeek API',
        nav: 'DeepSeek API',
        title: 'DeepSeek API balance',
        intro:
          'Shows the current DeepSeek API total balance in the left sidebar and refreshes it every 60 seconds.',
        balanceTitle: 'Current balance',
        balanceDescription: 'Total available balance across every currency returned by the API.',
        refresh: 'Refresh',
        refreshing: 'Refreshing…',
        loading: 'Loading…',
        notConfigured: 'API key not set',
        notConfiguredHint:
          'Enter a DeepSeek API key below, or set DEEPSEEK_API_KEY in DSH credentials.',
        statusTitle: 'API key',
        keyLabel: 'DeepSeek API key',
        keyPlaceholder: 'sk-…',
        keyStored: 'Using the key saved for this plugin ({hint}).',
        keyShared: 'Using the shared DSH credential DEEPSEEK_API_KEY.',
        keyHelp:
          'The key stays in the local DSH credential store and is sent only to api.deepseek.com for GET /user/balance.',
        save: 'Save key',
        saving: 'Saving…',
        remove: 'Remove saved key',
        removing: 'Removing…',
        saved: 'API key saved.',
        removed: 'Saved key removed.',
        enterKey: 'Enter an API key.',
        invalidKeyFormat:
          'The key must contain 8–512 visible ASCII characters without spaces.',
        currency: 'Currency',
        total: 'Total',
        granted: 'Granted',
        toppedUp: 'Topped up',
        insufficient: 'The balance is insufficient for API calls.',
        insufficientBadge: 'Insufficient balance',
        noBalance: 'The API did not return a balance for any currency.',
        tooltipNotConfigured: 'DeepSeek API key not set. Open Settings → DeepSeek API.',
        tooltipLoading: 'Loading DeepSeek API balance…',
        tooltipBalance: 'DeepSeek API balance: {balance}.',
        tooltipHint: 'Click to refresh.',
        tooltipUnavailable: 'DeepSeek API balance unavailable. {message}',
        tooltipStale:
          'Last known DeepSeek API balance: {balance}. {message} Click to refresh.',
        ariaStale: 'Last known DeepSeek API balance: {balance}. {message}',
        staleBadge: 'Last known value',
        errorInvalidKey: 'DeepSeek rejected the API key. Check the key and try again.',
        errorRateLimit: 'DeepSeek is rate-limiting balance requests. Try again later.',
        errorServer: 'DeepSeek servers are temporarily unavailable.',
        errorNetwork: 'Could not reach DeepSeek. Check your network connection.',
        errorInvalidResponse: 'DeepSeek returned an unexpected balance response.',
        errorCredentials: 'Could not read the DSH credential store.',
        errorUnknown: 'Could not load the DeepSeek API balance.',
        errorHttp: 'DeepSeek returned HTTP {status}.',
        ariaBalance: 'DeepSeek API balance: {balance}. Click to refresh.',
        ariaNotConfigured: 'DeepSeek API key is not set. Open settings to add it.',
        ariaError: 'DeepSeek API balance unavailable: {message}',
      },
      ru: {
        brand: 'DeepSeek API',
        nav: 'DeepSeek API',
        title: 'Баланс DeepSeek API',
        intro:
          'Показывает текущий общий баланс DeepSeek API в левой боковой панели и обновляет его каждые 60 секунд.',
        balanceTitle: 'Текущий баланс',
        balanceDescription: 'Суммарный доступный остаток по всем валютам из ответа API.',
        refresh: 'Обновить',
        refreshing: 'Обновление…',
        loading: 'Загрузка…',
        notConfigured: 'API-ключ не задан',
        notConfiguredHint:
          'Введите API-ключ DeepSeek ниже или задайте DEEPSEEK_API_KEY в учётных данных DSH.',
        statusTitle: 'API-ключ',
        keyLabel: 'API-ключ DeepSeek',
        keyPlaceholder: 'sk-…',
        keyStored: 'Используется ключ, сохранённый для плагина ({hint}).',
        keyShared: 'Используется общий ключ DSH DEEPSEEK_API_KEY.',
        keyHelp:
          'Ключ остаётся в локальном хранилище учётных данных DSH и отправляется только в api.deepseek.com для GET /user/balance.',
        save: 'Сохранить ключ',
        saving: 'Сохранение…',
        remove: 'Удалить сохранённый ключ',
        removing: 'Удаление…',
        saved: 'API-ключ сохранён.',
        removed: 'Сохранённый ключ удалён.',
        enterKey: 'Введите API-ключ.',
        invalidKeyFormat:
          'Ключ должен состоять из 8–512 видимых ASCII-символов без пробелов.',
        currency: 'Валюта',
        total: 'Всего',
        granted: 'Подарочный',
        toppedUp: 'Пополненный',
        insufficient: 'Баланса недостаточно для API-запросов.',
        insufficientBadge: 'Недостаточно средств',
        noBalance: 'API не вернул баланс ни по одной валюте.',
        tooltipNotConfigured:
          'API-ключ DeepSeek не задан. Откройте «Настройки → DeepSeek API».',
        tooltipLoading: 'Загрузка баланса DeepSeek API…',
        tooltipBalance: 'Баланс DeepSeek API: {balance}.',
        tooltipHint: 'Нажмите, чтобы обновить.',
        tooltipUnavailable: 'Баланс DeepSeek API недоступен. {message}',
        tooltipStale:
          'Последний известный баланс DeepSeek API: {balance}. {message} Нажмите, чтобы обновить.',
        ariaStale: 'Последний известный баланс DeepSeek API: {balance}. {message}',
        staleBadge: 'Последнее известное значение',
        errorInvalidKey:
          'DeepSeek отклонил API-ключ. Проверьте ключ и повторите попытку.',
        errorRateLimit:
          'DeepSeek ограничил частоту запросов баланса. Повторите позже.',
        errorServer: 'Серверы DeepSeek временно недоступны.',
        errorNetwork: 'Не удалось связаться с DeepSeek. Проверьте подключение к сети.',
        errorInvalidResponse: 'DeepSeek вернул неожиданный ответ о балансе.',
        errorCredentials: 'Не удалось прочитать хранилище учётных данных DSH.',
        errorUnknown: 'Не удалось загрузить баланс DeepSeek API.',
        errorHttp: 'DeepSeek вернул HTTP {status}.',
        ariaBalance: 'Баланс DeepSeek API: {balance}. Нажмите, чтобы обновить.',
        ariaNotConfigured:
          'API-ключ DeepSeek не задан. Откройте настройки, чтобы добавить его.',
        ariaError: 'Баланс DeepSeek API недоступен: {message}',
      },
      zh: {
        brand: 'DeepSeek API',
        nav: 'DeepSeek API',
        title: 'DeepSeek API 余额',
        intro: '在左侧边栏显示 DeepSeek API 的当前总余额，每 60 秒自动刷新。',
        balanceTitle: '当前余额',
        balanceDescription: 'API 返回的所有币种可用余额合计。',
        refresh: '刷新',
        refreshing: '正在刷新…',
        loading: '加载中…',
        notConfigured: '未设置 API 密钥',
        notConfiguredHint: '请在下方输入 DeepSeek API 密钥，或在 DSH 凭据中设置 DEEPSEEK_API_KEY。',
        statusTitle: 'API 密钥',
        keyLabel: 'DeepSeek API 密钥',
        keyPlaceholder: 'sk-…',
        keyStored: '正在使用为此插件保存的密钥（{hint}）。',
        keyShared: '正在使用 DSH 共享凭据 DEEPSEEK_API_KEY。',
        keyHelp:
          '密钥保存在 DSH 的本地凭据存储中，仅发送至 api.deepseek.com 的 GET /user/balance。',
        save: '保存密钥',
        saving: '正在保存…',
        remove: '删除已保存的密钥',
        removing: '正在删除…',
        saved: 'API 密钥已保存。',
        removed: '已删除保存的密钥。',
        enterKey: '请输入 API 密钥。',
        invalidKeyFormat: '密钥必须包含 8–512 个可见 ASCII 字符，且不能有空格。',
        currency: '币种',
        total: '总额',
        granted: '赠金',
        toppedUp: '充值',
        insufficient: '余额不足以进行 API 调用。',
        insufficientBadge: '余额不足',
        noBalance: 'API 未返回任何币种余额。',
        tooltipNotConfigured: '未设置 DeepSeek API 密钥。请打开 设置 → DeepSeek API。',
        tooltipLoading: '正在加载 DeepSeek API 余额…',
        tooltipBalance: 'DeepSeek API 余额：{balance}。',
        tooltipHint: '点击刷新。',
        tooltipUnavailable: 'DeepSeek API 余额不可用。{message}',
        tooltipStale: '上次获取的 DeepSeek API 余额：{balance}。{message} 点击刷新。',
        ariaStale: '上次获取的 DeepSeek API 余额：{balance}。{message}',
        staleBadge: '上次获取的值',
        errorInvalidKey: 'DeepSeek 拒绝了该 API 密钥。请检查后重试。',
        errorRateLimit: 'DeepSeek 对余额请求进行了限流，请稍后重试。',
        errorServer: 'DeepSeek 服务器暂时不可用。',
        errorNetwork: '无法连接 DeepSeek，请检查网络连接。',
        errorInvalidResponse: 'DeepSeek 返回了无法识别的余额响应。',
        errorCredentials: '无法读取 DSH 凭据存储。',
        errorUnknown: '无法加载 DeepSeek API 余额。',
        errorHttp: 'DeepSeek 返回了 HTTP {status}。',
        ariaBalance: 'DeepSeek API 余额：{balance}。点击刷新。',
        ariaNotConfigured: '未设置 DeepSeek API 密钥。请打开设置添加。',
        ariaError: 'DeepSeek API 余额不可用：{message}',
      },
    };

    const CSS = `
      .dsb-chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        box-sizing: border-box;
        min-width: 0;
        max-width: 100%;
        height: 32px;
        padding: 0 8px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font: inherit;
        font-size: 12px;
        line-height: 16px;
        white-space: nowrap;
        cursor: pointer;
      }
      .dsb-chip:hover {
        background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-primary);
      }
      .dsb-chip:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 1px;
      }
      .dsb-chip[aria-busy="true"] {
        opacity: 0.65;
      }
      .dsb-chip--rail {
        width: 36px;
        justify-content: center;
        padding: 0;
        margin: 0 auto;
      }
      .dsb-chipIcon {
        flex: none;
        display: inline-flex;
        color: var(--dsw-alias-brand-primary);
      }
      .dsb-chipLabel {
        flex: 0 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        color: inherit;
        font-weight: 500;
      }
      .dsb-chipAmount {
        flex: 0 0 auto;
        color: var(--dsw-alias-label-primary);
        font-variant-numeric: tabular-nums;
      }
      .dsb-chip--warn::after,
      .dsb-chip--error::after {
        content: '';
        flex: none;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--dsw-alias-state-warn-primary);
      }
      .dsb-chip--error::after {
        background: var(--dsw-alias-state-error-primary);
      }
      .dsb-page {
        display: flex;
        flex-direction: column;
        gap: 16px;
        max-width: 720px;
        padding: 4px 0 24px;
        color: var(--dsw-alias-label-primary);
        font-size: 13px;
        line-height: 20px;
      }
      .dsb-title {
        margin: 0;
        font-size: 20px;
        line-height: 28px;
        font-weight: 600;
      }
      .dsb-subtitle {
        margin: 6px 0 0;
        color: var(--dsw-alias-label-secondary);
      }
      .dsb-card {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 16px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 12px;
        background: var(--dsw-alias-bg-layer-1);
      }
      .dsb-cardHeader {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 16px;
      }
      .dsb-cardTitle {
        margin: 0;
        font-size: 14px;
        line-height: 20px;
        font-weight: 600;
      }
      .dsb-muted {
        color: var(--dsw-alias-label-secondary);
      }
      .dsb-help {
        margin: 4px 0 0;
        font-size: 12px;
        line-height: 18px;
      }
      .dsb-message {
        margin: 4px 0 0;
      }
      .dsb-statusText {
        font-size: 16px;
        line-height: 24px;
        font-weight: 600;
      }
      .dsb-balance {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
      }
      .dsb-total {
        font-size: 26px;
        line-height: 32px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .dsb-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 2px 8px;
        border: 1px solid var(--dsw-alias-border-l2);
        border-radius: 999px;
        color: var(--dsw-alias-label-primary);
        font-size: 12px;
        line-height: 18px;
      }
      .dsb-badge::before {
        content: '';
        flex: none;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--dsw-alias-state-warn-primary);
      }
      .dsb-badge.dsb-warn,
      .dsb-badge.dsb-stale {
        border-color: var(--dsw-alias-state-warn-primary);
      }
      .dsb-success {
        color: var(--dsw-alias-label-primary);
      }
      .dsb-success::before {
        content: '';
        display: inline-block;
        width: 6px;
        height: 6px;
        margin-right: 6px;
        border-radius: 50%;
        background: var(--dsw-alias-state-success-primary);
        vertical-align: middle;
      }
      .dsb-error {
        padding-left: 8px;
        border-left: 2px solid var(--dsw-alias-state-error-primary);
        color: var(--dsw-alias-label-primary);
      }
      .dsb-tableWrap {
        width: 100%;
        overflow-x: auto;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 8px;
      }
      .dsb-table {
        width: 100%;
        border-collapse: collapse;
        font-size: 12px;
        line-height: 18px;
      }
      .dsb-th,
      .dsb-td {
        padding: 8px 10px;
        text-align: left;
        white-space: nowrap;
      }
      .dsb-th {
        color: var(--dsw-alias-label-secondary);
        font-weight: 500;
        background: var(--dsw-alias-bg-layer-2);
      }
      .dsb-td {
        border-top: 1px solid var(--dsw-alias-border-l1);
      }
      .dsb-currency {
        font-weight: 600;
      }
      .dsb-num {
        font-variant-numeric: tabular-nums;
      }
      .dsb-label {
        margin-top: 2px;
        font-weight: 500;
      }
      .dsb-keyRow {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .dsb-input {
        flex: 1 1 auto;
        min-width: 0;
        height: 34px;
        box-sizing: border-box;
        padding: 0 10px;
        border: 1px solid var(--dsw-alias-border-l2);
        border-radius: 8px;
        outline: none;
        background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary);
        font: inherit;
        font-size: 13px;
      }
      .dsb-input:focus {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 1px;
      }
      .dsb-input::placeholder {
        color: var(--dsw-alias-label-secondary);
        opacity: 0.7;
      }
      .dsb-button {
        flex: none;
        height: 32px;
        padding: 0 12px;
        border: 1px solid var(--dsw-alias-border-l2);
        border-radius: 8px;
        background: transparent;
        color: var(--dsw-alias-label-primary);
        font: inherit;
        font-size: 12px;
        line-height: 18px;
        white-space: nowrap;
        cursor: pointer;
      }
      .dsb-button:hover:not(:disabled) {
        background: var(--dsw-alias-bg-layer-2);
      }
      .dsb-button:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 1px;
      }
      .dsb-button:disabled {
        opacity: 0.55;
        cursor: default;
      }
      .dsb-buttonPrimary {
        border-color: var(--dsw-alias-brand-primary);
        color: var(--dsw-alias-brand-primary);
        font-weight: 600;
      }
      .dsb-actions {
        display: flex;
        gap: 8px;
        margin-top: 2px;
      }
    `;

    function BalanceIcon({ size = 16 }) {
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          'aria-hidden': 'true',
          focusable: 'false',
        },
        h('rect', {
          x: '3',
          y: '6',
          width: '18',
          height: '14',
          rx: '3',
          stroke: 'currentColor',
          strokeWidth: '1.8',
        }),
        h('path', {
          d: 'M3.5 9.5h17',
          stroke: 'currentColor',
          strokeWidth: '1.8',
        }),
        h('path', {
          d: 'M15.5 13h5v4h-5a2 2 0 0 1 0-4Z',
          fill: 'currentColor',
          fillOpacity: '0.12',
          stroke: 'currentColor',
          strokeWidth: '1.6',
          strokeLinejoin: 'round',
        }),
        h('circle', { cx: '17', cy: '15', r: '0.9', fill: 'currentColor' }),
      );
    }

    function makeError(code, status) {
      const error = new Error(code);
      error.code = code;
      if (typeof status === 'number') error.status = status;
      return error;
    }

    async function requestJson(method, path, body, signal) {
      let response;
      try {
        response = await fetch(new URL(`${API_ROOT}/${path}`, document.baseURI).href, {
          method,
          headers:
            body === undefined
              ? { accept: 'application/json' }
              : { accept: 'application/json', 'content-type': 'application/json' },
          body: body === undefined ? undefined : JSON.stringify(body),
          signal,
        });
      } catch (error) {
        if (error && error.name === 'AbortError') throw error;
        throw makeError('network');
      }

      let data = null;
      try {
        data = await response.json();
      } catch {
        // The status check below reports the useful error.
      }
      if (!response.ok) {
        const code =
          data && typeof data.error === 'string' ? data.error : 'request-failed';
        throw makeError(code, response.status);
      }
      if (!data || typeof data !== 'object') throw makeError('invalid-response');
      return data;
    }

    function normalizeError(error) {
      if (error && typeof error.code === 'string') {
        return {
          code: error.code,
          ...(typeof error.status === 'number' ? { status: error.status } : {}),
        };
      }
      return { code: 'unknown' };
    }

    function messageForError(t, error) {
      const code = error && error.code;
      if (code === 'invalid-key') return t('errorInvalidKey');
      if (code === 'rate-limit') return t('errorRateLimit');
      if (code === 'server-error') return t('errorServer');
      if (code === 'network') return t('errorNetwork');
      if (code === 'invalid-response') return t('errorInvalidResponse');
      if (code === 'credentials-error') return t('errorCredentials');
      if (code === 'http-error') {
        return t('errorHttp', { status: error.status === undefined ? '—' : error.status });
      }
      if (code === 'invalid-key-format') return t('invalidKeyFormat');
      if (code === 'empty-key') return t('enterKey');
      return t('errorUnknown');
    }

    function amountText(info) {
      return `${info.totalBalance} ${info.currency}`;
    }

    function balanceSummary(balance) {
      return balance.infos.map(amountText).join(' · ');
    }

    function chipBalanceText(balance) {
      if (balance.infos.length === 0) return '0';
      const first = amountText(balance.infos[0]);
      return balance.infos.length === 1 ? first : `${first} +${balance.infos.length - 1}`;
    }

    class BalanceStore {
      constructor() {
        this.snapshot = {
          status: 'loading',
          refreshing: false,
          configured: false,
          source: null,
          keyHint: null,
          balance: null,
          error: null,
          fetchedAt: null,
        };
        this.listeners = new Set();
        this.disposed = false;
        this.timer = undefined;
        this.controller = undefined;
        this.pending = undefined;
      }

      getSnapshot = () => this.snapshot;

      subscribe = (listener) => {
        this.listeners.add(listener);
        return () => {
          this.listeners.delete(listener);
        };
      };

      set(patch) {
        this.snapshot = { ...this.snapshot, ...patch };
        for (const listener of [...this.listeners]) listener();
      }

      start() {
        this.timer = setInterval(() => {
          if (!this.disposed) void this.refresh();
        }, POLL_MS);
        void this.refresh();
        return () => {
          this.disposed = true;
          if (this.timer !== undefined) clearInterval(this.timer);
          this.timer = undefined;
          this.cancelPending();
          this.listeners.clear();
        };
      }

      cancelPending() {
        const hadPending = this.pending !== undefined;
        if (this.controller !== undefined) this.controller.abort();
        this.controller = undefined;
        this.pending = undefined;
        if (hadPending && !this.disposed && this.snapshot.refreshing) {
          this.set({ refreshing: false });
        }
      }

      refresh(force = false) {
        if (this.disposed) return Promise.resolve();
        if (this.pending !== undefined) return this.pending;

        if (force || this.snapshot.status === 'loading') {
          this.set({ refreshing: true });
        }
        const controller = new AbortController();
        this.controller = controller;
        const request = requestJson(
          'GET',
          `state${force ? '?refresh=1' : ''}`,
          undefined,
          controller.signal,
        )
          .then((data) => {
            if (this.disposed || controller.signal.aborted) return;
            const configured = Boolean(data.configured);
            const error =
              data.error && typeof data.error === 'object' && typeof data.error.code === 'string'
                ? data.error
                : null;
            const balance =
              data.balance && typeof data.balance === 'object' ? data.balance : null;
            this.set({
              status: configured ? (error ? 'error' : 'ready') : 'unconfigured',
              refreshing: false,
              configured,
              source: typeof data.source === 'string' ? data.source : null,
              keyHint: typeof data.keyHint === 'string' ? data.keyHint : null,
              balance,
              error,
              fetchedAt: typeof data.fetchedAt === 'number' ? data.fetchedAt : null,
            });
          })
          .catch((error) => {
            if (
              this.disposed ||
              controller.signal.aborted ||
              (error && error.name === 'AbortError')
            ) {
              return;
            }
            this.set({
              status: 'error',
              refreshing: false,
              error: normalizeError(error),
            });
          })
          .finally(() => {
            if (this.pending === request) {
              this.pending = undefined;
              this.controller = undefined;
            }
          });
        this.pending = request;
        return request;
      }

      async saveKey(key) {
        this.cancelPending();
        await requestJson('POST', 'key', { key });
        await this.refresh(false);
      }

      async clearKey() {
        this.cancelPending();
        await requestJson('POST', 'key', { key: '' });
        await this.refresh(false);
      }
    }

    function useBalanceSnapshot(store) {
      return React.useSyncExternalStore(store.subscribe, store.getSnapshot);
    }

    function BalanceChip({ wide, store, t }) {
      const snapshot = useBalanceSnapshot(store);
      const summary = snapshot.balance ? balanceSummary(snapshot.balance) : '';
      const compact = snapshot.balance ? chipBalanceText(snapshot.balance) : '';
      const hasBalance = Boolean(snapshot.balance);

      let display = '—';
      if (snapshot.status === 'loading' && !snapshot.configured && !hasBalance) {
        display = '…';
      } else if (!snapshot.configured) {
        display = snapshot.status === 'loading' ? '…' : '—';
      } else if (hasBalance) {
        display = compact || '0';
      } else if (!snapshot.error) {
        display = '…';
      }

      let title;
      if (snapshot.error) {
        const message = messageForError(t, snapshot.error);
        title = hasBalance
          ? t('tooltipStale', { balance: summary || '0', message })
          : t('tooltipUnavailable', { message });
      } else if (!snapshot.configured) {
        title =
          snapshot.status === 'loading' ? t('tooltipLoading') : t('tooltipNotConfigured');
      } else if (hasBalance) {
        title = t('tooltipBalance', { balance: summary || '0' });
        if (!snapshot.balance.isAvailable) title += ` ${t('insufficient')}`;
        title += ` ${t('tooltipHint')}`;
      } else {
        title = t('tooltipLoading');
      }

      let ariaLabel;
      if (snapshot.error) {
        const message = messageForError(t, snapshot.error);
        ariaLabel = hasBalance
          ? t('ariaStale', { balance: summary || '0', message })
          : t('ariaError', { message });
      } else if (!snapshot.configured) {
        ariaLabel =
          snapshot.status === 'loading'
            ? t('tooltipLoading')
            : t('ariaNotConfigured');
      } else if (hasBalance) {
        ariaLabel = t('ariaBalance', { balance: summary || '0' });
        if (!snapshot.balance.isAvailable) ariaLabel += ` ${t('insufficient')}`;
      } else {
        ariaLabel = t('tooltipLoading');
      }

      const className = [
        'dsb-chip',
        wide ? '' : 'dsb-chip--rail',
        snapshot.error ? 'dsb-chip--error' : '',
        hasBalance && !snapshot.balance.isAvailable ? 'dsb-chip--warn' : '',
      ]
        .filter(Boolean)
        .join(' ');

      return h(
        'button',
        {
          type: 'button',
          className,
          title,
          'aria-label': ariaLabel,
          'aria-busy': snapshot.refreshing ? 'true' : undefined,
          onClick: () => {
            void store.refresh(true);
          },
        },
        h(
          'span',
          { className: 'dsb-chipIcon' },
          h(BalanceIcon, { size: wide ? 16 : 18 }),
        ),
        wide
          ? h('span', { className: 'dsb-chipLabel' }, t('brand'))
          : null,
        wide ? h('span', { className: 'dsb-chipAmount' }, display) : null,
      );
    }

    function BalanceTable({ balance, t }) {
      const columns = ['currency', 'total', 'granted', 'toppedUp'];
      return h(
        'div',
        { className: 'dsb-tableWrap' },
        h(
          'table',
          { className: 'dsb-table' },
          h(
            'thead',
            null,
            h(
              'tr',
              null,
              columns.map((column) =>
                h('th', { key: column, scope: 'col', className: 'dsb-th' }, t(column)),
              ),
            ),
          ),
          h(
            'tbody',
            null,
            balance.infos.map((info, index) =>
              h(
                'tr',
                { key: `${info.currency}-${index}` },
                h('td', { className: 'dsb-td dsb-currency' }, info.currency),
                h('td', { className: 'dsb-td dsb-num' }, info.totalBalance),
                h(
                  'td',
                  { className: 'dsb-td dsb-num' },
                  info.grantedBalance === null ? '—' : info.grantedBalance,
                ),
                h(
                  'td',
                  { className: 'dsb-td dsb-num' },
                  info.toppedUpBalance === null ? '—' : info.toppedUpBalance,
                ),
              ),
            ),
          ),
        ),
      );
    }

    function SettingsPage({ store, t }) {
      const snapshot = useBalanceSnapshot(store);
      const inputId = React.useId();
      const [draft, setDraft] = React.useState('');
      const [busy, setBusy] = React.useState(null);
      const [notice, setNotice] = React.useState(null);
      const [localError, setLocalError] = React.useState(null);

      const hasBalance = Boolean(snapshot.balance);
      const summary = hasBalance ? balanceSummary(snapshot.balance) : '';

      let keyStatus;
      if (snapshot.source === 'plugin') {
        keyStatus = t('keyStored', { hint: snapshot.keyHint || '••••' });
      } else if (snapshot.source === 'shared') {
        keyStatus = t('keyShared');
      } else {
        keyStatus = t('notConfigured');
      }

      async function handleRefresh() {
        setLocalError(null);
        await store.refresh(true);
      }

      async function handleSave(event) {
        event.preventDefault();
        if (busy !== null) return;
        const key = draft.trim();
        if (key.length === 0) {
          setLocalError({ code: 'empty-key' });
          setNotice(null);
          return;
        }
        setBusy('save');
        setLocalError(null);
        setNotice(null);
        try {
          await store.saveKey(key);
          setDraft('');
          setNotice('saved');
        } catch (error) {
          setLocalError(normalizeError(error));
        } finally {
          setBusy(null);
        }
      }

      async function handleRemove() {
        if (busy !== null) return;
        setBusy('remove');
        setLocalError(null);
        setNotice(null);
        try {
          await store.clearKey();
          setNotice('removed');
        } catch (error) {
          setLocalError(normalizeError(error));
        } finally {
          setBusy(null);
        }
      }

      let balanceBody;
      if (!snapshot.configured && snapshot.error) {
        balanceBody = null;
      } else if (!snapshot.configured) {
        if (snapshot.status === 'loading') {
          balanceBody = h(
            'p',
            { className: 'dsb-muted dsb-message', role: 'status' },
            t('loading'),
          );
        } else {
          balanceBody = h(
            'div',
            { className: 'dsb-message' },
            h('div', { className: 'dsb-statusText' }, t('notConfigured')),
            h('p', { className: 'dsb-muted dsb-help' }, t('notConfiguredHint')),
          );
        }
      } else if (hasBalance) {
        balanceBody = h(
          'div',
          { className: 'dsb-balance' },
          h('div', { className: 'dsb-total' }, summary || '0'),
          snapshot.error
            ? h('span', { className: 'dsb-badge dsb-stale' }, t('staleBadge'))
            : null,
          snapshot.balance.isAvailable
            ? null
            : h('span', { className: 'dsb-badge dsb-warn' }, t('insufficientBadge')),
          snapshot.balance.infos.length > 0
            ? h(BalanceTable, { balance: snapshot.balance, t })
            : h('p', { className: 'dsb-muted dsb-message' }, t('noBalance')),
        );
      } else if (snapshot.status === 'error') {
        balanceBody = null;
      } else {
        balanceBody = h(
          'p',
          { className: 'dsb-muted dsb-message', role: 'status' },
          t('loading'),
        );
      }

      return h(
        'div',
        { className: 'dsb-page' },
        h(
          'header',
          null,
          h('h2', { className: 'dsb-title' }, t('title')),
          h('p', { className: 'dsb-subtitle' }, t('intro')),
        ),
        h(
          'section',
          { className: 'dsb-card' },
          h(
            'div',
            { className: 'dsb-cardHeader' },
            h(
              'div',
              null,
              h('h3', { className: 'dsb-cardTitle' }, t('balanceTitle')),
              h('p', { className: 'dsb-muted dsb-help' }, t('balanceDescription')),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'dsb-button',
                disabled: snapshot.refreshing,
                'aria-busy': snapshot.refreshing ? 'true' : undefined,
                onClick: () => {
                  void handleRefresh();
                },
              },
              snapshot.refreshing ? t('refreshing') : t('refresh'),
            ),
          ),
          snapshot.error
            ? h(
                'p',
                { className: 'dsb-error dsb-message', role: 'alert' },
                messageForError(t, snapshot.error),
              )
            : null,
          balanceBody,
        ),
        h(
          'form',
          { className: 'dsb-card', onSubmit: (event) => void handleSave(event) },
          h('h3', { className: 'dsb-cardTitle' }, t('statusTitle')),
          h('p', { className: 'dsb-muted dsb-help' }, keyStatus),
          h('label', { className: 'dsb-label', htmlFor: inputId }, t('keyLabel')),
          h(
            'div',
            { className: 'dsb-keyRow' },
            h('input', {
              id: inputId,
              className: 'dsb-input',
              type: 'password',
              value: draft,
              onChange: (event) => setDraft(event.target.value),
              placeholder: t('keyPlaceholder'),
              autoComplete: 'off',
              spellCheck: false,
              disabled: busy !== null,
            }),
            h(
              'button',
              {
                type: 'submit',
                className: 'dsb-button dsb-buttonPrimary',
                disabled: busy !== null || draft.trim().length === 0,
              },
              busy === 'save' ? t('saving') : t('save'),
            ),
          ),
          h('p', { className: 'dsb-muted dsb-help' }, t('keyHelp')),
          localError
            ? h(
                'p',
                { className: 'dsb-error dsb-message', role: 'alert' },
                messageForError(t, localError),
              )
            : null,
          notice
            ? h(
                'p',
                { className: 'dsb-success dsb-message', role: 'status' },
                t(notice),
              )
            : null,
          snapshot.source === 'plugin'
            ? h(
                'div',
                { className: 'dsb-actions' },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dsb-button',
                    disabled: busy !== null,
                    onClick: () => void handleRemove(),
                  },
                  busy === 'remove' ? t('removing') : t('remove'),
                ),
              )
            : null,
        ),
      );
    }

    function SettingsIcon({ size = 18 }) {
      return h(BalanceIcon, { size });
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        const slots = ctx.slots;
        const locale = ctx.locale;
        ctx.effect(
          () => locale.register(NS, DICTIONARIES),
          'deepseek-api-balance: dictionaries',
        );
        const t = locale.bind(NS);
        const store = new BalanceStore();
        ctx.effect(() => store.start(), 'deepseek-api-balance: polling');
        ctx.effect(() => {
          const tag = document.createElement('style');
          tag.dataset.deepseekApiBalance = '';
          tag.textContent = CSS;
          document.head.appendChild(tag);
          return () => {
            tag.remove();
          };
        }, 'deepseek-api-balance: styles');

        slots.inject('sidebar.footer.action', () =>
          slots.register(
            {
              name: 'sidebar.footer.action',
              id: 'deepseek-api-balance',
              order: -5,
              label: () => t('nav'),
              locale: NS,
              inject: () => ({ store, t }),
            },
            BalanceChip,
          ),
        );

        slots.inject('settings.section', () =>
          slots.register(
            {
              name: 'settings.section',
              id: 'deepseek-api-balance',
              order: 15,
              label: () => t('nav'),
              locale: NS,
              inject: () => ({ store, t }),
            },
            SettingsPage,
          ),
        );

        slots.inject('settings.section.icon', () =>
          slots.register(
            {
              name: 'settings.section.icon',
              id: 'deepseek-api-balance',
            },
            SettingsIcon,
          ),
        );
      },
    };
  },
});
