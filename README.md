# Кровати в 3D

Каждая модель лежит в одном HTML-файле и открывается прямо в браузере.

- `index.html`: список кроватей

Все кровати из списка: две ткани на выбор. Цвет задаётся в адресе.

- Велюр Diva, 19 оттенков: `?color=diva-15`, номера 2, 3, 37, 4, 5, 32, 31, 29, 20, 22, 23, 28, 26, 8, 10, 15, 16, 17, 36.
- Микровелюр Баланс, 20 оттенков: `?color=balans-12`, номера 1, 2, 5, 6, 7, 8, 12, 19, 22, 24, 26, 27, 85, 74, 80, 65, 60, 53, 40, 37.

Старые названия цветов ведут к ближайшему оттенку Diva.

- `geometriya.html`: Геометрия
- `geometriya-lux.html`: Геометрия Люкс
- `vertikal.html`: Вертикаль
- `vertikal-lux.html`: Вертикаль Люкс
- `solnyshko.html`: Солнышко
- `v-linii.html`: V Линии
- `korsika-4.html`: Корсика 4
- `korsika-6.html`: Корсика 6
- `milla.html`: Милла
- `diagonal.html`: Диагональ
- `yolochka.html`: Ёлочка
- `ferrara.html`: Феррара
- `mozaika.html`: Мозаика
- `dominik.html`: Доминик
- `florenciya.html`: Флоренция со швом
- `vertikal-layt.html`: Вертикаль Лайт
- `vertikal-2-layt.html`: Вертикаль 2 Лайт
- `vertikal-mini.html`: Вертикаль Мини
- `diagonal-layt.html`: Диагональ Лайт
- `gorizontal-layt.html`: Горизонталь Лайт
- `kristi.html`: Кристи, серая или графитовая (`?color=graphite`) (временно не в списке)
- `elias.html`: Элиас (временно не в списке)
- `ronda.html`: Ронда (временно не в списке)
- `agata.html`: Агата (временно не в списке)
- `linda.html`: Линда (временно не в списке)
- `korsika-mini.html`: Корсика Мини
- `korsika-mini-lux.html`: Корсика мини Люкс
- `podium.html`: Подиум
- `versal.html`: Версаль
- `versal-mini.html`: Версаль Мини
- `versal-lux.html`: Версаль Люкс
- `berlin.html`: Берлин
- `berlin-lux.html`: Берлин Люкс
- `kaliningrad.html`: Калининград
- `perm.html`: Пермь
- `madrid-mini.html`: Мадрид Мини
- `naomi.html`: Наоми
- `dontika-premium.html`: Донтика Премиум
- `berlin-premium.html`: Берлин Премиум
- `veneciya.html`: Венеция
- `veneciya-premium.html`: Венеция Премиум
- `versal-premium.html`: Версаль Премиум
- `feliciya.html`: Фелиция
- `nyagan.html`: Нягань
- `saksoniya.html`: Саксония
- `ekaterinburg-mini.html`: Екатеринбург Мини
- `barselona-mini.html`: Барселона Мини
- `chelyabinsk.html`: Челябинск
- `dontika.html`: Донтика

Чтобы страницы открывались по ссылке, включите Settings → Pages → Branch: main.

- `sait.js`: кнопки «3D» для каталога на сайте. Подключается одной строкой: `<script src="https://tmdmvs-rgb.github.io/krovati/sait.js" defer></script>`

Вертикаль Лайт, Вертикаль 2 Лайт, Горизонталь Лайт и Диагональ Лайт показаны в микровелюре Бест, 14 оттенков (`?color=best-cream`). Изголовье 90 × 4 см, царги 30 × 3 см. Остальных моделей «Лайт» в общем списке пока нет.

## Матрасы

- `matras.html`: общая страница матрасов. Модель и ширина задаются в адресе: `matras.html?m=ameli&size=160`.
- Новый матрас добавляется в список `MODELS` внутри `matras.html` (слои, высота, цены, чехол) и в список `MAT` в `sait.js` (название на сайте и номер товара).
- Чехлы описаны в `COVERS`. У AMELI тёмный, светлый можно посмотреть по адресу с `&cover=light`.
- На сайте цены приходят из каталога, в файле записаны запасные.
