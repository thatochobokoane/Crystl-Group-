# CRYSTL Group Website

**Where Basotho Sound Meets the World**

Official brand website for CRYSTL Group — a creative company building a sustainable creative economy for Basotho artists.

---

## Project Structure

```
crystl-website/
├── index.html          # Main page
├── css/
│   └── styles.css      # All styles (brand colours, layout, responsive)
├── js/
│   └── main.js         # Nav scroll behaviour + active link highlighting
├── assets/
│   ├── qr-code.png     # Company QR (Linktree / streaming links)
│   └── litshepe-lr.jpg # Artist photo — Litshepe Lr
└── README.md
```

---

## Brand Colours

| Colour | Hex       | Usage                          |
|--------|-----------|--------------------------------|
| Blue   | `#1e2a6e` | Primary, logo, graphics, nav   |
| Green  | `#6bbf3a` | Accent (logo diamond, labels)  |
| Black  | `#0d0d0d` | Footer, deep backgrounds       |

---

## Sections & CTAs

| Section   | CTA (emphatic unless noted)              |
|-----------|------------------------------------------|
| Hero      | Book an Artist *(regular weight)*        |
| Founder   | Discover Lesotho Sound Through Us        |
| Artists   | Explore Our Artists                      |
| Contact   | Invest in Creativity                     |

QR code appears on **Hero** (bottom-left) and **Contact** page with the caption:

```
scan for all
streaming links
```

---

## How to Run

1. Unzip the folder.
2. Open `index.html` in any modern browser  
   **or** serve with a local server:

```bash
# Python
python3 -m http.server 8000

# Node
npx serve .
```

3. Visit `http://localhost:8000`

---

## Adding More Artist Photos

1. Place images in the `assets/` folder (e.g. `tiger-e-rolo.jpg`).
2. In `index.html`, update the corresponding artist card:

```html
<div class="artist-photo">
  <img src="assets/tiger-e-rolo.jpg" alt="Tiger E Rolo" />
  <span class="artist-name-overlay">Tiger E Rolo</span>
</div>
```

Placeholder initials will automatically hide once an image loads.

---

## Contact

- **Address:** Ha Mabote, Mapeleng, Bers 200, Lesotho  
- **Phone:** +266 5716 6510 / +266 5731 9579  
- **Email:** piuskebise.md@crystlgroup.com  

---

© 2026 CRYSTL Group — Shaped by Vision, Defined by Excellence.
