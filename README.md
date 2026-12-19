# devOS portfolio

An interactive 3D "operating system" portfolio: boot screen, draggable windows, a dock, a working terminal, Ctrl+K search, and a clean Recruiter mode that also prints as a CV.

## Run locally
Double-click `index.html`, or serve the folder:

```powershell
python -m http.server 5173
```

Then open http://localhost:5173.

## Deploy
It's a static site which is hosted in Vercel.

## Files
- `index.html`: page structure
- `css/style.css`: all styles (desktop, windows, dock, recruiter mode, mobile, print)
- `js/scene.js`: Three.js 3D background (energy core, rings, stars, grid)
- `js/os.js`: boot, window manager, apps, dock, search, recruiter mode
- `js/terminal.js`: the terminal and its commands
