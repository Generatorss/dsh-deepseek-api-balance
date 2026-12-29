<div align="center">

<img src="https://raw.githubusercontent.com/Generatorss/dsh-deepseek-api-balance/main/icon.svg" alt="DeepSeek API Balance" width="104" height="104">

# DeepSeek API Balance

**Your DeepSeek API budget at a glance — right inside DeepSeek Harness.**

[![CI](https://github.com/Generatorss/dsh-deepseek-api-balance/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Generatorss/dsh-deepseek-api-balance/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/dsh-plugin-deepseek-api-balance?style=flat-square)](https://www.npmjs.com/package/dsh-plugin-deepseek-api-balance)
[![Version](https://img.shields.io/badge/version-0.8.1-4D6BFE?style=flat-square)](https://github.com/Generatorss/dsh-deepseek-api-balance/releases)
[![DSH](https://img.shields.io/badge/DSH-0.3.x%20%7C%200.4.x-111827?style=flat-square)](https://github.com/deepseek-ai/deepseek-harness)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://github.com/Generatorss/dsh-deepseek-api-balance/blob/main/LICENSE)
![UI languages](https://img.shields.io/badge/UI-RU%20%C2%B7%20EN%20%C2%B7%20DE%20%C2%B7%20FR%20%C2%B7%20ZH-6B7280?style=flat-square)

[Русский](#русский) · [English](#english) · [Deutsch](#deutsch)

<img src="https://raw.githubusercontent.com/Generatorss/dsh-deepseek-api-balance/main/docs/social-preview.png" alt="DeepSeek API Balance preview" width="880">

</div>

---

## Interface

**Sidebar indicator**

![DeepSeek API balance in the sidebar](https://raw.githubusercontent.com/Generatorss/dsh-deepseek-api-balance/main/docs/screenshots/sidebar.png)

**Balance window**

![DeepSeek API balance window](https://raw.githubusercontent.com/Generatorss/dsh-deepseek-api-balance/main/docs/screenshots/balance-window.png)

**Settings → DeepSeek API**

![DeepSeek API settings page](https://raw.githubusercontent.com/Generatorss/dsh-deepseek-api-balance/main/docs/screenshots/settings.png)

---

## Русский

> **Баланс API — всегда перед глазами.**

**DeepSeek API Balance** — независимый плагин для DeepSeek Harness. Он держит баланс DeepSeek API на виду в боковой панели, по клику открывает подробную сводку и позволяет управлять ключом и пополнением, не покидая DSH.

### Возможности

- **Индикатор в боковой панели.** Логотип DeepSeek, приглушённая подпись и выделенная сумма; действия плагинов расположены друг под другом.
- **Окно баланса.** Доступные, пополненные и подарочные средства по каждой валюте, а также кнопки «Обновить» и «Пополнить». Закрывается по `Esc`, щелчку по фону или кнопке закрытия.
- **Настройки.** Карточки «Доступно», «Расход за 30 дней» с суммой за сегодня и «Остаток лимита»; кнопки «Пополнить», «Обновить», «Войти» и «Выйти».
- **Актуальные данные.** Баланс обновляется каждые 60 секунд, при открытии окна и по запросу. Если запрос не удался, показывается последний известный баланс с пометкой.
- **Пять языков интерфейса:** русский, английский, немецкий, французский и китайский.

### Установка

Поддерживаются DSH `^0.3.0-rc.4` и `^0.4.0-rc.1` (включая обновление до 0.4). Сборка и зависимости не требуются.

**1. В интерфейсе DSH.** Откройте **Плагины → Добавить плагин**, вставьте `github:Generatorss/dsh-deepseek-api-balance#v0.8.1` и подтвердите установку. Если плагин не включился автоматически, включите его вручную.

**2. Через CLI.** Для профиля `desktop` (для другого профиля подставьте его имя):

```sh
dsh plugin --profile desktop add github:Generatorss/dsh-deepseek-api-balance#v0.8.1
```

**3. Из npm.**

```sh
dsh plugin --profile desktop add dsh-plugin-deepseek-api-balance@0.8.1
```

**4. Из локальной копии.**

```sh
git clone https://github.com/Generatorss/dsh-deepseek-api-balance.git
dsh plugin --profile desktop add ./dsh-deepseek-api-balance
```

В интерфейсе DSH также можно указать абсолютный путь к папке репозитория. Если DSH попросит перезапуск, перезапустите его.

### Настройка

1. Откройте **Настройки → DeepSeek API**.
2. Если ключа ещё нет, нажмите **Войти**: откроется [страница API-ключей DeepSeek](https://platform.deepseek.com/api_keys), а фокус перейдёт в поле ключа. Вставьте ключ и нажмите **Сохранить ключ**.
3. Вернитесь в основное окно — индикатор появится внизу боковой панели.

Если в DSH уже задан `DEEPSEEK_API_KEY`, отдельный ключ не нужен: плагин автоматически использует его как запасной.

### Правила и предостережения

> **«Расход» — оценка, а не официальная выписка DeepSeek.** Плагин суммирует снижения общего баланса между последовательными проверками за последние 30 дней. Учитываются только проверки, сделанные во время работы плагина: с интервалом не более 15 минут и в пределах одних локальных суток. После долгого перерыва или наступления новых суток отсчёт начинается заново. Первая проверка показывает «—». Пополнения расходом не считаются. Сверяйте точные суммы в [DeepSeek Platform → Usage](https://platform.deepseek.com/usage).

> **Вместо остатка лимита отображается «—».** `GET /user/balance` не возвращает лимиты. Месячные лимиты проектов задаются в DeepSeek Platform, но через API-ключ недоступны.

- **«Выйти» не отзывает ключ.** Кнопка удаляет только ключ, сохранённый плагином. Она не аннулирует ключ в DeepSeek и не завершает сеанс в веб-кабинете Platform. Если задан общий `DEEPSEEK_API_KEY`, плагин продолжит работать с ним.
- **Хранение ключа.** Плагин хранит ключ в локальном хранилище учётных данных DSH как запись `deepseek-api-balance/api-key` — не в конфигурации профиля и не в `localStorage`. Ключ отправляется только в `https://api.deepseek.com/user/balance` в заголовке `Authorization`; других сетевых запросов плагин не делает.
- **Локальные данные.** Оценка расхода (день, валюта, последний остаток и замаскированная часть ключа) хранится в `localStorage` до 31 дня. Полный ключ туда не попадает.
- **Сеть и ошибки.** Запрос ограничен 15 секундами. Если DeepSeek недоступен, показывается последний известный баланс с пометкой «Последнее известное значение».
- **Windows Desktop.** В свёрнутой боковой панели нижние действия DSH скрыты. На других платформах остаётся компактный значок.
- **Безопасность.** Никогда не публикуйте ключ. Если он утёк, отзовите его в [Platform → API Keys](https://platform.deepseek.com/api_keys).

### Ссылки

| Ресурс | Адрес |
| --- | --- |
| Исходный код, вопросы и предложения | [github.com/Generatorss/dsh-deepseek-api-balance](https://github.com/Generatorss/dsh-deepseek-api-balance) |
| API-ключи DeepSeek | [platform.deepseek.com/api_keys](https://platform.deepseek.com/api_keys) |
| Пополнение баланса | [platform.deepseek.com/top_up](https://platform.deepseek.com/top_up) |
| Расход и статистика | [platform.deepseek.com/usage](https://platform.deepseek.com/usage) |
| Документация API: баланс | [GET /user/balance](https://api-docs.deepseek.com/api/get-user-balance/) |
| DeepSeek Harness | [github.com/deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) |

Тесты: `npm test` — встроенный набор тестов Node.js, без сети и зависимостей. Проверка ссылок: `npm run check:links`. Лицензия: [MIT](https://github.com/Generatorss/dsh-deepseek-api-balance/blob/main/LICENSE).

---

## English

> **Your DeepSeek API budget at a glance.**

**DeepSeek API Balance** is an independent plugin for DeepSeek Harness. It keeps your DeepSeek API balance in view in the sidebar, opens a detailed summary on click and lets you manage your key and top-ups without leaving DSH.

### Features

- **Sidebar indicator.** DeepSeek logo, muted label and prominent balance; plugin actions are stacked vertically.
- **Balance window.** Available, topped-up and granted funds for every currency, plus **Refresh** and **Top up** actions. Closes with `Esc`, a click on the backdrop or the close button.
- **Settings.** Cards for **Available**, **Spending · 30 days** with today’s amount and **Limit remaining**; actions **Top up**, **Refresh**, **Sign in** and **Sign out**.
- **Always current.** Refreshes every 60 seconds, when the window opens and on demand. If a request fails, the last known balance is shown and marked as stale.
- **Five interface languages:** Russian, English, German, French and Chinese.

### Installation

Supports DSH `^0.3.0-rc.4` and `^0.4.0-rc.1`, including the 0.4 update. No build step or dependencies are needed.

**1. From the DSH interface.** Open **Plugins → Add plugin**, paste `github:Generatorss/dsh-deepseek-api-balance#v0.8.1` and confirm. If the plugin was not enabled automatically, enable it manually.

**2. From the CLI.** For the `desktop` profile (replace the profile name if needed):

```sh
dsh plugin --profile desktop add github:Generatorss/dsh-deepseek-api-balance#v0.8.1
```

**3. From npm.**

```sh
dsh plugin --profile desktop add dsh-plugin-deepseek-api-balance@0.8.1
```

**4. From a local checkout.**

```sh
git clone https://github.com/Generatorss/dsh-deepseek-api-balance.git
dsh plugin --profile desktop add ./dsh-deepseek-api-balance
```

The DSH interface also accepts an absolute path to the repository folder. Restart DSH if it asks you to.

### Setup

1. Open **Settings → DeepSeek API**.
2. If no key is configured, click **Sign in**. The [DeepSeek API keys page](https://platform.deepseek.com/api_keys) opens and the key field receives focus. Paste the key and click **Save key**.
3. Return to the main window: the indicator appears at the bottom of the sidebar.

If DSH already has a `DEEPSEEK_API_KEY` credential, no separate key is needed — the plugin uses it automatically as a fallback.

### Rules and cautions

> **“Spending” is an estimate, not official DeepSeek billing data.** The plugin adds up every decrease in the total balance between consecutive checks over the last 30 days. Only checks taken while the plugin is running — at most 15 minutes apart and within the same local day — are counted. After a long gap or at the start of a new day, counting starts from a fresh baseline. The first check shows “—”. Top-ups are not counted. For exact figures, see [DeepSeek Platform → Usage](https://platform.deepseek.com/usage).

> **“Limit remaining” is shown as “—”.** The balance endpoint does not report spending limits. Monthly project limits can be set in DeepSeek Platform, but they are not visible through an API key.

- **“Sign out” does not revoke the key.** It removes only the key stored by this plugin; it neither revokes the key at DeepSeek nor signs you out of the Platform. A shared `DEEPSEEK_API_KEY` remains active as a fallback.
- **Key storage.** The key is kept in the local DSH credential store as `deepseek-api-balance/api-key`, not in the profile configuration or in `localStorage`. It is sent only to `https://api.deepseek.com/user/balance` in the `Authorization` header; the plugin makes no other network requests.
- **Local data.** The spending estimate (day, currency, last balance and masked part of the key) is kept in `localStorage` for up to 31 days. The full key is never stored there.
- **Network and failures.** Requests time out after 15 seconds. If DeepSeek is unreachable, the last known balance is shown and marked **Last known value**.
- **Windows Desktop.** Footer actions are hidden while the sidebar is collapsed; other platforms keep a compact icon.
- **Stay safe.** Never publish your key. If it leaks, revoke it in [Platform → API Keys](https://platform.deepseek.com/api_keys).

### Links

| Resource | Link |
| --- | --- |
| Source code, questions and suggestions | [github.com/Generatorss/dsh-deepseek-api-balance](https://github.com/Generatorss/dsh-deepseek-api-balance) |
| DeepSeek API keys | [platform.deepseek.com/api_keys](https://platform.deepseek.com/api_keys) |
| Top up balance | [platform.deepseek.com/top_up](https://platform.deepseek.com/top_up) |
| Usage and statistics | [platform.deepseek.com/usage](https://platform.deepseek.com/usage) |
| API reference: balance | [GET /user/balance](https://api-docs.deepseek.com/api/get-user-balance/) |
| DeepSeek Harness | [github.com/deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) |

Tests: `npm test` — a built-in Node.js suite with no network or dependencies. Link check: `npm run check:links`. License: [MIT](https://github.com/Generatorss/dsh-deepseek-api-balance/blob/main/LICENSE).

---

## Deutsch

> **Ihr DeepSeek-API-Budget auf einen Blick.**

**DeepSeek API Balance** ist ein unabhängiges Plugin für DeepSeek Harness. Es zeigt das Guthaben der DeepSeek-API in der Seitenleiste, öffnet per Klick eine ausführliche Übersicht und lässt Sie Schlüssel und Aufladungen verwalten, ohne DSH zu verlassen.

### Funktionen

- **Anzeige in der Seitenleiste.** DeepSeek-Logo, gedämpfte Beschriftung und hervorgehobener Betrag; die Plugin-Aktionen stehen untereinander.
- **Guthabenfenster.** Verfügbares, aufgeladenes und Bonusguthaben für jede Währung sowie die Aktionen **Aktualisieren** und **Aufladen**. Schließt per `Esc`, Klick auf den Hintergrund oder Schaltfläche zum Schließen.
- **Einstellungen.** Karten für **Verfügbar**, **Verbrauch · 30 Tage** mit dem heutigen Betrag und **Verbleibendes Limit**; Aktionen **Aufladen**, **Aktualisieren**, **Anmelden** und **Abmelden**.
- **Immer aktuell.** Aktualisierung alle 60 Sekunden, beim Öffnen des Fensters und auf Wunsch. Schlägt eine Abfrage fehl, erscheint der zuletzt bekannte Stand mit einem Hinweis.
- **Fünf Sprachen der Oberfläche:** Russisch, Englisch, Deutsch, Französisch und Chinesisch.

### Installation

Unterstützt DSH `^0.3.0-rc.4` und `^0.4.0-rc.1` (einschließlich des 0.4-Updates). Es sind weder ein Build-Schritt noch Abhängigkeiten nötig.

**1. In der DSH-Oberfläche.** Öffnen Sie **Plugins → Plugin hinzufügen**, fügen Sie `github:Generatorss/dsh-deepseek-api-balance#v0.8.1` ein und bestätigen Sie. Wird das Plugin nicht automatisch aktiviert, aktivieren Sie es von Hand.

**2. Über die CLI.** Für das Profil `desktop` (ersetzen Sie den Profilnamen bei Bedarf):

```sh
dsh plugin --profile desktop add github:Generatorss/dsh-deepseek-api-balance#v0.8.1
```

**3. Aus npm.**

```sh
dsh plugin --profile desktop add dsh-plugin-deepseek-api-balance@0.8.1
```

**4. Aus einer lokalen Kopie.**

```sh
git clone https://github.com/Generatorss/dsh-deepseek-api-balance.git
dsh plugin --profile desktop add ./dsh-deepseek-api-balance
```

Die DSH-Oberfläche akzeptiert auch einen absoluten Pfad zum Repository-Ordner. Starten Sie DSH neu, wenn Sie dazu aufgefordert werden.

### Einrichtung

1. Öffnen Sie **Einstellungen → DeepSeek API**.
2. Ist noch kein Schlüssel gesetzt, klicken Sie auf **Anmelden**: Die [DeepSeek-API-Schlüsselseite](https://platform.deepseek.com/api_keys) wird geöffnet, und der Fokus liegt im Schlüsselfeld. Fügen Sie den Schlüssel ein und klicken Sie auf **Schlüssel speichern**.
3. Kehren Sie zum Hauptfenster zurück: Die Anzeige erscheint unten in der Seitenleiste.

Als Ausweichlösung nutzt das Plugin automatisch einen bereits in DSH hinterlegten `DEEPSEEK_API_KEY`.

### Regeln und Hinweise

> **„Verbrauch“ ist eine Schätzung, keine offizielle Abrechnung von DeepSeek.** Das Plugin summiert alle Rückgänge des Gesamtguthabens zwischen aufeinanderfolgenden Prüfungen der letzten 30 Tage. Gezählt werden nur Prüfungen, die während der Laufzeit des Plugins stattfinden – im Abstand von höchstens 15 Minuten und innerhalb desselben lokalen Tages. Nach einer langen Pause oder zu Beginn eines neuen Tages beginnt die Zählung mit einer neuen Vergleichsbasis. Die erste Prüfung zeigt „—“ an. Aufladungen zählen nicht als Verbrauch. Genaue Werte finden Sie unter [DeepSeek Platform → Usage](https://platform.deepseek.com/usage).

> **„Verbleibendes Limit“ wird als „—“ angezeigt.** `GET /user/balance` meldet keine Limits. Monatliche Projektlimits können in DeepSeek Platform festgelegt werden, sind aber über einen API-Schlüssel nicht sichtbar.

- **„Abmelden“ widerruft den Schlüssel nicht.** Die Schaltfläche löscht nur den in diesem Plugin gespeicherten Schlüssel. Sie widerruft ihn nicht bei DeepSeek und meldet Sie nicht von der Platform ab. Ein gemeinsamer `DEEPSEEK_API_KEY` bleibt als Rückfalloption aktiv.
- **Schlüsselspeicher.** Der Schlüssel liegt im lokalen DSH-Anmeldespeicher als `deepseek-api-balance/api-key`, nicht in der Profilkonfiguration und nicht im `localStorage`. Er wird ausschließlich an `https://api.deepseek.com/user/balance` im Header `Authorization` gesendet; weitere Netzwerkanfragen stellt das Plugin nicht.
- **Lokale Daten.** Die Verbrauchsschätzung (Tag, Währung, letzter Kontostand und maskierter Teil des Schlüssels) wird bis zu 31 Tage im `localStorage` aufbewahrt. Der vollständige Schlüssel wird dort nie gespeichert.
- **Netzwerk und Fehler.** Anfragen haben eine Zeitüberschreitung von 15 Sekunden. Ist DeepSeek nicht erreichbar, erscheint der zuletzt bekannte Stand mit dem Hinweis **Zuletzt bekannter Stand**.
- **Windows Desktop.** Bei eingeklappter Seitenleiste werden die unteren Aktionen ausgeblendet; auf anderen Plattformen bleibt ein kompaktes Symbol.
- **Sicherheit.** Veröffentlichen Sie Ihren Schlüssel niemals. Wird er preisgegeben, widerrufen Sie ihn umgehend unter [Platform → API Keys](https://platform.deepseek.com/api_keys).

### Links

| Ressource | Link |
| --- | --- |
| Quellcode, Fragen und Vorschläge | [github.com/Generatorss/dsh-deepseek-api-balance](https://github.com/Generatorss/dsh-deepseek-api-balance) |
| DeepSeek-API-Schlüssel | [platform.deepseek.com/api_keys](https://platform.deepseek.com/api_keys) |
| Guthaben aufladen | [platform.deepseek.com/top_up](https://platform.deepseek.com/top_up) |
| Verbrauch und Statistik | [platform.deepseek.com/usage](https://platform.deepseek.com/usage) |
| API-Referenz: Guthaben | [GET /user/balance](https://api-docs.deepseek.com/api/get-user-balance/) |
| DeepSeek Harness | [github.com/deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) |

Tests: `npm test` — integrierte Node.js-Testsuite ohne Netzwerk und Abhängigkeiten. Linkprüfung: `npm run check:links`. Lizenz: [MIT](https://github.com/Generatorss/dsh-deepseek-api-balance/blob/main/LICENSE).
