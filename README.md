# MINISO India Homepage Redesign Prototype

A responsive, high-fidelity frontend prototype built for the redesigned MINISO India Homepage. This project focuses on high visual excellence, rich micro-interactions, and a clean, responsive layout.

![Prototype Preview](images/miniso_harry_potter_banner.jpg)

## 🚀 Live Interactions Implemented

- **Autoplay Hero Slider:** Auto-advancing banner slider with pagination bullets and manual next/prev arrows showcasing campaigns (e.g. Harry Potter x Miniso collab, Plush drops, and Desk Aesthetics).
- **Sticky Backdrop Header:** Sleek navigation bar with backdrop blur (`backdrop-filter`) containing the official MINISO shopping bag brand mark, a modern search bar, and interactive badges.
- **Dynamic Cart Incrementor:** Interactive cart badge count updating immediately when shop triggers are pressed, featuring a pulse animation and button status feedback.
- **YouTube Spotlight Overlay Modal:** Dedicated video player card opening a responsive modal layer to playback campaign content directly.
- **Interactive Cookie Consent:** Fixed bottom prompt matching Figma Make's version, persisting choices using browser `localStorage` and dismissible with fade animations.
- **Newsletter Subscription Feedback:** Client-side email validation giving instant green coupon notifications on submit.
- **Hover Micro-animations:** Premium card tilt and image scaling transitions on categories and journal blocks.

---

## 🛠️ Built With

- **HTML5:** Semantic architecture for layout, accessibility, and SEO.
- **CSS3:** Custom layout systems (CSS Grid & Flexbox), typography, variables, responsive design, and transition states.
- **JavaScript (ES6+):** Pure vanilla script handling carousels, modals, alerts, and badge states.
- **Google Fonts:** Utilizing *Outfit* for headings and *Inter* for clean body texts.
- **SVGs:** Optimized inline vectors for crisp graphics.

---

## 💻 Running the Prototype Locally

To run the project on your machine:

1. Clone or download this repository.
2. Open a terminal in the project directory.
3. Start a local HTTP server:
   ```bash
   # Using Node.js (Recommended)
   npx http-server -p 8080
   
   # Or using Python 3
   python -m http.server 8080
   ```
4. Access the site in your browser at `http://localhost:8080`.

---

## 📦 Project Structure

```text
├── images/
│   ├── miniso_harry_potter_banner.jpg  # Hero Slider Banner 1
│   ├── miniso_plush_toys.jpg           # Hero Slider Banner 2 & Category
│   ├── miniso_home_decor.jpg           # Hero Slider Banner 3 & Category
│   ├── miniso_makeup_flatlay.jpg       # Category & Journal Asset
│   ├── miniso_stationery.jpg           # Category Asset
│   ├── miniso_skincare.jpg             # Category Asset
│   └── miniso_accessories.jpg          # Category Asset
├── index.html                          # Page structure
├── index.css                           # Styling and layout rules
├── index.js                            # Interactive handlers
└── README.md                           # Documentation
```
