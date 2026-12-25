<div align="center">

<img src="icon.svg" alt="DeepSeek API Balance" width="104" height="104">

# DeepSeek API Balance

**A clear pulse for your DeepSeek API budget — inside DeepSeek Harness.**

[![CI](https://github.com/Generatorss/dsh-deepseek-api-balance/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Generatorss/dsh-deepseek-api-balance/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/dsh-plugin-deepseek-api-balance?style=flat-square)](https://www.npmjs.com/package/dsh-plugin-deepseek-api-balance)
[![Version](https://img.shields.io/badge/version-0.7.1-4D6BFE?style=flat-square)](https://github.com/Generatorss/dsh-deepseek-api-balance/releases)
[![DSH](https://img.shields.io/badge/DSH-%5E0.3.0--rc.4-111827?style=flat-square)](https://github.com/deepseek-ai/deepseek-harness)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)
![UI languages](https://img.shields.io/badge/UI-RU%20%C2%B7%20EN%20%C2%B7%20DE%20%C2%B7%20FR%20%C2%B7%20ZH-6B7280?style=flat-square)

[Русский](#русский) · [English](#english) · [Deutsch](#deutsch)

<img src="docs/social-preview.png" alt="DeepSeek API Balance preview" width="880">

</div>

---

## Interface

**Sidebar indicator**

![DeepSeek API balance in the sidebar](docs/screenshots/sidebar.png)

**Balance window**

![DeepSeek API balance window](docs/screenshots/balance-window.png)

**Settings → DeepSeek API**

![DeepSeek API settings page](docs/screenshots/settings.png)

---

## Русский

> **Пульс вашего API-бюджета — прямо в рабочем окне.**

**DeepSeek API Balance** — независимый плагин для DeepSeek Harness. Он показывает доступный остаток DeepSeek API в боковой панели, по клику открывает подробную сводку и позволяет управлять ключом и пополнением, не покидая DSH.

### Возможности

- **Показатель в сайдбаре.** Логотип DeepSeek, приглушённое название и выделенная сумма; действия плагинов выстроены в столбик.
- **Окно баланса.** Доступно, пополненный и подарочный остаток по каждой валюте, обновление и переход к пополнению. Закрывается по `Esc`, клику по фону или крестику.
- **Настройки.** Карточки «Доступно», «Расход за 30 дней» с суммой за сегодня и «Остаток лимита»; кнопки «Пополнить», «Обновить», «Войти» и «Выйти».
- **Живые данные.** Автообновление раз в 60 секунд, обновление при открытии окна и вручную. При ошибке показывается последний известный баланс с пометкой.
- **Пять языков интерфейса:** русский, английский, немецкий, французский, китайский.

### Установка

Нужен DSH `^0.3.0-rc.4`; сборка и зависимости не требуются.

**1. Через интерфейс DSH.** Откройте **Плагины → Добавить плагин**, вставьте `github:Generatorss/dsh-deepseek-api-balance#v0.7.1` и подтвердите установку. Включите плагин, если он не включился сам.

**2. Через CLI.** Для профиля `desktop` (для другого профиля замените имя):

```sh
dsh plugin --profile desktop add github:Generatorss/dsh-deepseek-api-balance#v0.7.1
```

**3. Из npm.**

```sh
dsh plugin --profile desktop add dsh-plugin-deepseek-api-balance@0.7.1
```

**4. Из локальной копии.**

```sh
git clone https://github.com/Generatorss/dsh-deepseek-api-balance.git
dsh plugin --profile desktop add ./dsh-deepseek-api-balance
```

В интерфейсе DSH также можно указать абсолютный путь к папке репозитория. Если DSH попросит перезапуск — перезапустите его.

### Настройка

1. Откройте **Настройки → DeepSeek API**.
2. Если ключа нет, нажмите **Войти**: откроется [страница API-ключей DeepSeek](https://platform.deepseek.com/api_keys), а фокус перейдёт в поле ключа. Вставьте ключ и нажмите **Сохранить ключ**.
3. Вернитесь в основной интерфейс — показатель появится внизу боковой панели.

Уже настроенный в DSH ключ `DEEPSEEK_API_KEY` используется автоматически как резервный.

### Правила и предостережения

> [!IMPORTANT]
> **«Расход» — это оценка, а не выписка DeepSeek.** Плагин складывает снижения общего баланса между последовательными проверками за последние 30 дней. Учитываются только проверки во время работы плагина с интервалом не более 15 минут в пределах одних локальных суток; после длительного перерыва или смены суток баланс становится новой точкой отсчёта. Первая проверка показывает «—». Пополнения расходом не считаются. Сверяйте официальную статистику в [DeepSeek Platform → Usage](https://platform.deepseek.com/usage).

> [!NOTE]
> **«Остаток лимита» показывает «—».** `GET /user/balance` не возвращает лимиты. Месячные лимиты проектов настраиваются в DeepSeek Platform, но недоступны с API-ключом.

- **«Выйти» — не отзыв ключа.** Кнопка удаляет только ключ, сохранённый этим плагином. Она не отзывает ключ в DeepSeek и не завершает сеанс на Platform. Если задан общий `DEEPSEEK_API_KEY`, плагин продолжит работать с ним.
- **Ключ.** Он хранится в локальном хранилище учётных данных DSH как `deepseek-api-balance/api-key`, а не в конфигурации профиля и не в `localStorage`. Плагин отправляет его только в `https://api.deepseek.com/user/balance` заголовком `Authorization`; других сетевых запросов он не делает.
- **Локальные данные.** Оценка расхода (день, валюта, последний остаток и замаскированный фрагмент ключа) хранится в `localStorage` до 31 дня. Полный ключ туда не попадает.
- **Сеть и ошибки.** Запрос ограничен 15 секундами. При недоступности DeepSeek показывается последний известный баланс с пометкой «Последнее известное значение».
- **Windows Desktop.** При свёрнутой боковой панели нижние действия DSH скрыты; на других платформах остаётся компактный значок.
- **Безопасность.** Не публикуйте ключ. При утечке отзовите его в [Platform → API Keys](https://platform.deepseek.com/api_keys).

### Ссылки

| Ресурс | Где смотреть |
| --- | --- |
| Исходный код, вопросы и предложения | [github.com/Generatorss/dsh-deepseek-api-balance](https://github.com/Generatorss/dsh-deepseek-api-balance) |
| API-ключи DeepSeek | [platform.deepseek.com/api_keys](https://platform.deepseek.com/api_keys) |
| Пополнение баланса | [platform.deepseek.com/top_up](https://platform.deepseek.com/top_up) |
| Расход и статистика | [platform.deepseek.com/usage](https://platform.deepseek.com/usage) |
| Документация API: баланс | [GET /user/balance](https://api-docs.deepseek.com/api/get-user-balance/) |
| DeepSeek Harness | [github.com/deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) |

Проверка: `npm test` — встроенный набор тестов Node.js, без сети и зависимостей. Ссылки: `npm run check:links`. Лицензия: [MIT](LICENSE).

---

## English

> **A clear pulse for your API budget — right inside your workspace.**

**DeepSeek API Balance** is an independent plugin for DeepSeek Harness. It shows your DeepSeek API balance in the sidebar, opens a detailed summary on click and lets you manage the key and top-up without leaving DSH.

### Features

- **Sidebar indicator.** DeepSeek logo, muted label and a bold balance; plugin actions are stacked vertically.
- **Balance window.** Available, topped-up and granted balance for every currency, plus refresh and top-up actions. Closes with `Esc`, backdrop click or the close button.
- **Settings.** Cards for **Available**, **Spending · 30 days** with today’s amount, and **Limit remaining**; actions **Top up**, **Refresh**, **Sign in** and **Sign out**.
- **Fresh data.** Refreshes every 60 seconds, when the window opens and on demand. On failure the last known balance is shown and marked as stale.
- **Five interface languages:** Russian, English, German, French, Chinese.

### Installation

Requires DSH `^0.3.0-rc.4`. No build step or dependencies are needed.

**1. In the DSH interface.** Open **Plugins → Add plugin**, paste `github:Generatorss/dsh-deepseek-api-balance#v0.7.1` and confirm. Enable the plugin if it was not enabled automatically.

**2. With the CLI.** For the `desktop` profile (replace the profile name if needed):

```sh
dsh plugin --profile desktop add github:Generatorss/dsh-deepseek-api-balance#v0.7.1
```

**3. From npm.**

```sh
dsh plugin --profile desktop add dsh-plugin-deepseek-api-balance@0.7.1
```

**4. From a local checkout.**

```sh
git clone https://github.com/Generatorss/dsh-deepseek-api-balance.git
dsh plugin --profile desktop add ./dsh-deepseek-api-balance
```

The DSH interface also accepts an absolute path to the repository folder. Restart DSH if it asks you to.

### Setup

1. Open **Settings → DeepSeek API**.
2. If no key is set, press **Sign in**: the [DeepSeek API keys page](https://platform.deepseek.com/api_keys) opens and the key field receives focus. Paste the key and press **Save key**.
3. Return to the main window — the indicator appears at the bottom of the sidebar.

An existing `DEEPSEEK_API_KEY` credential in DSH is used automatically as a fallback.

### Rules and cautions

> [!IMPORTANT]
> **“Spending” is an estimate, not a DeepSeek statement.** The plugin adds up decreases of the total balance between consecutive checks over the last 30 days. Only checks made while the plugin is running, no more than 15 minutes apart, within the same local day are counted; after a long gap or a new day the balance becomes a new baseline. The first check shows “—”. Top-ups are not counted. Check the official figures in [DeepSeek Platform → Usage](https://platform.deepseek.com/usage).

> [!NOTE]
> **“Limit remaining” shows “—”.** `GET /user/balance` does not report limits. Monthly project limits are configured in DeepSeek Platform but are not available through an API key.

- **“Sign out” does not revoke the key.** It removes only the key saved by this plugin and does not revoke it in DeepSeek or sign out of Platform. A shared `DEEPSEEK_API_KEY` stays active as a fallback.
- **Key storage.** The key lives in the local DSH credential store as `deepseek-api-balance/api-key`, not in the profile configuration or `localStorage`. It is sent only to `https://api.deepseek.com/user/balance` in the `Authorization` header; the plugin makes no other network requests.
- **Local data.** The spending estimate (day, currency, last balance and masked key hint) is kept in `localStorage` for up to 31 days. The full key is never stored there.
- **Network and failures.** Requests time out after 15 seconds. If DeepSeek is unreachable, the last known balance is shown and marked **Last known value**.
- **Windows Desktop.** Footer actions are hidden while the sidebar is collapsed; other platforms keep a compact icon.
- **Stay safe.** Never publish your key. If it leaks, revoke it in [Platform → API Keys](https://platform.deepseek.com/api_keys).

### Links

| Resource | Where to go |
| --- | --- |
| Source, questions and suggestions | [github.com/Generatorss/dsh-deepseek-api-balance](https://github.com/Generatorss/dsh-deepseek-api-balance) |
| DeepSeek API keys | [platform.deepseek.com/api_keys](https://platform.deepseek.com/api_keys) |
| Top up balance | [platform.deepseek.com/top_up](https://platform.deepseek.com/top_up) |
| Usage and statistics | [platform.deepseek.com/usage](https://platform.deepseek.com/usage) |
| API reference: balance | [GET /user/balance](https://api-docs.deepseek.com/api/get-user-balance/) |
| DeepSeek Harness | [github.com/deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) |

Tests: `npm test` — a built-in Node.js suite with no network or dependencies. Links: `npm run check:links`. License: [MIT](LICENSE).

---

## Deutsch

> **Der Puls Ihres API-Budgets — direkt im Arbeitsfenster.**

**DeepSeek API Balance** ist ein unabhängiges Plugin für DeepSeek Harness. Es zeigt das Guthaben der DeepSeek-API in der Seitenleiste, öffnet per Klick eine ausführliche Übersicht und verwaltet Schlüssel sowie Aufladung, ohne dass Sie DSH verlassen müssen.

### Funktionen

- **Anzeige in der Seitenleiste.** DeepSeek-Logo, unauffälliger Name und hervorgehobener Betrag; die Plugin-Aktionen stehen untereinander.
- **Guthabenfenster.** Verfügbares, aufgeladenes und Bonusguthaben für jede Währung sowie Aktualisieren und Aufladen. Schließt per `Esc`, Klick auf den Hintergrund oder Schaltfläche.
- **Einstellungen.** Karten **Verfügbar**, **Verbrauch · 30 Tage** mit dem heutigen Betrag und **Verbleibendes Limit**; Aktionen **Aufladen**, **Aktualisieren**, **Anmelden** und **Abmelden**.
- **Aktuelle Daten.** Aktualisierung alle 60 Sekunden, beim Öffnen des Fensters und manuell. Bei einem Fehler erscheint der zuletzt bekannte Stand mit Kennzeichnung.
- **Fünf Oberflächensprachen:** Russisch, Englisch, Deutsch, Französisch, Chinesisch.

### Installation

Erfordert DSH `^0.3.0-rc.4`. Build-Schritt und Abhängigkeiten entfallen.

**1. In der DSH-Oberfläche.** Öffnen Sie **Plugins → Plugin hinzufügen**, fügen Sie `github:Generatorss/dsh-deepseek-api-balance#v0.7.1` ein und bestätigen Sie. Aktivieren Sie das Plugin, falls es nicht automatisch aktiviert wurde.

**2. Über die CLI.** Für das Profil `desktop` (ersetzen Sie den Profilnamen bei Bedarf):

```sh
dsh plugin --profile desktop add github:Generatorss/dsh-deepseek-api-balance#v0.7.1
```

**3. Aus npm.**

```sh
dsh plugin --profile desktop add dsh-plugin-deepseek-api-balance@0.7.1
```

**4. Aus einer lokalen Kopie.**

```sh
git clone https://github.com/Generatorss/dsh-deepseek-api-balance.git
dsh plugin --profile desktop add ./dsh-deepseek-api-balance
```

Die DSH-Oberfläche akzeptiert auch einen absoluten Pfad zum Repository-Ordner. Starten Sie DSH neu, wenn Sie dazu aufgefordert werden.

### Einrichtung

1. Öffnen Sie **Einstellungen → DeepSeek API**.
2. Ist kein Schlüssel gesetzt, klicken Sie auf **Anmelden**: Die [DeepSeek-API-Schlüsselseite](https://platform.deepseek.com/api_keys) wird geöffnet und das Schlüsselfeld erhält den Fokus. Fügen Sie den Schlüssel ein und klicken Sie auf **Schlüssel speichern**.
3. Kehren Sie zum Hauptfenster zurück — die Anzeige erscheint unten in der Seitenleiste.

Ein bereits in DSH hinterlegter `DEEPSEEK_API_KEY` wird automatisch als Rückfalloption verwendet.

### Regeln und Hinweise

> [!IMPORTANT]
> **„Verbrauch“ ist eine Schätzung, kein Auszug von DeepSeek.** Das Plugin summiert Rückgänge des Gesamtguthabens zwischen aufeinanderfolgenden Prüfungen der letzten 30 Tage. Gezählt werden nur Prüfungen, während das Plugin läuft, im Abstand von höchstens 15 Minuten und innerhalb desselben lokalen Tages; nach einer langen Pause oder einem Tageswechsel beginnt eine neue Vergleichsbasis. Die erste Prüfung zeigt „—“ an. Aufladungen zählen nicht als Verbrauch. Prüfen Sie die offiziellen Werte unter [DeepSeek Platform → Usage](https://platform.deepseek.com/usage).

> [!NOTE]
> **„Verbleibendes Limit“ zeigt „—“.** `GET /user/balance` liefert keine Limits. Monatliche Projektlimits werden in DeepSeek Platform gesetzt, sind aber über einen API-Schlüssel nicht abrufbar.

- **„Abmelden“ widerruft den Schlüssel nicht.** Die Schaltfläche löscht nur den in diesem Plugin gespeicherten Schlüssel. Sie widerruft ihn nicht bei DeepSeek und beendet keine Platform-Sitzung. Ein gemeinsamer `DEEPSEEK_API_KEY` bleibt als Rückfalloption aktiv.
- **Schlüsselspeicher.** Der Schlüssel liegt im lokalen DSH-Anmeldespeicher als `deepseek-api-balance/api-key`, nicht in der Profilkonfiguration oder im `localStorage`. Er wird ausschließlich an `https://api.deepseek.com/user/balance` im Header `Authorization` gesendet; weitere Netzwerkanfragen stellt das Plugin nicht.
- **Lokale Daten.** Die Verbrauchsschätzung (Tag, Währung, letzter Kontostand und maskierter Schlüsselhinweis) liegt bis zu 31 Tage im `localStorage`. Der vollständige Schlüssel wird dort nie gespeichert.
- **Netzwerk und Fehler.** Anfragen brechen nach 15 Sekunden ab. Ist DeepSeek nicht erreichbar, erscheint der zuletzt bekannte Stand mit dem Hinweis **Zuletzt bekannter Stand**.
- **Windows Desktop.** Bei eingeklappter Seitenleiste sind die unteren Aktionen ausgeblendet; auf anderen Plattformen bleibt ein kompaktes Symbol.
- **Sicherheit.** Veröffentlichen Sie Ihren Schlüssel nie. Bei einem Leck widerrufen Sie ihn unter [Platform → API Keys](https://platform.deepseek.com/api_keys).

### Links

| Ressource | Adresse |
| --- | --- |
| Quellcode, Fragen und Vorschläge | [github.com/Generatorss/dsh-deepseek-api-balance](https://github.com/Generatorss/dsh-deepseek-api-balance) |
| DeepSeek-API-Schlüssel | [platform.deepseek.com/api_keys](https://platform.deepseek.com/api_keys) |
| Guthaben aufladen | [platform.deepseek.com/top_up](https://platform.deepseek.com/top_up) |
| Verbrauch und Statistik | [platform.deepseek.com/usage](https://platform.deepseek.com/usage) |
| API-Referenz: Guthaben | [GET /user/balance](https://api-docs.deepseek.com/api/get-user-balance/) |
| DeepSeek Harness | [github.com/deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) |

Tests: `npm test` — integrierte Node.js-Testsuite ohne Netzwerk und Abhängigkeiten. Links: `npm run check:links`. Lizenz: [MIT](LICENSE).
