# YOU WEAR — СЫКТЫВКАР UNDERGROUND

Статичный сайт магазина уличной одежды из Сыктывкара (HTML/CSS/JS, без сборки и без бэкенда).

- **Сайт:** https://underground11.ru/ (зеркало GitHub Pages: https://sktvkkrundrgrnd.github.io/underground/ — редиректит на домен)
- **Заказы:** Telegram — https://t.me/youwear

## Для ИИ-агентов
- [`llms.txt`](llms.txt) — краткое описание сайта, каталога, разделов и пасхалок: в `#secret` сначала аккаунт на сайте (вкладки «Вход» / «Регистрация»: логин + пароль, хранится в `localStorage`), затем любой код открывает уличный архив `#archive`, код `11` — ещё и `#boomboxBar`, `#wall`, `#files`, `#events`.
- Каталог рендерится из JS: массив `PRODUCTS` в `app.js` (7 товаров, цены/статусы только оттуда).
- Состояние браузера — в `localStorage`: `yw_cart`, `yw_lang`, `yw_users` + `yw_session` (аккаунты сайта и кто вошёл), `yw_reg`, `yw_secret`, `yw_archive`, `yw_wall_paint`, `yw_boom_min`, `yw_boom_vol` (позиция отцепленного плеера не сохраняется — при открытии сайта он всегда внизу, на своём месте).
- Машиночитаемая разметка schema.org (Organization / WebSite / ItemList) — в `<head>` у `index.html`.

## Структура
- `index.html` — разметка, CSS, часть JS
- `app.js` — данные (`PRODUCTS`, `VHS_TAPES`, lookbook) и логика
- `i18n-extra.js` — переводы (9 языков: ru, kv, be, uk, ka, en, zh + пасхалки su, an), грузится до `app.js`
- `tg.html` — Telegram Mini App: обёртка как в Android/iOS-приложении (нижняя панель Назад/Вперёд/Домой/Обновить/Меню, шторка меню, поиск по странице, масштаб), сайт внутри `iframe`; Telegram-интеграция без внешнего SDK (launch-параметры из hash + `TelegramWebviewProxy.postEvent`)
- `vendor/perfect-freehand.js` — движок штриха для «Черновика» (perfect-freehand 1.2.3, MIT, локальная копия — CDN нельзя из-за CSP)
- `sw.js`, `manifest.json`, `icon.svg`, `apple-touch-icon.png` (иконка для экрана «Домой» на iPhone), `_headers`, `robots.txt`, `sitemap.xml`, `404.html`, `llms.txt`
- `media/` — фото товаров, lookbook, аудио, видео
- APK приложения — GitHub Release `v1.1` (ссылка в шапке кнопкой «↓ Скачать приложение · Android» и в футере)
- iOS: кнопка «↓ Скачать приложение · iOS» открывает окно установки сайта на экран «Домой» (PWA, standalone); нативная сборка (SwiftUI + WKWebView) собрана, но не в App Store — ссылку App Store/TestFlight вписать в `IOS_APP_URL` в `app.js`
- Оплаты на сайте нет: форма/корзина копируют текст заказа и открывают Telegram; оплата — в чате с админом (Telegram @youwear или VK)
- `_tools/` — дев-инструменты (на хостинг не заливать)

## Локально
```
python3 -m http.server 8080
```
Проверки: `python3 _tools/audit.py` и `python3 _tools/build_test.py && /System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc /tmp/yw_dom_test.js` (168/168 OK).
