# Yashwanth M S: Portfolio

Personal portfolio site. Plain HTML, CSS and JavaScript with no build step, hosted on GitHub Pages.

## Updating the site

| To change | Do this |
|---|---|
| Resume | Replace `profile/resume.pdf` with your new PDF (keep the name `resume.pdf`). |
| Photo | Replace `profile/photo.jpg`. A square photo works best. `photo.png` or `photo.webp` also work, so delete the old file if you switch formats. |
| Any text: intro, projects, experience, education, skills, links | Edit `data/site.js`. Each section is a list you can add to, remove from or reorder. |
| Project screenshots | Put the image in `assets/images/projects/` and set `image:` for that project in `data/site.js`. |
| Colors or fonts | Edit the variables at the top of `assets/css/style.css`. |

On GitHub you can do all of this in the browser: open the folder, choose **Add file → Upload files** (or the pencil icon to edit `data/site.js`), then commit. GitHub Pages republishes the site within a minute or two. If you still see the old resume or photo, refresh with Ctrl+F5.

## Folder structure

```
Portfolio/
├── index.html              Page skeleton (no content to edit here)
├── profile/
│   ├── photo.jpg           Your photo   ← replace to update
│   └── resume.pdf          Your resume  ← replace to update
├── data/
│   └── site.js             All text content ← edit to update
└── assets/
    ├── css/style.css       Styles
    ├── js/main.js          Builds the page from data/site.js
    ├── fonts/              IBM Plex Sans (self-hosted)
    └── images/projects/    Project screenshots
```

## Preview locally

Open `index.html` in a browser. It works directly from the file system, with no server needed.
