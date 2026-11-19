# Nahla Weekly

Nahla's portfolio site, styled as a fashion magazine. Built with React and Vite.

## Run it

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5173. Other commands:

```bash
npm run build     # make the finished site in dist/
npm run preview   # look at the built site locally
```

In VS Code you can run the same commands from the terminal (Ctrl+`).

## Flip mode and scroll mode

On desktop the site opens as a magazine. Drag the bottom-right corner (or click it, press the right arrow, or use the page buttons at the top) to turn the page. The button at the top right switches to normal scrolling. Phones, short windows and anyone with reduced motion turned on always get the scrolling version.

## Where things are

```
index.html              page shell and fonts
src/
  main.jsx              starts the app
  App.jsx               picks flip mode or scroll mode and lays out the pages
  content.js            Nahla's photos, wording, skills and links (fill this in)
  styles.css            all styling; colors and fonts are tokens at the top
  pages/                the cover and the six panels, one file each
  components/           Photo, Quiz, TopBar, Book (flip mode), Footer
  hooks/                flip-mode choice, scroll parallax, page-corner turn
  lib/
    bookEngine.js       the page peel, drag and fit-to-screen maths
    st.js, text.js, links.js   small helpers
public/images/          her photos go here
CONTENT-CHECKLIST.md    what to ask Nahla for
```

## Adding Nahla's content

1. Put photos in `public/images/`.
2. Open `src/content.js`. Type each file name next to its number, and add her wording, skills and links.
3. Anything left empty keeps the placeholder, so the page works at every stage.

## Publish on GitHub Pages

Push to GitHub, then run `npm run build` and publish the `dist/` folder, or set up a GitHub Actions workflow that builds and deploys it. The site uses relative paths, so it works from a project page like `username.github.io/nahla`.
