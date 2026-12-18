# Md Istiauk Hossain Rifat: portfolio

Live site: https://istiauk.github.io

The website files are in the main folder. GitHub Pages shows them as they are.
The React and Tailwind code that makes them is in `source/`.

## Change text, projects or skills

1. Edit `source/src/content/profile.js` (about, education, skills, experience, interests)
   or `source/src/content/projects.js` (projects).
2. Build the site:
   ```
   cd source
   npm install
   npm run build
   ```
3. Copy everything inside `source/dist/` to the main folder, replacing the old files.
4. Commit and push. The live site updates in a few minutes.

To replace the CV, put a new `cv.pdf` in the main folder and in `source/public/`.
Images go in `img/` and in `source/public/img/`.
