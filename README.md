# Closet Planner (beta, installable web app)

A free web app you install from your phone's browser. Everything runs on the device: no server and no account.

## What's in this folder

| Path | What it is |
|---|---|
| `index.html` | The whole app (HTML, CSS, JS). |
| `bgr.js` | Background-removal library (@imgly/background-removal 1.4.5 + ONNX Runtime Web, bundled with esbuild). |
| `bg/` | The AI model and WebAssembly files, split into ~4 MB chunks. They're downloaded the first time you use "Remove background (AI)", then cached. |
| `sw.js` | Service worker. Caches the app so it opens offline, and caches the model after first use. |
| `manifest.webmanifest`, `icons/` | App name, colors and home-screen icons. |
| `.nojekyll` | Tells GitHub Pages to serve every file as-is. |

## Put it online (pick one)

### Option A: GitHub Pages (free; best if you'll keep editing)
1. Create a new **public** repo on GitHub, e.g. `closet-planner`.
2. Upload everything in this folder to the repo root, keeping the folders (Add file → Upload files works, or `git push`).
3. Repo **Settings → Pages → Source: Deploy from a branch → `main` / root** → Save.
4. After a minute your app is live at `https://<your-username>.github.io/closet-planner/`.

### Option B: Netlify Drop (free; quickest)
1. Go to app.netlify.com/drop and sign in.
2. Drag this whole folder onto the page. You get a link like `https://something.netlify.app`.

## Install it on your phone
- **iPhone:** open the link in **Safari** → Share → **Add to Home Screen**.
- **Android:** open it in **Chrome** → ⋮ → **Install app** (or "Add to Home screen").

It opens full-screen with its own icon. "+ Add clothes" lets you take a photo or pick from your library.

## Your data
- Stored in the browser's IndexedDB **on that phone only**. It doesn't sync between devices.
- Use **Settings → Save backup file** now and then, and before changing phones. Restore it with **Settings → Restore from backup** on any device.
- Clearing Safari/Chrome website data, or deleting the home-screen app, erases it. That's another reason to keep backups.

## Updating the app
1. Edit `index.html` and re-upload it (or `git push`).
2. In `sw.js`, bump `VERSION` (e.g. `'v1'` → `'v2'`) so phones pick up the new version.
3. Close and reopen the app once or twice to load the update.

## Testing locally
```
cd closet-planner
python3 -m http.server 8000
```
Open http://localhost:8000. Service workers only run on `localhost` or `https://`.

## License note
The background-removal library is AGPL-3.0. That's fine for personal use. If you publish the app for other people, AGPL requires you to make the app's source available. A public GitHub repo already does that.
