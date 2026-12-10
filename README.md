# Сайт RENOVA REMONT — ремонт квартир в Казани

Статический многостраничный сайт. Сборка не нужна — только HTML, CSS и JS.

## Структура
- `index.html` — главная (14 блоков)
- `uslugi/` — все услуги, `uslugi/<услуга>/` — страницы услуг
- `proekty/` — портфолио с фильтром, `proekty/<проект>/` — страницы проектов
- `o-kompanii/`, `kontakty/`, `politika/`, `404.html`
- `js/data.js` — **все тексты, контакты, цены, проекты, отзывы, FAQ** (редактировать здесь)
- `js/site.js` — шапка, футер, блоки, калькулятор, формы, галерея
- `css/site.css` — стили
- `images/` — фотографии

## Что заполнить в `js/data.js`
- `company` — название, телефон, e-mail, адрес, режим работы, реквизиты, ссылки на мессенджеры, карту
- `services[].price` — цены (сейчас «по запросу»)
- `tariffs` — ставки ₽/м² для калькулятора (пока null → калькулятор показывает сводку без суммы)
- `projects` — площадь, сроки, стоимость, описания, фото
- `reviews` — реальные отзывы (поставьте `template: false`)
- `about.facts`, `about.director` — опыт, количество объектов, руководитель
- `forms.endpoint` — адрес приёма заявок (Formspree, Getform и т.п.). Пока пусто — формы проверяют поля,
  но честно сообщают, что отправка не подключена, и предлагают позвонить.

## Новый проект или услуга
1. Добавьте объект в `projects` в `js/data.js`.
2. Выполните `python3 tools/build-pages.py` — создадутся страницы, обновятся sitemap.xml и robots.txt.
   (Или скопируйте папку любого проекта и поменяйте в index.html `data-slug`, title и description.)
3. В `tools/build-pages.py` можно указать `DOMAIN` — для canonical и sitemap.

## Локальный запуск
```
python3 -m http.server 8080
```
Откройте http://localhost:8080 (двойной клик по index.html не подойдёт — ссылки абсолютные).

## Публикация на Cloudflare Pages
1. Загрузите содержимое папки в репозиторий GitHub (index.html — в корне).
2. Cloudflare → Workers & Pages → Create → Pages → Connect to Git → выберите репозиторий.
3. Framework preset: **None**, Build command: *(пусто)*, Build output directory: **/**
4. Save and Deploy.
