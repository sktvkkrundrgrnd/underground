# YOU WEAR — СЫКТЫВКАР UNDERGROUND

Статичный сайт магазина уличной одежды из Сыктывкара (HTML/CSS/JS, без сборки и без бэкенда).

- **Сайт:** https://underground11.ru/ (зеркало GitHub Pages: https://sktvkkrundrgrnd.github.io/underground/ — редиректит на домен)
- **Заказы:** Telegram — https://t.me/youwear

## Для ИИ-агентов
- [`llms.txt`](llms.txt) — краткое описание сайта, каталога, разделов и пасхалок: любой код в `#secret` открывает уличный архив `#archive`, код `11` — ещё и `#tv`, `#audio`, `#wall`, `#files`, `#events`.
- Каталог рендерится из JS: массив `PRODUCTS` в `app.js` (7 товаров, цены/статусы только оттуда).
- Состояние браузера — в `localStorage`: `yw_cart`, `yw_lang`, `yw_secret`, `yw_wall_paint`, `yw_tvfloat_pos`, `yw_tvfloat_min`, `yw_reel_pos`, `yw_reel_min`.
- Машиночитаемая разметка schema.org (Organization / WebSite / ItemList) — в `<head>` у `index.html`.

## Структура
- `index.html` — разметка, CSS, часть JS
- `app.js` — данные (`PRODUCTS`, `VHS_TAPES`, lookbook) и логика
- `i18n-extra.js` — переводы (9 языков: ru, kv, be, uk, ka, en, zh + пасхалки su, an), грузится до `app.js`
- `sw.js`, `manifest.json`, `icon.svg`, `_headers`, `robots.txt`, `sitemap.xml`, `404.html`, `llms.txt`
- `media/` — фото товаров, lookbook, аудио, видео
- `_tools/` — дев-инструменты (на хостинг не заливать)

## Локально
```
python3 -m http.server 8080
```
Проверки: `python3 _tools/audit.py` и `python3 _tools/build_test.py && /System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc /tmp/yw_dom_test.js` (145/145 OK).
