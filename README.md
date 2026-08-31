# Jabur AlSendi — Photography Portfolio

A lightweight, single-page editorial photography portfolio built with plain HTML, CSS and JavaScript. No framework or build step is required.

## Sections

1. Creative
2. Corporate
3. Coverage
4. Portraits — placeholders for now
5. Food & Product
6. Contact footer

## Preview locally

Open `index.html` in a browser, or run a simple local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Add the portrait photos

1. Create `assets/images/portraits/`.
2. Add your optimized portrait images there.
3. In `index.html`, replace the `.portrait-placeholders` block with a gallery element:

```html
<div class="gallery gallery-food" data-gallery="portraits"></div>
```

4. Add a `portraits` array to `assets/images.js`, matching the format of the other sections.

## Change contact details

At the bottom of `index.html`, edit the Instagram, email and phone links inside `<footer id="contact">`.

The phone is intentionally left as `Add number` because no public phone number was supplied.

## Free hosting — easiest options

### GitHub Pages

1. Create a new public GitHub repository.
2. Upload everything in this folder to the repository root.
3. In GitHub: **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose `main` and `/ (root)` and save.

### Vercel

1. Put this folder in a GitHub repository.
2. Import the repository at Vercel.
3. Framework preset: **Other**.
4. No build command is needed.
5. Deploy.

## Design notes

- Mobile-responsive, editorial layout.
- Original photo compositions are respected while the grid creates varied rhythm.
- Click any real portfolio image for the fullscreen viewer.
- Images are optimized to WebP at up to 2200 px for fast free hosting while retaining strong display quality.
