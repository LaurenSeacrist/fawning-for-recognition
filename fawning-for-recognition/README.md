# UNMASKED article exports

This folder contains two independent versions of **“Fawning for Recognition —
When Being Given a Platform Isn’t the Same as Being Heard.”**

## React + Vite

```bash
cd react-vite
npm install
npm run dev
```

To build for GitHub Pages:

```bash
npm run build
```

Upload the contents of `dist/` to GitHub Pages, or use a GitHub Actions workflow that publishes the Vite build. The Vite configuration uses relative asset paths, so it works from a repository subpath.

## Standalone HTML/CSS/JavaScript

Upload everything inside `standalone/` to a GitHub repository. GitHub Pages can serve it directly without a build step.

For local testing, use a small static server because the JavaScript uses ES modules:

```bash
cd standalone
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

The downloadable video is intentionally not stored in either project. Add its
GitHub Release URL to the article after the release asset has been uploaded.
