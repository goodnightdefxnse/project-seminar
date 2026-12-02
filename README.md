# Cyber — Проектный семинар

Учебный магазин электроники на Angular и Vue. У обеих версий пять экранов: главная, каталог, страница товара, избранное и корзина.

[Открыть магазин](https://goodnightdefxnse.github.io/project-seminar/) · [Посмотреть макет в Figma](https://www.figma.com/design/EQC47Bzy09sBIVIj7iF3ij?node-id=0-1)

## Что можно проверить

- В каталоге найди `iPhone 11`. В фильтре **Color** останутся цвета найденных товаров. Товары можно отсортировать по цене.
- Нажми сердечко на карточке, чтобы добавить товар в избранное.
- Добавь товар в корзину и поменяй количество. Сумма пересчитается. Код `100000` даёт учебную скидку 10%.

Корзина и избранное сохраняются в браузере отдельно для каждой версии. На GitHub Pages можно выбрать Angular или Vue. Если публичный API недоступен, магазин покажет копию каталога, которую сборка получила с учебного сервера.

## Где что лежит

- `angular-app/src` — страницы в `pages`, общие компоненты в `components`, маршруты в `routes.ts`, состояние корзины и избранного в `store.ts`.
- `vue-app/src` — страницы в `pages`, общие компоненты в `components`, маршруты в `router.js`, состояние в `store.js` на Pinia.
- `shared` — общие стили, запрос к API, поиск, фильтры, сортировка и расчёт суммы корзины.

## Как запустить на Windows

Нужны Git, Node.js 22.12 или новее и npm. Сначала запусти [учебный бэкенд](https://github.com/Arsen4ik/apple-store-backend/tree/build) из папки рядом с проектом:

```powershell
git clone --branch build --single-branch https://github.com/Arsen4ik/apple-store-backend.git
cd apple-store-backend
npm.cmd ci
$env:DATABASE_URL = 'file:./dev.db'
node dist/index.js
```

Оставь сервер запущенным. Список товаров можно проверить в браузере. [API на порту 1452](http://localhost:1452/api/products/)

В другом терминале из папки `project-seminar` запусти Angular:

```powershell
npm.cmd ci
npm.cmd run dev:angular
```

Для Vue открой ещё один терминал в той же папке и выполни `npm.cmd run dev:vue`.

[Angular на порту 4200](http://localhost:4200/) · [Vue на порту 5173](http://localhost:5173/)
