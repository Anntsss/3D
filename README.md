# Portfolio — Anna Tikhonova

Статический сайт для GitHub Pages. Без сборки: что лежит в папке, то и показывается.
Адрес: https://anntsss.github.io/3D/

## Структура

```
index.html                  главная
work/index.html             все проекты
work/<проект>/index.html    страница проекта (11 штук + _template)
reel/  about/  contact/     остальные разделы
404.html                    страница «не найдено»
assets/css/style.css        стили
assets/js/site.js           меню, подвал, сетки проектов, ссылки «назад / вперёд»
assets/js/projects.js       СПИСОК ПРОЕКТОВ: порядок, обложки, что на главной
assets/work/<проект>/       картинки и видео проекта (создавайте по мере готовности)
assets/cv/                  сюда положить Anna_Tikhonova_CV.pdf
```

## Как заменить заглушку на картинку

Серые прямоугольники — это блоки `<figure class="ph" ...>…</figure>`.
Замените весь блок одной из строк:

Картинка:
```html
<img src="../../assets/work/flagship-character/hero.webp" alt="Flagship Character — final render" width="1920" height="1080" loading="lazy">
```

Видео (без звука, по кругу):
```html
<video src="../../assets/work/flagship-character/turntable.mp4" poster="../../assets/work/flagship-character/turntable.webp" autoplay muted loop playsinline></video>
```

Пути начинаются с `../../` на страницах проектов и с `../` в разделах Reel, About, Contact.

## Как добавить обложку в сетку

В `assets/js/projects.js` у нужного проекта заполните `"thumb"`, например
`"thumb": "assets/work/flagship-character/thumb.webp"` (без `../`).

## Как добавить новый проект

1. Скопируйте папку `work/_template` и переименуйте её, например в `work/forest-witch`.
2. Поправьте текст в `index.html`: заголовок, описание и `data-slug="_template"` → `data-slug="forest-witch"`.
3. Добавьте проект в `assets/js/projects.js` (скопируйте любой блок `{ … }`).

## Размеры файлов

- Картинки: WebP, 150–400 КБ, по ширине 1920 px максимум.
- Видео: MP4 (H.264), до 2–4 МБ, без звука.
- Обложки для сетки: 4:3, около 1200 × 900.

## Если сайт переедет на https://anntsss.github.io/

Все ссылки относительные, менять их не нужно. Поправить только `404.html`: заменить `/3D/` на `/`.
