# GlowEdit: Beauty & Everyday Style

A single-page fashion and beauty website built as a **Human-Computer Interaction (HCI)** course project. The site applies established HCI principles and design patterns using plain **HTML, CSS and JavaScript** (no frameworks).

**Live demo:** https://KhadijaRafaqat.github.io/GlowEdit-HCI/

---

## Team

| Member | Role |
|---|---|
| [Name 1] | HTML + CSS: base styles, navbar, hero, collection |
| [Name 2] | HTML + CSS: Quick View modal, skin quiz, testimonials, FAQ, contact form, footer |
| [Name 3] | JavaScript: all interactivity |

**Course:** HCI & Computer Graphics
**Instructor:** [Sir's name]
**University:** University of Education Lahore, FSD Campus

---

## About the Project

**Target users:** young adults aged 18 to 30 who want a simple, uncluttered way to browse beauty, skincare and fashion products.

**Goal:** a calm, easy-to-use shopping experience that makes it obvious what the user can do, what just happened, and how to undo it.

---

## Features

- **Sticky navigation bar** with a live wishlist counter and a mobile hamburger menu
- **Hero section** with a clear "Shop Now" call to action
- **Product collection** of 9 items with category filters (All, Makeup, Skincare, Fashion) and a "Reset filters" button
- **Wishlist:** heart toggle, live counter, easy removal
- **Quick View modal:** closes with the X button, the Escape key, or a click outside
- **Skin quiz:** 3 questions, progress indicator, Back button, result and retake option
- **Testimonials** from 3 customers
- **FAQ accordion**
- **Contact form** with real-time validation and a success message
- **Toast notifications** for important actions
- **Fully responsive** on mobile, tablet and desktop

---

## HCI Principles Applied

| Principle | Where it is used |
|---|---|
| Visibility of system status | Wishlist counter, quiz progress ("Question 1 of 3"), toast messages, form success message |
| Consistency and standards | Same colors, fonts, buttons and card style across the whole page |
| Feedback | Hover and click effects, toast on wishlist actions |
| Error prevention and recovery | Form validation with clear, specific error messages |
| Recognition rather than recall | Icons paired with labels, sticky navbar |
| Aesthetic and minimalist design | Generous white space, limited color palette, two fonts only |
| User control and freedom | Remove from wishlist, reset filters, close modal, quiz Back button |
| Fitts's Law | Large, well-spaced buttons that are easy to click or tap |
| Hick's Law | Only 4 navigation items and 4 simple filters |
| Gestalt (proximity and similarity) | Related items grouped together, uniform product cards |
| Accessibility | Alt text on images, semantic HTML, ARIA labels, visible focus outlines, keyboard navigation, skip link |
| Responsive design | Media queries for mobile and tablet |

## Design Patterns Used

Sticky navigation, card layout, filter pattern, modal dialog, accordion, wizard (multi-step quiz), toast notification, and a call-to-action hero.

---

## Project Structure

```
├── index.html        # Page structure and content
├── css/
│   └── style.css     # All styling and responsive layout
├── js/
│   └── script.js     # All interactivity
└── images/           # Product and hero images
```

---

## How to Run

1. Download or clone this repository
2. Open `index.html` in any modern browser

No installation or build step is required.

```
git clone https://github.com/KhadijaRafaqat/GlowEdit-HCI.git
```

---

## Technologies

- HTML5 (semantic elements)
- CSS3 (Flexbox, Grid, custom properties, media queries)
- Vanilla JavaScript (no libraries)
- Google Fonts: Playfair Display and Poppins

---

## Usability Testing

We tested the site with [3] users and noted where they hesitated or made mistakes.

| Tester | What they tried | Problem found | Fix |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |

---

## Notes

- This is a **demo store** created for a university assignment. Orders and the contact form do not send any real data.
- Product images are used for educational purposes only.
