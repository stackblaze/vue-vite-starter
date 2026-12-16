# Vue + Vite starter

A minimal [Vue](https://vuejs.org) single-page app built with [Vite](https://vite.dev) and
TypeScript, ready to deploy on [StackBlaze](https://www.stackblaze.com) as a static site.

```
src/App.vue      the app
src/main.ts      mounts the app
src/style.css    the styles
public/          files served as they are (logo, fireworks.js)
```

## Run it locally

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # builds the app into dist/
```

## Make it yours

1. Click **Use this template** on GitHub to get your own copy of this repo.
2. Edit `src/App.vue` and add components.
3. In StackBlaze, create a **static site** from your repository. It builds with `npm run build`,
   serves `dist/`, and sends unknown paths to `index.html` so client-side routes work.
   Every push redeploys it.

## The fireworks

The page fires fireworks when it opens and wherever you click, unless the visitor prefers reduced
motion. To remove them, delete `public/fireworks.js` and the `<script>` tag in `index.html` that loads it.

## License

MIT
