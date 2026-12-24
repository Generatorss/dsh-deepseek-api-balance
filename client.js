window.__ModuleLoader__.load({
  id: 'dsh-plugin-deepseek-api-balance',
  factory(require) {
    const React = require('react');
    const ReactDOM = require('react-dom');
    const h = React.createElement;
    const NS = 'deepseek-api-balance';
    const API_ROOT = 'api/deepseek-api-balance';
    const POLL_MS = 60000;
    const SPEND_STORAGE_KEY = 'deepseek-api-balance/spend/v1';
    const SPEND_WINDOW_DAYS = 30;
    const SPEND_RETENTION_DAYS = 31;
    const SPEND_MAX_GAP_MS = 15 * 60 * 1000;
    const TOP_UP_URL = 'https://platform.deepseek.com/top_up';
    const API_KEYS_URL = 'https://platform.deepseek.com/api_keys';
    const DSB_BRAND = '#4d6bfe';
    const DSB_LOGO_VIEWBOX = { width: 23.16, height: 17.04 };
    const DSB_LOGO_PATH = 'M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746L11.1749 14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z';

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
        tooltipNotConfigured:
          'DeepSeek API key not set. Click to see how to set it.',
        tooltipLoading: 'Loading DeepSeek API balance…',
        tooltipBalance: 'DeepSeek API balance: {balance}.',
        tooltipHint: 'Click to open the balance window.',
        tooltipUnavailable: 'DeepSeek API balance unavailable. {message}',
        tooltipStale:
          'Last known DeepSeek API balance: {balance}. {message} Click to open details.',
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
        ariaBalance: 'DeepSeek API balance: {balance}. Click to open details.',
        ariaNotConfigured: 'DeepSeek API key is not set. Click to see setup instructions.',
        ariaError: 'DeepSeek API balance unavailable: {message}',
        close: 'Close',
        topUp: 'Top up',
        signIn: 'Sign in',
        signOut: 'Sign out',
        available: 'Available',
        accountTitle: 'DeepSeek API account',
        accountKey: 'Key {hint}',
        accountShared: 'Shared DEEPSEEK_API_KEY credential',
        accountUnavailable: 'Key status unavailable',
        modalNoKeyHint:
          'Open Settings → DeepSeek API and save a key. A shared DEEPSEEK_API_KEY credential also works.',
        modalSettingsHint: 'Key and settings live in Settings → DeepSeek API.',
        modalGrantedSub: 'Included in the available balance',
        modalToppedUp: 'Topped up: {amount}',
        spentLabel: 'Spending · 30 days',
        spentToday: 'today {amount}',
        spendNoData: 'no data yet',
        spentHint:
          'Spending is estimated from decreases in the total balance between consecutive checks over the last 30 days; top-ups are not counted. Only observations made while the plugin is running without long gaps are counted.',
        limitLabel: 'Limit remaining',
        limitUnknown: 'DeepSeek API does not report a limit',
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
          'API-ключ DeepSeek не задан. Нажмите, чтобы узнать, как его задать.',
        tooltipLoading: 'Загрузка баланса DeepSeek API…',
        tooltipBalance: 'Баланс DeepSeek API: {balance}.',
        tooltipHint: 'Нажмите, чтобы открыть окно баланса.',
        tooltipUnavailable: 'Баланс DeepSeek API недоступен. {message}',
        tooltipStale:
          'Последний известный баланс DeepSeek API: {balance}. {message} Нажмите, чтобы открыть подробности.',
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
        ariaBalance: 'Баланс DeepSeek API: {balance}. Нажмите, чтобы открыть подробности.',
        ariaNotConfigured:
          'API-ключ DeepSeek не задан. Нажмите, чтобы узнать, как его задать.',
        ariaError: 'Баланс DeepSeek API недоступен: {message}',
        close: 'Закрыть',
        topUp: 'Пополнить',
        signIn: 'Войти',
        signOut: 'Выйти',
        available: 'Доступно',
        accountTitle: 'Аккаунт DeepSeek API',
        accountKey: 'Ключ {hint}',
        accountShared: 'Общий ключ DEEPSEEK_API_KEY',
        accountUnavailable: 'Статус ключа недоступен',
        modalNoKeyHint:
          'Откройте «Настройки → DeepSeek API» и сохраните ключ. Также подойдёт общий ключ DEEPSEEK_API_KEY в учётных данных DSH.',
        modalSettingsHint: 'Ключ и настройки — в разделе «Настройки → DeepSeek API».',
        modalGrantedSub: 'Входит в доступный баланс',
        modalToppedUp: 'Пополненный: {amount}',
        spentLabel: 'Расход за 30 дней',
        spentToday: 'сегодня {amount}',
        spendNoData: 'данных пока нет',
        spentHint:
          'Расход — оценка по снижению общего баланса между последовательными проверками за последние 30 дней; пополнения не считаются расходом. Учитываются только наблюдения во время работы плагина без длительных перерывов.',
        limitLabel: 'Остаток лимита',
        limitUnknown: 'API DeepSeek не сообщает лимит',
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
        tooltipNotConfigured: '未设置 DeepSeek API 密钥。点击查看设置方法。',
        tooltipLoading: '正在加载 DeepSeek API 余额…',
        tooltipBalance: 'DeepSeek API 余额：{balance}。',
        tooltipHint: '点击打开余额窗口。',
        tooltipUnavailable: 'DeepSeek API 余额不可用。{message}',
        tooltipStale: '上次获取的 DeepSeek API 余额：{balance}。{message} 点击查看详情。',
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
        ariaBalance: 'DeepSeek API 余额：{balance}。点击查看详情。',
        ariaNotConfigured: '未设置 DeepSeek API 密钥。点击查看设置方法。',
        ariaError: 'DeepSeek API 余额不可用：{message}',
        close: '关闭',
        topUp: '充值',
        signIn: '登录',
        signOut: '退出',
        available: '可用余额',
        accountTitle: 'DeepSeek API 账户',
        accountKey: '密钥 {hint}',
        accountShared: '共享凭据 DEEPSEEK_API_KEY',
        accountUnavailable: '密钥状态不可用',
        modalNoKeyHint:
          '请打开 设置 → DeepSeek API 并保存密钥，也可以使用共享的 DEEPSEEK_API_KEY 凭据。',
        modalSettingsHint: '密钥与设置位于 设置 → DeepSeek API。',
        modalGrantedSub: '包含在可用余额中',
        modalToppedUp: '充值余额：{amount}',
        spentLabel: '30 天消费',
        spentToday: '今日 {amount}',
        spendNoData: '暂无数据',
        spentHint:
          '消费根据最近 30 天相邻检查之间总余额的下降估算；充值不计入消费。仅统计插件运行期间且检查间隔较短的观察。',
        limitLabel: '剩余限额',
        limitUnknown: 'DeepSeek API 不提供限额信息',
      },
      de: {
        brand: 'DeepSeek API',
        nav: 'DeepSeek API',
        title: 'DeepSeek-API-Guthaben',
        intro:
          'Zeigt das aktuelle Gesamtguthaben der DeepSeek-API in der linken Seitenleiste und aktualisiert es alle 60 Sekunden.',
        balanceTitle: 'Aktuelles Guthaben',
        balanceDescription:
          'Gesamtes verfügbares Guthaben über alle von der API zurückgegebenen Währungen.',
        refresh: 'Aktualisieren',
        refreshing: 'Wird aktualisiert…',
        loading: 'Wird geladen…',
        notConfigured: 'API-Schlüssel nicht gesetzt',
        notConfiguredHint:
          'Geben Sie unten einen DeepSeek-API-Schlüssel ein oder setzen Sie DEEPSEEK_API_KEY in den DSH-Anmeldedaten.',
        statusTitle: 'API-Schlüssel',
        keyLabel: 'DeepSeek-API-Schlüssel',
        keyPlaceholder: 'sk-…',
        keyStored:
          'Der für dieses Plugin gespeicherte Schlüssel wird verwendet ({hint}).',
        keyShared: 'Die gemeinsamen DSH-Anmeldedaten DEEPSEEK_API_KEY werden verwendet.',
        keyHelp:
          'Der Schlüssel bleibt im lokalen DSH-Anmeldespeicher und wird ausschließlich an api.deepseek.com für GET /user/balance gesendet.',
        save: 'Schlüssel speichern',
        saving: 'Wird gespeichert…',
        remove: 'Gespeicherten Schlüssel entfernen',
        removing: 'Wird entfernt…',
        saved: 'API-Schlüssel gespeichert.',
        removed: 'Gespeicherter Schlüssel entfernt.',
        enterKey: 'Geben Sie einen API-Schlüssel ein.',
        invalidKeyFormat:
          'Der Schlüssel muss aus 8–512 sichtbaren ASCII-Zeichen ohne Leerzeichen bestehen.',
        currency: 'Währung',
        total: 'Gesamt',
        granted: 'Bonusguthaben',
        toppedUp: 'Aufgeladenes Guthaben',
        insufficient: 'Das Guthaben reicht für API-Aufrufe nicht aus.',
        insufficientBadge: 'Guthaben reicht nicht',
        noBalance: 'Die API hat für keine Währung ein Guthaben zurückgegeben.',
        tooltipNotConfigured:
          'DeepSeek-API-Schlüssel nicht gesetzt. Klicken Sie hier, um zu erfahren, wie Sie ihn setzen.',
        tooltipLoading: 'DeepSeek-API-Guthaben wird geladen…',
        tooltipBalance: 'DeepSeek-API-Guthaben: {balance}.',
        tooltipHint: 'Klicken Sie hier, um das Guthabenfenster zu öffnen.',
        tooltipUnavailable: 'DeepSeek-API-Guthaben nicht verfügbar. {message}',
        tooltipStale:
          'Zuletzt bekanntes DeepSeek-API-Guthaben: {balance}. {message} Klicken Sie hier, um Details zu öffnen.',
        ariaStale: 'Zuletzt bekanntes DeepSeek-API-Guthaben: {balance}. {message}',
        staleBadge: 'Zuletzt bekannter Stand',
        errorInvalidKey:
          'DeepSeek hat den API-Schlüssel abgelehnt. Prüfen Sie ihn und versuchen Sie es erneut.',
        errorRateLimit:
          'DeepSeek begrenzt derzeit die Guthabenabfragen. Versuchen Sie es später erneut.',
        errorServer: 'Die DeepSeek-Server sind vorübergehend nicht erreichbar.',
        errorNetwork:
          'DeepSeek konnte nicht erreicht werden. Prüfen Sie Ihre Netzwerkverbindung.',
        errorInvalidResponse:
          'DeepSeek hat eine unerwartete Guthabenantwort zurückgegeben.',
        errorCredentials: 'Der DSH-Anmeldespeicher konnte nicht gelesen werden.',
        errorUnknown: 'Das DeepSeek-API-Guthaben konnte nicht geladen werden.',
        errorHttp: 'DeepSeek hat HTTP {status} zurückgegeben.',
        ariaBalance:
          'DeepSeek-API-Guthaben: {balance}. Klicken Sie hier, um Details zu öffnen.',
        ariaNotConfigured:
          'Der DeepSeek-API-Schlüssel ist nicht gesetzt. Klicken Sie hier für die Einrichtungshinweise.',
        ariaError: 'DeepSeek-API-Guthaben nicht verfügbar: {message}',
        close: 'Schließen',
        topUp: 'Aufladen',
        signIn: 'Anmelden',
        signOut: 'Abmelden',
        available: 'Verfügbar',
        accountTitle: 'DeepSeek-API-Konto',
        accountKey: 'Schlüssel {hint}',
        accountShared: 'Gemeinsame Anmeldedaten DEEPSEEK_API_KEY',
        accountUnavailable: 'Schlüsselstatus nicht verfügbar',
        modalNoKeyHint:
          'Öffnen Sie Einstellungen → DeepSeek API und speichern Sie einen Schlüssel. Die gemeinsamen DSH-Anmeldedaten DEEPSEEK_API_KEY funktionieren ebenfalls.',
        modalSettingsHint:
          'Schlüssel und Einstellungen finden Sie unter Einstellungen → DeepSeek API.',
        modalGrantedSub: 'Im verfügbaren Guthaben enthalten',
        modalToppedUp: 'Aufgeladen: {amount}',
        spentLabel: 'Verbrauch · 30 Tage',
        spentToday: 'heute {amount}',
        spendNoData: 'noch keine Daten',
        spentHint:
          'Der Verbrauch wird aus Rückgängen des Gesamtguthabens zwischen aufeinanderfolgenden Prüfungen über die letzten 30 Tage geschätzt; Aufladungen werden nicht gezählt. Berücksichtigt werden nur Beobachtungen, während das Plugin ohne lange Unterbrechungen läuft.',
        limitLabel: 'Verbleibendes Limit',
        limitUnknown: 'Die DeepSeek-API meldet kein Limit',
      },
      fr: {
        brand: 'DeepSeek API',
        nav: 'DeepSeek API',
        title: 'Solde de l’API DeepSeek',
        intro:
          'Affiche le solde total actuel de l’API DeepSeek dans la barre latérale gauche et l’actualise toutes les 60 secondes.',
        balanceTitle: 'Solde actuel',
        balanceDescription:
          'Solde total disponible, toutes devises confondues, telles que renvoyées par l’API.',
        refresh: 'Actualiser',
        refreshing: 'Actualisation…',
        loading: 'Chargement…',
        notConfigured: 'Clé API non définie',
        notConfiguredHint:
          'Saisissez une clé API DeepSeek ci-dessous ou définissez DEEPSEEK_API_KEY dans les identifiants DSH.',
        statusTitle: 'Clé API',
        keyLabel: 'Clé API DeepSeek',
        keyPlaceholder: 'sk-…',
        keyStored: 'Utilisation de la clé enregistrée pour ce plugin ({hint}).',
        keyShared: 'Utilisation de l’identifiant partagé DSH DEEPSEEK_API_KEY.',
        keyHelp:
          'La clé reste dans le stockage local des identifiants DSH et n’est envoyée qu’à api.deepseek.com pour GET /user/balance.',
        save: 'Enregistrer la clé',
        saving: 'Enregistrement…',
        remove: 'Supprimer la clé enregistrée',
        removing: 'Suppression…',
        saved: 'Clé API enregistrée.',
        removed: 'Clé enregistrée supprimée.',
        enterKey: 'Saisissez une clé API.',
        invalidKeyFormat:
          'La clé doit contenir 8 à 512 caractères ASCII visibles, sans espace.',
        currency: 'Devise',
        total: 'Total',
        granted: 'Offert',
        toppedUp: 'Rechargé',
        insufficient: 'Le solde est insuffisant pour les appels API.',
        insufficientBadge: 'Solde insuffisant',
        noBalance: 'L’API n’a renvoyé aucun solde pour aucune devise.',
        tooltipNotConfigured:
          'Clé API DeepSeek non définie. Cliquez pour savoir comment la définir.',
        tooltipLoading: 'Chargement du solde de l’API DeepSeek…',
        tooltipBalance: 'Solde de l’API DeepSeek : {balance}.',
        tooltipHint: 'Cliquez pour ouvrir la fenêtre de solde.',
        tooltipUnavailable: 'Solde de l’API DeepSeek indisponible. {message}',
        tooltipStale:
          'Dernier solde connu de l’API DeepSeek : {balance}. {message} Cliquez pour afficher les détails.',
        ariaStale: 'Dernier solde connu de l’API DeepSeek : {balance}. {message}',
        staleBadge: 'Dernière valeur connue',
        errorInvalidKey: 'DeepSeek a refusé la clé API. Vérifiez-la et réessayez.',
        errorRateLimit: 'DeepSeek limite les demandes de solde. Réessayez plus tard.',
        errorServer: 'Les serveurs DeepSeek sont temporairement indisponibles.',
        errorNetwork: 'Impossible de joindre DeepSeek. Vérifiez votre connexion réseau.',
        errorInvalidResponse: 'DeepSeek a renvoyé une réponse de solde inattendue.',
        errorCredentials: 'Impossible de lire le stockage des identifiants DSH.',
        errorUnknown: 'Impossible de charger le solde de l’API DeepSeek.',
        errorHttp: 'DeepSeek a renvoyé le code HTTP {status}.',
        ariaBalance:
          'Solde de l’API DeepSeek : {balance}. Cliquez pour afficher les détails.',
        ariaNotConfigured:
          'La clé API DeepSeek n’est pas définie. Cliquez pour voir les instructions de configuration.',
        ariaError: 'Solde de l’API DeepSeek indisponible : {message}',
        close: 'Fermer',
        topUp: 'Recharger',
        signIn: 'Se connecter',
        signOut: 'Se déconnecter',
        available: 'Disponible',
        accountTitle: 'Compte API DeepSeek',
        accountKey: 'Clé {hint}',
        accountShared: 'Identifiant partagé DEEPSEEK_API_KEY',
        accountUnavailable: 'État de la clé indisponible',
        modalNoKeyHint:
          'Ouvrez Paramètres → DeepSeek API et enregistrez une clé. L’identifiant partagé DEEPSEEK_API_KEY fonctionne également.',
        modalSettingsHint:
          'La clé et les paramètres se trouvent dans Paramètres → DeepSeek API.',
        modalGrantedSub: 'Inclus dans le solde disponible',
        modalToppedUp: 'Rechargé : {amount}',
        spentLabel: 'Dépenses · 30 jours',
        spentToday: 'aujourd’hui {amount}',
        spendNoData: 'pas encore de données',
        spentHint:
          'Les dépenses sont estimées à partir des baisses du solde total entre contrôles consécutifs sur les 30 derniers jours ; les rechargements ne sont pas comptés. Seules les observations effectuées pendant l’exécution du plugin, sans longues interruptions, sont prises en compte.',
        limitLabel: 'Limite restante',
        limitUnknown: 'L’API DeepSeek ne communique pas de limite',
      },
    };

    const CSS = `
      .dsb-chip {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        box-sizing: border-box;
        width: 100%;
        min-width: 0;
        max-width: 100%;
        height: 32px;
        padding: 0 8px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font: inherit;
        font-size: 13px;
        line-height: 18px;
        white-space: nowrap;
        text-align: left;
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
        flex: 1 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        color: var(--dsw-alias-label-tertiary);
        font-weight: 400;
        text-align: left;
      }
      .dsb-chip:hover .dsb-chipLabel {
        color: var(--dsw-alias-label-secondary);
      }
      .dsb-chipAmount {
        flex: 0 0 auto;
        color: var(--dsw-alias-label-primary);
        font-size: 13px;
        font-weight: 600;
        line-height: 18px;
        font-variant-numeric: tabular-nums;
      }
      div:has(> [data-slot="sidebar.footer.action"] > [data-slot-item] > .dsb-chip) {
        flex-direction: column;
        align-items: stretch;
        gap: 2px;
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
        flex-wrap: wrap;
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
      .dsb-buttonGhost {
        border-color: transparent;
        color: var(--dsw-alias-label-primary);
      }
      .dsb-buttonGhost:hover:not(:disabled) {
        background: var(--dsw-alias-interactive-bg-hover);
      }
      .dsb-cardActions {
        display: flex;
        flex: 0 0 auto;
        flex-wrap: wrap;
        align-items: center;
        justify-content: flex-end;
        gap: 4px;
      }
      .dsb-cardActions .dsb-button {
        height: 36px;
        padding: 0 14px;
        border-radius: var(--dsw-radius-md);
        font-size: 14px;
        line-height: 22px;
      }
      .dsb-actions {
        display: flex;
        gap: 8px;
        margin-top: 2px;
      }
      .dsb-warning {
        padding-left: 8px;
        border-left: 2px solid var(--dsw-alias-state-warn-primary);
        color: var(--dsw-alias-label-primary);
      }
      .dsb-modalRoot {
        pointer-events: auto;
        position: fixed;
        inset: 0;
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: max(24px, var(--dsh-frame-overlay-top, 24px)) 24px;
      }
      .dsb-modalMask {
        position: absolute;
        inset: var(--dsh-frame-chrome-top, 0px) 0 0;
        background: var(--dsw-alias-bg-mask-1);
        backdrop-filter: var(--dsw-mask-blur);
        animation: dsb-modal-fade var(--ds-transition-duration, 160ms) var(--ds-ease-in-out, ease);
      }
      .dsb-modalDialog {
        box-sizing: border-box;
        position: relative;
        z-index: 1;
        display: flex;
        flex-direction: column;
        gap: 20px;
        width: min(380px, 100%);
        max-height: 100%;
        padding: 0 0 24px;
        overflow: hidden;
        border-radius: var(--dsw-radius-panel);
        background: var(--dsw-alias-bg-layer-2);
        box-shadow: var(--dsw-elevation-prominent);
        color: var(--dsw-alias-label-primary);
        font-size: 13px;
        line-height: 20px;
        animation: dsb-modal-fade var(--ds-transition-duration, 160ms) var(--ds-ease-in-out, ease);
      }
      .dsb-modalDialog:focus {
        outline: none;
      }
      @keyframes dsb-modal-fade {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @media (prefers-reduced-motion: reduce) {
        .dsb-modalMask,
        .dsb-modalDialog {
          animation: none;
        }
      }
      .dsb-modalContent {
        display: flex;
        flex: 1 1 auto;
        flex-direction: column;
        min-width: 0;
        min-height: 0;
        overflow: hidden;
      }
      .dsb-modalHeader {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 22px 24px 12px;
      }
      .dsb-modalTitle {
        margin: 0;
        color: var(--dsw-alias-label-primary);
        font-size: 16px;
        line-height: 24px;
        font-weight: 500;
      }
      .dsb-modalClose {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        padding: 0;
        border: 0;
        border-radius: var(--dsw-radius-sm);
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        cursor: pointer;
      }
      .dsb-modalClose:hover {
        background: var(--dsw-alias-interactive-bg-hover);
        color: var(--dsw-alias-label-primary);
      }
      .dsb-modalClose:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 1px;
      }
      .dsb-modalBody {
        display: flex;
        flex-direction: column;
        gap: 16px;
        min-height: 0;
        padding: 8px 24px 0;
        overflow-y: auto;
      }
      .dsb-modalBody .dsb-message {
        margin: 0;
      }
      .dsb-modalStale {
        display: flex;
      }
      .dsb-modalFooter {
        display: flex;
        flex: none;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 0 24px;
      }
      .dsb-modalButton {
        box-sizing: border-box;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        height: 36px;
        padding: 0 14px;
        border: 0;
        border-radius: var(--dsw-radius-md);
        background: transparent;
        color: var(--dsw-alias-label-primary);
        font: inherit;
        font-size: 14px;
        line-height: 22px;
        white-space: nowrap;
        cursor: pointer;
      }
      .dsb-modalButton:disabled,
      .dsb-modalButton[aria-disabled="true"] {
        opacity: 0.4;
        cursor: not-allowed;
      }
      .dsb-modalButton:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 1px;
      }
      .dsb-modalButtonOutline {
        box-shadow: inset 0 0 0 var(--dsh-hairline-width, 0.5px) var(--dsw-alias-border-l3);
      }
      .dsb-modalButtonOutline:hover:not(:disabled) {
        background: var(--dsw-alias-interactive-bg-hover);
      }
      .dsb-modalButtonPrimary {
        background: var(--dsw-alias-button-primary-fill);
        color: var(--dsw-alias-label-primary-foreground);
      }
      .dsb-modalButtonPrimary:hover:not(:disabled) {
        background: var(--dsw-alias-button-primary-hover);
      }
      .dsb-brandBadge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: none;
        width: 36px;
        height: 36px;
        border-radius: 8px;
        background: ${DSB_BRAND};
        color: #ffffff;
      }
      .dsb-account {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }
      .dsb-accountText {
        flex: 1 1 auto;
        min-width: 0;
      }
      .dsb-accountTitle {
        overflow: hidden;
        color: var(--dsw-alias-label-primary);
        font-size: 14px;
        line-height: 20px;
        font-weight: 600;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .dsb-accountSub {
        overflow-wrap: anywhere;
        color: var(--dsw-alias-label-secondary);
        font-size: 13px;
        line-height: 18px;
      }
      .dsb-stats {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }
      .dsb-stat {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
        padding: 10px 12px;
        border: 1px solid var(--dsw-alias-border-l3);
        border-radius: var(--dsw-radius-sm);
        background: var(--dsw-alias-bg-layer-1);
      }
      .dsb-statAccent {
        border-color: color-mix(in srgb, ${DSB_BRAND} 70%, transparent);
        background: color-mix(in srgb, ${DSB_BRAND} 10%, var(--dsw-alias-bg-layer-1));
      }
      .dsb-statLabel {
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
      }
      .dsb-statValue {
        overflow-wrap: anywhere;
        color: var(--dsw-alias-label-primary);
        font-size: 20px;
        line-height: 28px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .dsb-statSub {
        overflow-wrap: anywhere;
        color: var(--dsw-alias-label-tertiary);
        font-size: 12px;
        line-height: 18px;
      }
      .dsb-stats--settings {
        width: 100%;
        align-self: stretch;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      }
      .dsb-statsHint {
        margin: 0;
      }
      .dsb-modalHint {
        margin: 0;
        color: var(--dsw-alias-label-tertiary);
        font-size: 12px;
        line-height: 18px;
      }
    `;

    function DeepSeekLogo({ width = 18, fill = DSB_BRAND }) {
      const height = (width * DSB_LOGO_VIEWBOX.height) / DSB_LOGO_VIEWBOX.width;
      return h(
        'svg',
        {
          width,
          height,
          viewBox: `0 0 ${DSB_LOGO_VIEWBOX.width} ${DSB_LOGO_VIEWBOX.height}`,
          fill: 'none',
          'aria-hidden': 'true',
          focusable: 'false',
        },
        h('path', { d: DSB_LOGO_PATH, fill }),
      );
    }

    function CloseIcon() {
      return h(
        'svg',
        {
          width: 14,
          height: 14,
          viewBox: '0 0 16 16',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.6,
          strokeLinecap: 'round',
          'aria-hidden': 'true',
          focusable: 'false',
        },
        h('path', { d: 'M4 4l8 8M12 4l-8 8' }),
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

    function spendDayKey(timestamp) {
      const date = new Date(timestamp);
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${date.getFullYear()}-${month}-${day}`;
    }

    function spendDayKeyDaysAgo(now, daysAgo) {
      const date = new Date(now);
      date.setHours(12, 0, 0, 0);
      date.setDate(date.getDate() - daysAgo);
      return spendDayKey(date.getTime());
    }

    function roundSpending(value) {
      return Math.round(value * 1e6) / 1e6;
    }

    function formatSpending(value) {
      if (!Number.isFinite(value) || value <= 0) return '0';
      const digits = value >= 1 ? 2 : 4;
      return value
        .toFixed(digits)
        .replace(/(\.\d*[1-9])0+$/, '$1')
        .replace(/\.0+$/, '');
    }

    function loadSpendData() {
      try {
        const storage = window.localStorage;
        if (!storage) return { version: 1, series: {} };
        const raw = storage.getItem(SPEND_STORAGE_KEY);
        if (typeof raw !== 'string') return { version: 1, series: {} };
        const parsed = JSON.parse(raw);
        if (
          !parsed ||
          parsed.version !== 1 ||
          !parsed.series ||
          typeof parsed.series !== 'object' ||
          Array.isArray(parsed.series)
        ) {
          return { version: 1, series: {} };
        }
        return parsed;
      } catch {
        return { version: 1, series: {} };
      }
    }

    function saveSpendData(data) {
      try {
        window.localStorage.setItem(SPEND_STORAGE_KEY, JSON.stringify(data));
      } catch {
        // Local storage can be unavailable; spend history is best-effort.
      }
    }

    function pruneSpendDays(days, now) {
      const allowed = new Set();
      for (let i = 0; i < SPEND_RETENTION_DAYS; i += 1) {
        allowed.add(spendDayKeyDaysAgo(now, i));
      }
      for (const key of Object.keys(days)) {
        if (!allowed.has(key)) delete days[key];
      }
    }

    function summarizeSpend(series, now) {
      const days =
        series && series.days && typeof series.days === 'object' ? series.days : {};
      let spent30d = 0;
      for (let i = 0; i < SPEND_WINDOW_DAYS; i += 1) {
        const value = Number(days[spendDayKeyDaysAgo(now, i)]);
        if (Number.isFinite(value) && value > 0) spent30d += value;
      }
      const today = Number(days[spendDayKeyDaysAgo(now, 0)]);
      return {
        hasData: Boolean(series && Number(series.samples) >= 2),
        today: Number.isFinite(today) && today > 0 ? roundSpending(today) : 0,
        spent30d: roundSpending(spent30d),
      };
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
          spend: null,
        };
        this.listeners = new Set();
        this.disposed = false;
        this.timer = undefined;
        this.controller = undefined;
        this.pending = undefined;
        this.spendData = loadSpendData();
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
            const source = typeof data.source === 'string' ? data.source : null;
            const keyHint = typeof data.keyHint === 'string' ? data.keyHint : null;
            if (configured && balance && !error) {
              this.trackSpend(source, keyHint, balance);
            }
            this.set({
              status: configured ? (error ? 'error' : 'ready') : 'unconfigured',
              refreshing: false,
              configured,
              source,
              keyHint,
              balance,
              error,
              fetchedAt: typeof data.fetchedAt === 'number' ? data.fetchedAt : null,
              spend:
                configured && balance ? this.spendSummary(source, keyHint, balance) : null,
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

      trackSpend(source, keyHint, balance) {
        if (!balance || !Array.isArray(balance.infos) || !Number.isFinite(balance.fetchedAt)) {
          return;
        }
        // Other DSH windows may have recorded newer observations; merge with the
        // persisted state instead of overwriting it from a stale in-memory copy.
        this.spendData = loadSpendData();
        const accountId = `${source || 'unknown'}:${keyHint || 'unknown'}`;
        let changed = false;
        for (const info of balance.infos) {
          if (!info || typeof info.currency !== 'string') continue;
          const total = Number(info.totalBalance);
          if (!Number.isFinite(total)) continue;
          const key = `${accountId}|${info.currency}`;
          let series = this.spendData.series[key];
          if (!series || typeof series !== 'object' || Array.isArray(series)) {
            this.spendData.series[key] = {
              last: info.totalBalance,
              lastAt: balance.fetchedAt,
              days: {},
              samples: 1,
            };
            changed = true;
            continue;
          }
          if (!Number.isFinite(series.lastAt) || balance.fetchedAt <= series.lastAt) continue;
          if (!series.days || typeof series.days !== 'object' || Array.isArray(series.days)) {
            series.days = {};
          }
          const previous = Number(series.last);
          const day = spendDayKey(balance.fetchedAt);
          const gap = balance.fetchedAt - series.lastAt;
          const sameDay = spendDayKey(series.lastAt) === day;
          if (
            Number.isFinite(previous) &&
            total < previous &&
            gap <= SPEND_MAX_GAP_MS &&
            sameDay
          ) {
            const delta = roundSpending(previous - total);
            if (delta > 0) {
              series.days[day] = roundSpending((Number(series.days[day]) || 0) + delta);
            }
          }
          const samples = Number(series.samples);
          series.samples = (Number.isFinite(samples) && samples >= 1 ? samples : 1) + 1;
          series.last = info.totalBalance;
          series.lastAt = balance.fetchedAt;
          pruneSpendDays(series.days, balance.fetchedAt);
          changed = true;
        }
        if (changed) saveSpendData(this.spendData);
      }

      spendSummary(source, keyHint, balance) {
        if (!balance || !Array.isArray(balance.infos) || balance.infos.length === 0) return null;
        const accountId = `${source || 'unknown'}:${keyHint || 'unknown'}`;
        const now = Date.now();
        const currencies = {};
        for (const info of balance.infos) {
          if (!info || typeof info.currency !== 'string') continue;
          currencies[info.currency] = summarizeSpend(
            this.spendData.series[`${accountId}|${info.currency}`],
            now,
          );
        }
        return { accountId, currencies };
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

    function BalanceModal({ store, t, onClose }) {
      const snapshot = useBalanceSnapshot(store);
      const dialogRef = React.useRef(null);
      const titleId = React.useId();
      const hasBalance = Boolean(snapshot.balance);
      const errorMessage = snapshot.error ? messageForError(t, snapshot.error) : null;

      React.useEffect(() => {
        const previous = document.activeElement;
        const dialog = dialogRef.current;
        if (dialog) dialog.focus();
        const handleKeyDown = (event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            onClose();
            return;
          }
          if (event.key !== 'Tab' || !dialog) return;
          const focusable = Array.from(
            dialog.querySelectorAll(
              'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
            ),
          );
          if (focusable.length === 0) {
            event.preventDefault();
            dialog.focus();
            return;
          }
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          const active = document.activeElement;
          if (event.shiftKey) {
            if (active === first || active === dialog || !dialog.contains(active)) {
              event.preventDefault();
              last.focus();
            }
          } else if (active === last || active === dialog || !dialog.contains(active)) {
            event.preventDefault();
            first.focus();
          }
        };
        document.addEventListener('keydown', handleKeyDown, true);
        return () => {
          document.removeEventListener('keydown', handleKeyDown, true);
          if (previous && previous.isConnected && typeof previous.focus === 'function') {
            previous.focus();
          }
        };
      }, [onClose]);

      let accountSubtitle;
      if (snapshot.source === 'plugin') {
        accountSubtitle = t('accountKey', { hint: snapshot.keyHint || '••••' });
      } else if (snapshot.source === 'shared') {
        accountSubtitle = t('accountShared');
      } else {
        accountSubtitle = snapshot.error ? t('accountUnavailable') : t('notConfigured');
      }

      const notices = [];
      if (errorMessage !== null) {
        notices.push(
          h(
            'p',
            { key: 'error', className: 'dsb-error dsb-message', role: 'alert' },
            errorMessage,
          ),
        );
        if (hasBalance) {
          notices.push(
            h(
              'div',
              { key: 'stale', className: 'dsb-modalStale' },
              h('span', { className: 'dsb-badge dsb-stale' }, t('staleBadge')),
            ),
          );
        }
      }
      if (hasBalance && !snapshot.balance.isAvailable) {
        notices.push(
          h(
            'p',
            { key: 'insufficient', className: 'dsb-warning dsb-message' },
            t('insufficient'),
          ),
        );
      }

      let details = null;
      if (!snapshot.configured) {
        if (snapshot.status === 'loading' && !snapshot.error) {
          details = h(
            'p',
            { className: 'dsb-muted dsb-message', role: 'status' },
            t('loading'),
          );
        } else if (!snapshot.error) {
          details = h('p', { className: 'dsb-muted dsb-message' }, t('modalNoKeyHint'));
        }
      } else if (hasBalance) {
        details =
          snapshot.balance.infos.length === 0
            ? h('p', { className: 'dsb-muted dsb-message' }, t('noBalance'))
            : h(
                'div',
                { className: 'dsb-stats' },
                snapshot.balance.infos.flatMap((info, index) => {
                  const prefix = `${info.currency}-${index}`;
                  return [
                    h(
                      'div',
                      {
                        key: `${prefix}-available`,
                        className: 'dsb-stat dsb-statAccent',
                      },
                      h(
                        'span',
                        { className: 'dsb-statLabel' },
                        t(snapshot.balance.isAvailable ? 'available' : 'total'),
                      ),
                      h('strong', { className: 'dsb-statValue' }, amountText(info)),
                      info.toppedUpBalance === null
                        ? null
                        : h(
                            'span',
                            { className: 'dsb-statSub' },
                            t('modalToppedUp', {
                              amount: `${info.toppedUpBalance} ${info.currency}`,
                            }),
                          ),
                    ),
                    h(
                      'div',
                      { key: `${prefix}-granted`, className: 'dsb-stat' },
                      h('span', { className: 'dsb-statLabel' }, t('granted')),
                      h(
                        'strong',
                        { className: 'dsb-statValue' },
                        info.grantedBalance === null
                          ? '—'
                          : `${info.grantedBalance} ${info.currency}`,
                      ),
                      info.grantedBalance === null
                        ? null
                        : h('span', { className: 'dsb-statSub' }, t('modalGrantedSub')),
                    ),
                  ];
                }),
              );
      } else if (!snapshot.error) {
        details = h(
          'p',
          { className: 'dsb-muted dsb-message', role: 'status' },
          t('loading'),
        );
      }

      return ReactDOM.createPortal(
        h(
          'div',
          { className: 'dsb-modalRoot', role: 'presentation' },
          h('div', {
            className: 'dsb-modalMask',
            'aria-hidden': 'true',
            onClick: onClose,
          }),
          h(
            'div',
            {
              ref: dialogRef,
              tabIndex: -1,
              className: 'dsb-modalDialog',
              role: 'dialog',
              'aria-modal': 'true',
              'aria-labelledby': titleId,
              'aria-busy': snapshot.refreshing ? 'true' : undefined,
            },
            h(
              'div',
              { className: 'dsb-modalContent' },
              h(
                'div',
                { className: 'dsb-modalHeader' },
                h('h2', { id: titleId, className: 'dsb-modalTitle' }, t('title')),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dsb-modalClose',
                    'aria-label': t('close'),
                    onClick: onClose,
                  },
                  h(CloseIcon),
                ),
              ),
              h(
                'div',
                { className: 'dsb-modalBody' },
                notices,
                h(
                  'div',
                  { className: 'dsb-account' },
                  h(
                    'span',
                    { className: 'dsb-brandBadge' },
                    h(DeepSeekLogo, { width: 24, fill: '#ffffff' }),
                  ),
                  h(
                    'div',
                    { className: 'dsb-accountText' },
                    h('div', { className: 'dsb-accountTitle' }, t('accountTitle')),
                    h('div', { className: 'dsb-accountSub' }, accountSubtitle),
                  ),
                ),
                details,
                h('p', { className: 'dsb-modalHint' }, t('modalSettingsHint')),
              ),
            ),
            h(
              'div',
              { className: 'dsb-modalFooter' },
              h(
                'button',
                {
                  type: 'button',
                  className: 'dsb-modalButton dsb-modalButtonOutline',
                  'aria-disabled': snapshot.refreshing ? 'true' : undefined,
                  onClick: () => {
                    if (!snapshot.refreshing) void store.refresh(true);
                  },
                },
                snapshot.refreshing ? t('refreshing') : t('refresh'),
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'dsb-modalButton dsb-modalButtonPrimary',
                  onClick: () => {
                    window.open(TOP_UP_URL, '_blank', 'noopener,noreferrer');
                  },
                },
                t('topUp'),
              ),
            ),
          ),
        ),
        document.body,
      );
    }

    function BalanceChip({ wide, store, t }) {
      const snapshot = useBalanceSnapshot(store);
      const [open, setOpen] = React.useState(false);
      const closeModal = React.useCallback(() => setOpen(false), []);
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
        React.Fragment,
        null,
        h(
          'button',
          {
            type: 'button',
            className,
            title,
            'aria-label': ariaLabel,
            'aria-busy': snapshot.refreshing ? 'true' : undefined,
            onClick: () => {
              setOpen(true);
              void store.refresh(true);
            },
          },
          h(
            'span',
            { className: 'dsb-chipIcon' },
            h(DeepSeekLogo, { width: wide ? 20 : 22 }),
          ),
          wide
            ? h('span', { className: 'dsb-chipLabel' }, t('brand'))
            : null,
          wide ? h('span', { className: 'dsb-chipAmount' }, display) : null,
        ),
        open ? h(BalanceModal, { store, t, onClose: closeModal }) : null,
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

    function statValueLines(values) {
      if (values.length === 1) return values[0];
      return values.map((value, index) =>
        h(
          React.Fragment,
          { key: `${index}-${value}` },
          index > 0 ? h('br') : null,
          value,
        ),
      );
    }

    function BalanceStats({ snapshot, t }) {
      const balance = snapshot.balance;
      if (!balance || !Array.isArray(balance.infos) || balance.infos.length === 0) return null;
      const infos = balance.infos;
      const currencies = (snapshot.spend && snapshot.spend.currencies) || {};

      const toppedUp = infos
        .filter((info) => info.toppedUpBalance !== null)
        .map((info) =>
          t('modalToppedUp', { amount: `${info.toppedUpBalance} ${info.currency}` }),
        );
      const spent = infos.map((info) => {
        const stats = currencies[info.currency];
        return stats && stats.hasData
          ? `${formatSpending(stats.spent30d)} ${info.currency}`
          : '—';
      });
      const today = infos
        .map((info) => {
          const stats = currencies[info.currency];
          return stats && stats.hasData
            ? `${formatSpending(stats.today)} ${info.currency}`
            : null;
        })
        .filter(Boolean);

      return h(
        React.Fragment,
        null,
        h(
          'div',
          { className: 'dsb-stats dsb-stats--settings' },
          h(
            'div',
            { className: 'dsb-stat dsb-statAccent' },
            h(
              'span',
              { className: 'dsb-statLabel' },
              t(balance.isAvailable ? 'available' : 'total'),
            ),
            h(
              'strong',
              { className: 'dsb-statValue' },
              statValueLines(infos.map((info) => amountText(info))),
            ),
            toppedUp.length > 0
              ? h('span', { className: 'dsb-statSub' }, toppedUp.join(' · '))
              : null,
          ),
          h(
            'div',
            { className: 'dsb-stat' },
            h('span', { className: 'dsb-statLabel' }, t('spentLabel')),
            h('strong', { className: 'dsb-statValue' }, statValueLines(spent)),
            h(
              'span',
              { className: 'dsb-statSub' },
              today.length > 0
                ? t('spentToday', { amount: today.join(' · ') })
                : t('spendNoData'),
            ),
          ),
          h(
            'div',
            { className: 'dsb-stat' },
            h('span', { className: 'dsb-statLabel' }, t('limitLabel')),
            h('strong', { className: 'dsb-statValue' }, '—'),
            h('span', { className: 'dsb-statSub' }, t('limitUnknown')),
          ),
        ),
        h('p', { className: 'dsb-muted dsb-help dsb-statsHint' }, t('spentHint')),
      );
    }

    function SettingsPage({ store, t }) {
      const snapshot = useBalanceSnapshot(store);
      const inputId = React.useId();
      const inputRef = React.useRef(null);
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

      function handleSignIn() {
        const input = inputRef.current;
        if (input) {
          if (typeof input.scrollIntoView === 'function') {
            input.scrollIntoView({ block: 'center', behavior: 'smooth' });
          }
          if (typeof input.focus === 'function') input.focus({ preventScroll: true });
        }
        window.open(API_KEYS_URL, '_blank', 'noopener,noreferrer');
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
          h(BalanceStats, { snapshot, t }),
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
              'div',
              { className: 'dsb-cardActions' },
              !snapshot.configured
                ? h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsb-button dsb-buttonPrimary',
                      onClick: handleSignIn,
                    },
                    t('signIn'),
                  )
                : null,
              h(
                'button',
                {
                  type: 'button',
                  className: 'dsb-button',
                  onClick: () => {
                    window.open(TOP_UP_URL, '_blank', 'noopener,noreferrer');
                  },
                },
                t('topUp'),
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'dsb-button dsb-buttonGhost',
                  disabled: snapshot.refreshing || busy !== null,
                  'aria-busy': snapshot.refreshing ? 'true' : undefined,
                  onClick: () => {
                    void handleRefresh();
                  },
                },
                snapshot.refreshing ? t('refreshing') : t('refresh'),
              ),
              snapshot.source === 'plugin'
                ? h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsb-button dsb-buttonGhost',
                      disabled: busy !== null,
                      title: t('remove'),
                      onClick: () => void handleRemove(),
                    },
                    busy === 'remove' ? t('removing') : t('signOut'),
                  )
                : null,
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
              ref: inputRef,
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
        ),
      );
    }

    function SettingsIcon({ size = 18 }) {
      return h(DeepSeekLogo, { width: size });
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
