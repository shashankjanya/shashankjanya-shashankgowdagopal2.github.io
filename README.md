# shashankjanya.github.io

Static portfolio site hosted on GitHub Pages (no build step).

## Local preview

ES modules don't load from `file://`, so serve the folder over HTTP:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Structure

- `index.html` – page shell and nav
- `app.js` – loads each section module and runs the carousels
- `styles.css` – all styling
- `sections/<name>/<name>.js` – content for each section (edit text here), with images alongside

## Publishing

Push to `main`; GitHub Pages redeploys automatically.
