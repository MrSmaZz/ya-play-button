# Domain Switcher Button (Play)

[English version below](#english-version)

Лёгкое расширение для браузеров на базе Chromium (Google Chrome, Microsoft Edge, Яндекс Браузер и др.), которое добавляет компактную кнопку быстрого перехода в шапку страницы. По нажатию открывает текущий путь URL (`/film/...` или `/series/...`) на указанном пользователем домене в новой вкладке.

## Возможности

- **Минималистичный интерфейс:** аккуратная круглая кнопка в стиле шапки сайта, не перегружающая страницу.
- **Гибкая настройка адреса:** целевой домен задаётся пользователем и сохраняется локально в браузере (`localStorage`).
- **Умное отображение:** кнопка появляется только на страницах контента (`/film/...` и `/series/...`) и автоматически скрывается на остальных разделах.
- **Безопасность:** очищает лишние параметры запроса и открывает вкладку с флагами `noopener,noreferrer`.
- **Без лишних разрешений:** расширение не требует доступа к истории браузера, кукам или сторонним серверам.

## Установка

1. Скачайте репозиторий (кнопка **Code** → **Download ZIP**) и распакуйте архив в удобную папку.
2. Откройте страницу управления расширениями в вашем браузере:
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`
   - Яндекс Браузер: `browser://extensions/`
3. Включите **Режим разработчика** (переключатель в правом верхнем углу).
4. Нажмите **Загрузить распакованное расширение** и выберите папку с файлами проекта.

## Использование

- **Левый клик (ЛКМ)** или клавиши `Enter` / `Пробел` — открыть текущую страницу на выбранном домене в новой вкладке.
- **Правый клик (ПКМ)** или **Shift + ЛКМ** — открыть окно для ввода и сохранения нового целевого домена (например, `example.com`).

---

<a id="english-version"></a>
# Domain Switcher Button (Play) — English

A lightweight Chromium browser extension (Google Chrome, Microsoft Edge, Brave, etc.) that adds a compact quick-redirect button to the page header. When clicked, it opens the current URL path (`/film/...` or `/series/...`) on a user-defined custom domain in a new tab.

## Features

- **Minimalist UI:** A clean circular button styled to match the page header without cluttering the layout.
- **Custom Domain Configuration:** Easily set and save your target domain locally in the browser (`localStorage`).
- **Smart Visibility:** Appears only on media pages (`/film/...` and `/series/...`) and hides automatically on other pages.
- **Privacy & Security:** Strips tracking query parameters and opens links with `noopener,noreferrer`.
- **Zero Permissions Required:** Does not request access to browsing history, cookies, or external servers.

## Installation

1. Download this repository (**Code** → **Download ZIP**) and extract it to a local folder.
2. Open the extensions management page in your browser:
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`
   - Brave: `brave://extensions/`
3. Enable **Developer mode** (toggle in the top-right corner).
4. Click **Load unpacked** and select the extracted folder containing `manifest.json` and `content.js`.

## Usage

- **Left Click** (or `Enter` / `Space` when focused) — Open the current path on your configured target domain in a new tab.
- **Right Click** (or `Shift + Left Click`) — Open a prompt to enter and save a custom target domain (e.g., `example.com`).

## License

MIT License — free to use and modify.
