# Баланс DeepSeek API для DeepSeek Harness

Плагин добавляет компактный показатель **DeepSeek API** внизу левой боковой панели DSH, рядом с настройками. В широкой панели видны значок DeepSeek, приглушённое название у левого края рядом со значком и выделенная полужирным сумма справа; действия плагинов в нижней панели расположены в столбик. На Windows Desktop DSH скрывает весь нижний блок действий при сворачивании боковой панели, поэтому там показатель виден только в развёрнутой панели; на других платформах в свёрнутой панели остаётся компактный значок с подсказкой.

Нажатие на показатель открывает окно баланса. В нём показаны доступная сумма, пополненный и подарочный баланс по каждой валюте, а также кнопки **Обновить** и **Пополнить**. При открытии окна баланс запрашивается заново; **Пополнить** открывает страницу пополнения DeepSeek в браузере. Окно закрывается по крестику, щелчку по фону или клавише Escape. Название, сумма и значок показателя, значок раздела настроек и иконка плагина используют логотип DeepSeek.

## Настройка

1. Откройте **Настройки → DeepSeek API**.
2. Вставьте API-ключ DeepSeek (`sk-…`) и нажмите **Сохранить ключ**.
3. Вернитесь в основное окно — баланс появится внизу левой панели.

Если в DSH уже настроен общий ключ `DEEPSEEK_API_KEY`, отдельно вводить его не нужно: плагин использует этот ключ, пока для плагина не сохранён собственный.

В шапке карточки баланса в настройках есть кнопки **Пополнить**, **Обновить** и **Выйти**, как в Polza. Если ключ ещё не задан, вместо «Выйти» показывается **Войти**: она открывает страницу API-ключей DeepSeek и переводит фокус в поле ключа. **Выйти** удаляет сохранённый ключ плагина и показывается только при использовании собственного ключа; общий ключ DSH не затрагивается.

## Что показывает

- Общий доступный баланс (`total_balance`) для каждой валюты, которую вернул DeepSeek API.
- В окне баланса и в настройках — разбивку на пополненный (`topped_up_balance`) и подарочный (`granted_balance`) баланс.
- В настройках — карточки **Доступно**, **Расход за 30 дней** (с суммой за сегодня) и **Остаток лимита**.
- Предупреждение, если DeepSeek сообщает `is_available: false`.

Баланс обновляется автоматически раз в 60 секунд, при открытии окна и по кнопке **Обновить** в окне или в настройках. При ошибке сохраняется последняя известная сумма, если она уже была получена; она помечается как последнее известное значение, а иначе показатель показывает прочерк. Подробность ошибки доступна в подсказке и в настройках плагина. Неверный ключ DeepSeek отклоняется до сохранения, поэтому не заменяет уже работающий ключ.

**Расход** — локальная оценка, а не данные DeepSeek: плагин складывает снижения общего баланса между последовательными успешными проверками по дням (за последние 30 дней). Учитываются только проверки во время работы плагина с интервалом не более 15 минут в пределах одних локальных суток; после длительного перерыва или наступления новых суток баланс становится новой точкой отсчёта. Первая проверка тоже только задаёт точку отсчёта, поэтому до второй проверки расход показывается как «—». Пополнения расходом не считаются, поэтому сумма может отличаться от фактической статистики в DeepSeek Platform → Usage. **Остаток лимита** показывается как «—»: `GET /user/balance` не возвращает лимиты; месячные лимиты проектов задаются в DeepSeek Platform, но недоступны с API-ключом.

## Безопасность и ограничения

- Ключ хранится в локальном хранилище учётных данных DSH как запись `deepseek-api-balance/api-key`. Он не хранится в конфигурации профиля и не передаётся в браузер.
- Ключ отправляется только в `https://api.deepseek.com/user/balance` в заголовке `Authorization`. Других запросов плагин не делает.
- Если общий ключ `DEEPSEEK_API_KEY` задан в окружении или в хранилище DSH, плагин читает его через службу учётных данных DSH и не копирует в собственную запись.
- Нужен доступ к `api.deepseek.com` и действующий API-ключ. Плагин не получает статистику токенов и официальный расход: API возвращает только баланс; лимиты проектов DeepSeek через API-ключ не читаются.
- Оценка расхода (суммы по дням и валютам, последний наблюдённый баланс и замаскированный хинт ключа) хранится только локально в `localStorage` клиента DSH. Полный ключ туда не записывается.
- Запрос баланса ограничен 15 секундами; при отсутствии связи или ошибке DeepSeek показывается локализованное сообщение.

## Совместимость

Пакет объявляет `engines.dsh: "^0.3.0-rc.4"` и установлен в профиль `desktop` на DSH `0.3.0-rc.4`; live-инспекция подтвердила регистрацию в слотах. Зависимостей нет; клиентская часть использует React и react-dom из таблицы модулей DSH и общедоступные API слотов и локализации.

## Проверка

```sh
npm test
```

Тесты используют встроенный тест-раннер Node.js и не требуют сети или зависимостей. Они проверяют обработчики хоста, кнопки и ссылки клиентского интерфейса (включая «Войти», «Выйти», «Пополнить» и «Обновить»), состояния окна, локали, иконку и локальный учёт расхода.

---

## English summary

Adds a DeepSeek API balance chip with the DeepSeek whale logo to the bottom of the left sidebar. Sidebar footer actions are stacked vertically, and the balance amount uses a bold font like Polza. Enter a key in **Settings → DeepSeek API**; DSH stores it locally, and the plugin sends it only to `https://api.deepseek.com/user/balance`. The existing DSH credential `DEEPSEEK_API_KEY` is used as a fallback. The chip refreshes every 60 seconds, and clicking it opens a Polza-style balance window with the available total and the granted and topped-up breakdown for every returned currency, **Refresh** and **Top up** actions, and close controls (X, mask click, Escape). Opening the window refreshes the balance; **Top up** opens DeepSeek's top-up page in the browser. The settings page keeps the balance table and key form and adds Polza-style cards: **Available**, **Spending · 30 days** (with today's amount) and **Limit remaining**. Its balance card has Polza-style **Top up**, **Refresh** and **Sign out** actions; Sign out removes only the key saved for this plugin and is shown only when that key is in use. When no key is configured, **Sign in** opens DeepSeek's API keys page and focuses the key field. Spending is a local estimate from observed decreases of the total balance between successful checks, stored in `localStorage` for up to 31 days. Only checks no more than 15 minutes apart on the same local day are counted; a long gap or the first observation starts a new baseline, and the tile shows «—» until a second observation exists. Top-ups are ignored. `GET /user/balance` does not report limits, so Limit remaining shows «—». An explicitly rejected key is not stored over a working one; after other errors the last known balance is marked as stale. Windows Desktop hides DSH footer actions while the sidebar is collapsed, so the chip is visible in the expanded sidebar there.
