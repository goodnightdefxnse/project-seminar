# Cyber — Проектный семинар

Учебный магазин электроники по [макету Figma](https://www.figma.com/design/EQC47Bzy09sBIVIj7iF3ij?node-id=0-1). Есть две отдельные версии, на Angular и Vue. В каждой пять экранов: главная, каталог, страница товара, избранное и корзина.

## Как запустить на Windows

Нужны Git, Node.js 22.12+ и npm. Сначала запустите [бэкенд из ветки build](https://github.com/Arsen4ik/apple-store-backend/tree/build#readme). В PowerShell из папки рядом с проектом выполните:

```powershell
git clone --branch build --single-branch https://github.com/Arsen4ik/apple-store-backend.git
cd apple-store-backend
npm.cmd ci
$env:DATABASE_URL = 'file:./dev.db'
node dist/index.js
```

Оставьте терминал с сервером открытым. Проверьте, что [API на порту 1452](http://localhost:1452/api/products/) возвращает список товаров. В новом терминале из папки с магазином выполните:

```powershell
npm.cmd install
npm.cmd run dev:angular
```

Откройте [версию Angular](http://localhost:4200). Для [версии Vue](http://localhost:5173) в отдельном терминале выполните `npm.cmd run dev:vue`.

## Архитектура

- `angular-app/src` — страницы в `pages`, общие компоненты в `components`, маршруты в `routes.ts`, сервис состояния в `store.ts`.
- `vue-app/src` — страницы в `pages`, общие компоненты в `components`, Vue Router в `router.js`, Pinia в `store.js`.
- `shared` — CSS, запрос каталога, обработка данных, поиск, фильтры и сортировка.

Корзина и избранное хранятся в браузере отдельно для каждой версии. Товары и цены загружаются из учебного API.

## GitHub Pages

В репозитории выберите **Settings → Pages → Source → GitHub Actions**. После отправки исходников в ветку `main` запустится процесс **Build and publish Pages**. Его также можно запустить вручную на вкладке **Actions**. На главной странице публикации будут две ссылки: **Angular** и **Vue**.

У Pages статический хостинг. Опубликованные версии сначала обращаются к публичному API бэкенда по HTTPS. Если он недоступен, они читают резервную копию каталога, которую при публикации GitHub Actions получает из запущенного учебного сервера. Для локального запуска используется API на `localhost:1452`.

