# Light Table — Image Gallery with Lightbox

A self-contained image gallery, styled after a photographer's light table: thumbnails are presented as 35mm slide mounts on a glowing panel, and clicking one lifts it onto a darkened viewing stage (the lightbox). Built with plain HTML, CSS, and JavaScript — no frameworks, no build step, no dependencies to install.

## Features

- **Responsive grid gallery** of slide-mount thumbnails that reflows from a multi-column desktop layout down to a single column on mobile.
- **Lightbox viewer** with a large image, title, and frame counter (`03 / 16`).
- **Keyboard support** — `←` / `→` to move between frames, `Esc` to close, and `Tab` cycles only through the lightbox's own controls while it's open (focus trap).
- **Touch swipe** — swipe left/right on the lightbox image to move between frames on mobile.
- **Category filtering** (All / Nature / Urban / Portrait / Travel) with an `aria-live` status line announcing how many frames are showing.
- **"Keeper" marking** — click the small dot on a thumbnail (or in the lightbox) to flag a favorite. Choices are saved to `localStorage`, so they persist after the page is refreshed or closed.
- **Accessible by default** — every control is a real `<button>`, focus is returned to the thumbnail you opened when the lightbox closes, and all interactive elements have descriptive `aria-label`s.
- **Respects reduced motion** — animations are disabled automatically for users with `prefers-reduced-motion` set.
- **No build tools required** — just three files and a folder of images.

## File structure

```
light-table-gallery/
├── index.html      Page structure and the empty <ul id="grid"> the script fills in
├── style.css       All visual styling, including the slide-mount and lightbox design
├── script.js       Gallery data, rendering, filtering, and lightbox logic
└── README.md        This file
```

## Getting started

1. Download or copy the three files (`index.html`, `style.css`, `script.js`) into one folder.
2. Open `index.html` directly in a browser — double-clicking it works fine, since everything is self-contained.
3. For the best experience (and to avoid any browser restrictions on local files), serve the folder with a tiny local server instead, for example:
   ```bash
   # Python 3
   python3 -m http.server 8000

   # Node.js
   npx serve .
   ```
   Then visit `http://localhost:8000`.

No npm install, no build step, no backend — it's ready to go as-is.

## Using your own photos

The demo ships with 16 placeholder photos pulled live from [Lorem Picsum](https://picsum.photos) so the gallery has something to show out of the box. To swap in your own images, open `script.js` and edit the `images` array at the top:

```js
const images = [
  {
    id: "01",                 // unique ID, shown as the frame number
    category: "nature",       // must match a data-filter value in index.html
    title: "Pine Ridge, First Light",
    thumb: "images/pine-ridge-thumb.jpg",   // small file shown in the grid
    full:  "images/pine-ridge-full.jpg"     // larger file shown in the lightbox
  },
  // ...more frames
];
```

Tips:
- Keep `thumb` images small (around 600px wide) so the grid loads quickly; use a larger version for `full` only.
- `id` just needs to be unique — it's also what's used to remember "keeper" marks in `localStorage`.
- To add or rename a category, add a matching button in the `.table__tabs` section of `index.html`:
  ```html
  <button type="button" class="tab" data-filter="architecture" aria-pressed="false">Architecture</button>
  ```

## Customizing the look

All colors, fonts, and spacing are controlled by CSS custom properties at the top of `style.css`:

```css
:root {
  --room-bg: #14181d;     /* the dimmed page background */
  --panel-bg: #eef3f4;    /* the bright light-table panel */
  --mount-bg: #ece4d3;    /* the slide-mount frame color */
  --glow: #2bb6d6;        /* accent / hover glow color */
  --keeper: #e2a33d;      /* "keeper" marker color */
  ...
}
```

Changing these variables re-themes the whole page without touching any other CSS. Fonts are loaded from Google Fonts in `index.html` (`Big Shoulders Display` for the headline, `Inter` for body text, `IBM Plex Mono` for the frame numbers and captions) — swap the `<link>` tag and the `--font-*` variables together if you'd like a different pairing.

## Browser support

Works in all current versions of Chrome, Firefox, Safari, and Edge. It uses standard, widely-supported features (CSS Grid, `backdrop-filter`, `localStorage`, and vanilla JS) with no polyfills required.

## Credits

- Placeholder photography: [Lorem Picsum](https://picsum.photos)
- Fonts: [Big Shoulders Display](https://fonts.google.com/specimen/Big+Shoulders+Display), [Inter](https://fonts.google.com/specimen/Inter), and [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono), all via Google Fonts

## License

Free to use, modify, and adapt for personal or commercial projects.
