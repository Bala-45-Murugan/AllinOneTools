# AllinOneTools
A complete, browser-based PDF toolkit for all your document needs. Easily merge, split, compress, rotate, watermark, and convert PDFs to and from images/Word—all in one clean interface.

Next.js (App Router, JavaScript) frontend foundation. Needs Node.js 20.9 or newer.

    npm install
    npm run dev      # http://localhost:3000
    npm run build

## Structure
`src/app` routes, `src/components` shared UI, `src/data` tool and category registry, `public/illustrations` artwork.
Fonts are self-hosted through `next/font/local`, so builds need no Google Fonts access.
Theme preference is saved in local storage.

## Adding a tool
1. Branch from `dev`: `git checkout dev && git pull && git checkout -b feature/my-tool`
2. Add an entry in `src/data/tools.js` (id, name, category, icon, description). The route is `/tools/<id>`.
3. New icon? Add it to `src/components/Icon.jsx`. New category? Add it to `src/data/categories.js`.
4. Create `src/app/tools/<id>/page.js` with your tool, keeping its components in that folder. It overrides the Coming Soon page.
5. In `tools.js`, set that tool’s `status` to `"live"`.
6. Open a Pull Request into `dev`. `main` holds stable releases.
