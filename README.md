# APE TRAFF — Telegram Mini App (React + Vite + Tailwind)

**Готовый фронт** для партнёрки в чёрно‑жёлтой теме. Включает: дашборд, офферы, рефералы, уровни, уведомления и профиль с выплатами.

## Запуск локально
```bash
npm i
npm run dev
# откроется http://localhost:5173
```

## Билд
```bash
npm run build
# статика в dist/
```

## Telegram Mini App
- В `index.html` уже подключён SDK: `https://telegram.org/js/telegram-web-app.js`.
- При загрузке вызывается `Telegram.WebApp.ready()` и `expand()`.
- Для прода размести содержимое `dist/` на https‑хостинге и укажи URL в настройках Mini App.

## Шрифт
Файл шрифта **Benzin Bold** положи в `public/fonts/benzin-bold.woff2`. Фолбэк — системные шрифты.

## Настройки данных
Сейчас в коде моки. Для подключения API замени генераторы данных/массивы на фетчи:
- Статы: в `App.jsx` — заменить `genData()` и добавить fetch `/stats?range=today|yesterday|week|month`.
- Офферы: массив `offers` → запрос к `/offers`.
- Уведомления/выплаты: замени `mockNotifications`, `payoutHistory`, и методы выплат по своей схеме.