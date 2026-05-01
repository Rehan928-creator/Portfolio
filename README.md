# Rehan Hussain — Personal Portfolio

A clean, dark, modern developer portfolio built with pure HTML, CSS, and JavaScript.
No frameworks. No dependencies. Just handcrafted code.

---

## 📁 Project Structure

```
rehan-portfolio/
│
├── index.html                ← Semantic HTML (zero inline styles)
│
├── css/
│   ├── tokens.css            ← CSS variables: colors, fonts, spacing, shadows
│   ├── animations.css        ← All @keyframes + scroll-reveal utility classes
│   ├── layout.css            ← Nav, mobile menu, custom cursor styles
│   ├── hero.css              ← Hero section: name, bio, side card
│   ├── about.css             ← About section: text, card stack, timeline
│   ├── skills.css            ← Skills bars + interests grid
│   ├── projects.css          ← Project cards layout
│   ├── contact.css           ← Contact form + footer
│   └── responsive.css        ← All @media breakpoints
│
├── js/
│   ├── cursor.js             ← Custom animated cursor with hover states
│   ├── nav.js                ← Scroll-aware nav + mobile menu toggle
│   ├── animations.js         ← IntersectionObserver for reveals & skill bars
│   └── main.js               ← Form handling + smooth scroll + utilities
│
└── README.md
```

---

## 🚀 How to Run

Just open `index.html` in any modern browser — no build step needed.

```bash
# Recommended: use a local server for best results
npx serve .
# or
python3 -m http.server 8000
```

---

## 🎨 Design System

| Token File | What it controls |
|---|---|
| `tokens.css` | All CSS variables — change here, updates everywhere |
| `animations.css` | Entrance animations & scroll-reveal classes |
| `responsive.css` | All media queries in one file |

**Color palette:**
- Background: `#0A0A0F` (near black)
- Accent: `#6EE7B7` (mint green)
- Secondary: `#818CF8` (soft indigo)
- Text: `#F0F0F8`

---

## ✨ Features

- Custom animated cursor with lag effect
- Scroll-triggered section reveals via IntersectionObserver
- Animated skill bars (trigger on scroll into view)
- Sticky nav with scroll-aware active link highlight
- Mobile-responsive hamburger menu
- Contact form with simulated send state
- Zero external JS dependencies

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|---|---|
| `> 960px` | Full two-column layouts |
| `≤ 960px` | Single column, mobile nav |
| `≤ 600px` | Tighter padding, stacked buttons |

---

## 🛠 To Customise

All design tokens are in `css/tokens.css`:

```css
:root {
  --accent: #6EE7B7;   /* change accent colour */
  --bg:     #0A0A0F;   /* change background */
}
```

To wire up the contact form, replace the `setTimeout` in `js/main.js`
with an [EmailJS](https://emailjs.com) or [Formspree](https://formspree.io) call.
