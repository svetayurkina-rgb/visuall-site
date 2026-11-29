# VISUALL Telegram-бот

Бот @visuall_sveta_bot. Выкладывается автоматически при изменениях в папке bot/ (GitHub Actions → Cloudflare Workers).

## Claude для ассистента на сайте

Эндпоинт `POST /assistant` на воркере ходит в Anthropic API (ключ только на сервере).

1. Создайте ключ на https://console.anthropic.com/
2. В GitHub → Settings → Secrets and variables → Actions добавьте секрет `ANTHROPIC_API_KEY` (не присылайте ключ в чат).
3. Запустите workflow «Telegram-бот VISUALL» (или смержите изменения в `main` с правками в `bot/`).
4. Пока секрета нет, `assistant.html` работает в офлайн-режиме (шаблоны Мастерской).
