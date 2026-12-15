# Муравленковский колледж

Лонгрид NEFT о том, как выпускники Муравленковского многопрофильного колледжа начинают работу электромонтерами в «Газпромнефть Энергосистемы».

Сайт собирается в статику: HTML, CSS, JS и фотографии. Отдельного сервера Next после сборки нет.

## Запуск

Нужен Node.js 22 или новее.

```bash
npm install
npm run dev
```

Сайт откроется на [http://localhost:3000](http://localhost:3000).

Перед запуском скрипт `scripts/build-covers.mjs` нарезает портреты из `public/images` и кладёт кадры в `public/covers`. Эту папку не нужно коммитить: она создаётся заново.

## Сборка

```bash
npm run build
```

Готовый сайт лежит в папке `out`: `index.html`, стили и скрипты в `_next`, фотографии в `images` и `covers`. Папка `out` в git не коммитится.

`npm run start` с этой сборкой не работает. Посмотреть результат локально:

```bash
npx serve@latest out
```

Открывать `index.html` двойным щелчком с диска не стоит: часть скриптов не загрузится. Файлы должны отдаваться веб-сервером.

## Как вносить изменения

Правки хранятся в ветке `main`. GitHub Pages публикует другую ветку, `prod`: в ней только собранный сайт, файлы из `out` лежат в корне.

1. Внесите изменения и сохраните их в `main`.

```bash
git add .
git commit -m "Описание изменений."
```

2. Соберите сайт.

```bash
npm run build
```

3. Переложите содержимое `out` в ветку `prod`. Команда удаляет в `prod` прошлую сборку, копирует новую и возвращает на `main`. Пустой файл `.nojekyll` нужен, чтобы Pages отдал папку `_next`.

```bash
site=$(mktemp -d)
cp -R out/. "$site"
touch "$site/.nojekyll"

git switch prod
git rm -rf .
cp -R "$site"/. .
rm -rf "$site"
find . -mindepth 1 -maxdepth 1 \
  ! -name '.git' ! -name 'node_modules' ! -name '.next' ! -name 'out' ! -name 'public' \
  -exec git add {} +
git commit -m "Собрал сайт."
git switch main
```

Если коммит напишет, что изменений нет, `prod` уже совпадает с этой сборкой. Тогда просто вернитесь: `git switch main`.

4. Опубликуйте ветки на GitHub.

```bash
git push origin main
git push origin prod
```

В настройках Pages источником должна быть ветка `prod`, папка `/`.
