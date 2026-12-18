# antonio-michael.net

Personal site of Antonio Michael, software engineer and founder of Bela Keyboard.

Static HTML, CSS and JavaScript with no build step, served by GitHub Pages from the `main` branch (custom domain in `CNAME`).

- `index.html`: the page
- `css/styles.css`, `js/main.js`: styles and small scripts (theme, menu, contact button)
- `images/`: profile picture and Bela icon
- `Antonio_Michael_Resume.pdf`: résumé, generated from `resume/source.html`

To regenerate the résumé PDF:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --no-pdf-header-footer \
  --print-to-pdf=Antonio_Michael_Resume.pdf "file://$PWD/resume/source.html"
```
