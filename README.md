# Arwes React Portfolio

A simple sci‑fi themed portfolio built with React 18, Arwes (@arwes/react v1.0.0‑alpha.23), Emotion, and Vite. The project builds to static assets you can deploy to any web server.

Note: Arwes does not work with React Strict Mode nor React Server Components. This app does not use Strict Mode.

## Getting Started

1. Install dependencies:
   - npm install
2. Start the dev server:
   - npm run dev
3. Build static assets:
   - npm run build
4. Preview the production build locally:
   - npm run preview

After building, deploy the generated `dist/` folder to your static hosting (Apache/Nginx/file server/GitHub Pages, etc.).

### Hosting in a Subdirectory
Vite is configured with `base: './'` so the build uses relative paths and can be hosted in subfolders. Serve the `dist/` contents at your desired path.

## Customize Your Portfolio
Open `src/App.jsx` and update:
- The heading `<Text as="h1">Your Name</Text>`
- The subtitle “Software Engineer • Web Developer”
- The About, Projects, and Contact cards content and links

You can also tweak theme colors by modifying the `theme` created via `createAppTheme()`.

## Tech
- React 18
- Vite 5
- Arwes React 1.0.0‑alpha.23
- Emotion (@emotion/react)

## Notes
- Sound effects (bleeps) are loaded from arwes.dev. Ensure the client can access external audio.
- No server required. The output is purely static files.

## License
MIT