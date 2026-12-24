# Баланс DeepSeek API для DeepSeek Harness

Плагин добавляет компактный показатель **DeepSeek API** внизу левой боковой панели DSH, рядом с настройками. В широкой панели видны название и сумма. На Windows Desktop DSH скрывает весь нижний блок действий при сворачивании боковой панели, поэтому там показатель виден только в развёрнутой панели; на других платформах в свёрнутой панели остаётся компактный значок с подсказкой. Нажатие на показатель запрашивает свежий баланс.

## Настройка

1. Откройте **Настройки → DeepSeek API**.
2. Вставьте API-ключ DeepSeek (`sk-…`) и нажмите **Сохранить ключ**.
3. Вернитесь в основное окно — баланс появится внизу левой панели.

Если в DSH уже настроен общий ключ `DEEPSEEK_API_KEY`, отдельно вводить его не нужно: плагин использует этот ключ, пока для плагина не сохранён собственный.

## Что показывает

- Общий доступный баланс (`total_balance`) для каждой валюты, которую вернул DeepSeek API.
- В настройках — разбивку на пополненный (`topped_up_balance`) и подарочный (`granted_balance`) баланс.
- Предупреждение, если DeepSeek сообщает `is_available: false`.

Баланс обновляется автоматически раз в 60 секунд и по нажатию на показатель или кнопку **Обновить**. При ошибке сохраняется последняя известная сумма, если она уже была получена; она помечается как последнее известное значение, а иначе показатель показывает прочерк. Подробность ошибки доступна в подсказке и в настройках плагина. Неверный ключ DeepSeek отклоняется до сохранения, поэтому не заменяет уже работающий ключ.

## Безопасность и ограничения

- Ключ хранится в локальном хранилище учётных данных DSH как запись `deepseek-api-balance/api-key`. Он не хранится в конфигурации профиля и не передаётся в браузер.
- Ключ отправляется только в `https://api.deepseek.com/user/balance` в заголовке `Authorization`. Других запросов плагин не делает.
- Если общий ключ `DEEPSEEK_API_KEY` задан в окружении или в хранилище DSH, плагин читает его через службу учётных данных DSH и не копирует в собственную запись.
- Нужен доступ к `api.deepseek.com` и действующий API-ключ. Плагин не показывает историю расходов, лимиты или статистику токенов.
- Запрос баланса ограничен 15 секундами; при отсутствии связи или ошибке DeepSeek показывается локализованное сообщение.

## Совместимость

Пакет объявляет `engines.dsh: "^0.3.0-rc.4"` и установлен в профиль `desktop` на DSH `0.3.0-rc.4`; live-инспекция подтвердила регистрацию в слотах. Зависимостей нет; клиентская часть использует только React из таблицы модулей DSH и общедоступные API слотов и локализации.

---

## English summary

Adds a DeepSeek API balance chip to the bottom of the left sidebar. Enter a key in **Settings → DeepSeek API**; DSH stores it locally, and the plugin sends it only to `https://api.deepseek.com/user/balance`. The existing DSH credential `DEEPSEEK_API_KEY` is used as a fallback. The chip refreshes every 60 seconds and on click, shows the total balance for every returned currency, and its settings page shows the granted and topped-up breakdown. An explicitly rejected key is not stored over a working one; after other errors the last known balance is marked as stale. Windows Desktop hides DSH footer actions while the sidebar is collapsed, so the chip is visible in the expanded sidebar there. The plugin does not show spending history.
