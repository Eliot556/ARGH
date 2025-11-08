# Brutalist Portfolio - Dirty Collages & Cheap Dreams

A raw, chaotic, punk-inspired portfolio website for independent graphic artists. Built with pure HTML, CSS, and JavaScript—no frameworks, no corporate vibes.

## 🎨 Features

- **Brutalist Design**: Raw, imperfect, DIY zine aesthetic
- **Fully Responsive**: Works on all devices
- **Fast Loading**: Minimal dependencies, optimized code
- **Smooth Interactions**: Scroll effects, hover animations, parallax
- **Easy Customization**: Clear comments marking where to replace content

## 📁 File Structure

```
portfolio/
├── index.html      # Main HTML structure
├── styles.css      # All styling (brutalist aesthetic)
├── script.js       # Interactions and animations
└── README.md       # This file
```

## 🚀 Getting Started

1. **Open `index.html`** in your browser or serve it with a local server
2. **Replace placeholder content**:
   - Artist name in `.artist-name`
   - Tagline in `.tagline`
   - Gallery images (replace `.gallery-placeholder` divs with `<img>` tags)
   - About section text
   - Contact links (Instagram, Behance, email)
   - Footer copyright name

## 🎨 Customization Guide

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --color-black: #000000;
    --color-beige: #f5f1e8;
    --color-dirty: #d4c5b0;
    --color-gray: #2a2a2a;
    --color-accent: #ff0000;
}
```

### Fonts
Currently using Google Fonts (Space Mono + Inter). To use local fonts:
1. Add your font files to an `fonts/` folder
2. Use `@font-face` in CSS
3. Update `--font-mono` and `--font-sans` variables

### Images
Replace gallery placeholders:
```html
<!-- Replace this: -->
<div class="gallery-placeholder">IMAGE 1</div>

<!-- With this: -->
<img src="assets/collage-1.jpg" alt="Collage 1">
```

Then uncomment the image styles in CSS:
```css
.gallery-item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
```

### Textures
Add texture overlays by uncommenting and updating:
```css
.texture-overlay {
    background-image: url('assets/texture-paper.jpg');
    background-size: cover;
    mix-blend-mode: multiply;
}
```

## 📝 Sections

1. **Landing**: Artist name and tagline
2. **Gallery**: Grid/masonry layout for artwork
3. **About**: Philosophy and bio
4. **Contact**: Social media and email links
5. **Footer**: Copyright and quote

## 🎯 Design Philosophy

- **Imperfect is perfect**: Embrace asymmetry, rough edges, chaos
- **Cheap but real**: No expensive tools, no corporate polish
- **Brutalist + DIY**: Bold typography, high contrast, raw textures
- **Fast & accessible**: Minimal code, semantic HTML

## 🔧 Browser Support

Works in all modern browsers. Tested on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## 📄 License

Use freely. Modify. Break. Make it yours.

---

**Built with Photopea energy. No Photoshop required.**
