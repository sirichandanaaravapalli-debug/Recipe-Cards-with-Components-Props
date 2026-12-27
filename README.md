# Recipebox

A small React + Vite recipe collection built with components, props, and data from a local file.

## Get started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Run `npm run build` to create a production build, or `npm run preview` to preview it.

Recipes live in `src/data/recipes.js`. Add an object with a unique `id`, `name`, `category`, `time` (in minutes), `image`, `ingredients` array, and `veg` boolean to add a card. Images use remote URLs and require an internet connection.
