# Torii React + Laravel

Прототип нового приложения на основе исходного `index.html`.

## Структура

- `frontend/` — React + Vite SPA
- `backend/` — Laravel API skeleton с данными этапов

## Что реализовано

- адаптивная страница с шапкой, секцией этапов, футером
- React-компоненты для карточек этапов и навигации
- Laravel API-ручка `GET /api/stages` возвращает данные этапов

## Как запустить

1. Перейти в `frontend/` и установить зависимости:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
2. Для Laravel-сервера нужно перейти в `backend/` и выполнить настройку через Composer.
   ```bash
   cd backend
   composer install
   php artisan serve
   ```

## Примечание

Это стартовая структура. Далее можно подключить аутентификацию, CMS, страницы `About`, `Contacts` и расписание клуба.
