# Муравленковский колледж

Лонгрид NEFT о том, как выпускники Муравленковского многопрофильного колледжа начинают работу электромонтерами в «Газпромнефть Энергосистемы».

Сайт собирается в статику: HTML, CSS, JS и фотографии. Отдельного сервера Next после сборки нет.

## Запуск

Нужен Node.js 22 или новее.

```bash
npm install
npm run dev
```

Сайт откроется на <http://localhost:3000/mmk-careers/> .

## Публикация

Для публикации проверить:

в next.config.ts

```
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath: "/mmk-careers",
```

`basePath `- имя репозитория. Нужно, чтобы пути во время билда правильно сформировались.

В папке `public` должен быть пустой файл `.nojekyll`.

Должна быть установлена библиотека

```
npm install -D gh-pages
```

В `package.json`

```
"scripts": {
    ...
    "deploy": "npm run build && gh-pages -d out -r git@github.com:neft-media/mmk-careers.git -t",
    ...
  },
```

Тут указан прямо репозиторий github.

При выполнении команды `npm run deploy` будет выполняться билд, и содержимое папки `out` будет публиковаться в ветке `gh-pages` в указанном репозитории.