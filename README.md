# Portfolio
Static HTML, CSS and JS. No build step, dependencies or secrets.

- Run: `python3 -m http.server 8000`, then open http://localhost:8000
- Deploy: push to GitHub, import in Vercel, preset "Other", no build command. `vercel.json` sets the security headers.
- Resume: replace `resume/Chandan_Yadav_Resume.pdf` (same name).
- Photo: replace `img/photo.png` with a sharper square photo.
- Add a project or achievement: copy an `<article>` block in `index.html`; set `data-c` for filters.
- After you have a domain: add canonical, og:url, og:image and sitemap.xml.

The resume PDF is public once deployed, including your email.
