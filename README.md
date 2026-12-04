# Field Unit Tracker — install it as a phone app

This folder is the complete app. Put it on a free web host, open it on your phone,
and add it to your home screen. After the first open it works with no signal.

## What's in the folder

| File | What it does |
|---|---|
| `index.html` | The whole app: screens, styles and code (Lessons 1–7) |
| `sw.js` | The offline helper. It keeps a copy of the app on your phone |
| `manifest.webmanifest` | Tells the phone the app's name, icon and colours |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | Home-screen icons |

## 1. Put it online (free): GitHub Pages

1. Sign in at github.com (create a free account if you don't have one).
2. Click **+** (top right) → **New repository**. Name it `field-unit-tracker`, set it to **Public**, and click **Create repository**.
3. On the new repository page, click **uploading an existing file**. Drag in **all the files** from this folder (not the folder itself) and click **Commit changes**.
4. Go to **Settings → Pages**. Under *Build and deployment*, set **Source: Deploy from a branch**, **Branch: main**, folder **/ (root)**, then **Save**.
5. Wait 1–2 minutes and refresh the page. Your app's address appears at the top:
   `https://YOUR-USERNAME.github.io/field-unit-tracker/`

The repository is public, so anyone can see the app's code. **Your data is never in it**: units, reports, photos and feedback stay on your phone. Never upload a backup file to the repository.

*Quick alternative:* drag the folder onto **app.netlify.com/drop**. You get an address straight away, but you need a free Netlify account to keep it.

## 2. Move your data from the Claude version

The installed app starts empty (with sample units), because each web address keeps its own storage on the phone.

1. In the tracker inside Claude: **More → Download backup file**. Save it to your phone (Files or Downloads).
   - If the Claude app says it can't save files, open the tracker's claude.ai link in your phone's browser and try again there.
2. Open your new address in **Chrome** (Android) or **Safari** (iPhone).
3. **More → Restore from backup file** → pick the file → **Restore**.

## 3. Add it to your home screen

- **Android (Chrome):** ⋮ menu → **Install app** (or **Add to Home screen**). On some phones, **More → Install app** appears inside the app itself.
- **iPhone (Safari):** Share button → **Add to Home Screen**.

Open it once from the home screen while you have a signal. Then test it: turn on airplane mode and open it again. The top strip should say **OFFLINE · SAVED ON THIS PHONE**.

## 4. Keep your data safe

- Download a backup file every week or so, and after big days. Save it to Google Drive or email it to yourself.
- Deleting the app from your home screen, or clearing the browser's site data, **deletes everything** stored in it. Restore from your latest backup.

## 5. Updating the app later

1. Change `index.html` (or get a new one from Claude).
2. In `sw.js`, change `field-units-v1` to `field-units-v2` (then v3, and so on).
3. Upload both files to the repository again (**Add file → Upload files**, which replaces the old ones).
4. On the phone, open the app with a signal, close it, and open it again. The new version loads on the second open.

Your data is not affected by updates.
