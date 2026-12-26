# Ancient Studios — KAALA RAJIYAM Comics Release Website

Official comics release site for **KAALA RAJIYAM** by Ohileshwar Rajkumar, produced by Ancient Studios.
"Every kingdom is built on a secret."

## What's inside
- Hero: KAALA RAJIYAM, Read the Books / Meet the Characters
- Book 1: The Buried Kingdom (cover + 80 pages PDF)
- Book 2: Rudhran — The Birth of a King (cover + 100 pages PDF)
- Characters: Rudhran, Ravindran, Mayasuran, Meenakshi, Thirumoorthi, Devaraj + character sheet & sample pages
- Login / Sign Up — PDF read/download only after login
- Visitors counter (footer)
- `visitor-login` form: on Netlify, login name + email are saved under **Manage → Forms → visitor-login** (enable form detection, then redeploy)

## Release on GitHub Pages
1. Create a GitHub repo, e.g. `ancient-studios` (Public).
2. Upload all files in this folder to the repo root (`index.html` must be at root).
   Note: PDFs are ~11 MB and ~13 MB — under GitHub's 100 MB file limit, fine.
3. Repo → **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → Save.
4. Site goes live at `https://<your-username>.github.io/ancient-studios/`

## Or release on Netlify (recommended for visitor names)
Drag this folder/ZIP into Netlify Drop, or deploy to the existing `kaala-rajiyam` site.
Then: project → **Manage → Forms → Turn on form detection** → redeploy once.
Visitor login names/emails then appear under Forms → `visitor-login`.

Note: GitHub Pages cannot collect form submissions — on GitHub, login still gates the PDF on the visitor's own device, but names are not saved. Use Netlify if you want the visitor name list.

## New comic release
Add the new cover + PDF to this folder, copy a `<article class="book">…</article>` block in `index.html`, update title/cover/PDF name, then push/deploy again.
