# portfolio

Portfolio site for Amber Leung, published with GitHub Pages at
https://amberaleung.github.io/portfolio/

Plain HTML, CSS and a little JavaScript — no build step.

- `index.html` — home page: the project garden (flowers above ground, skills as roots below), all projects, about and contact
- `projects/` — one page per project
- `assets/css/style.css` — shared styles; `assets/css/garden.css` — the garden home page
- `assets/js/garden.js` — draws the garden (edit the `FLOWERS` and `THREADS` lists to add projects or skills)
- `assets/js/tuner.js` — design sliders, shown only when the URL ends in `?tune`
- `map.html` + `assets/js/map.js` — the earlier blob-map home page, kept as an alternate (not linked, hidden from search)
- `garden.html` — redirects to the home page, so the old link still works
- `assets/img/`, `assets/video/` — web-sized media

Preview locally: `python -m http.server 8000`, then open http://localhost:8000
