# ⚡ Sai Tele — Developer Portfolio

A fast, responsive, dark monochrome portfolio website for **Sai Tele**, an AI/ML student and Python developer. Built with a multi-page layout using HTML, Tailwind CSS, custom CSS, and vanilla JavaScript — no frameworks, no build step.

🔗 **Live Demo:** https://saitele325.github.io/portfolio/

---

## ✨ Features

### Pages
- **Home (`index.html`)** — Animated hero with a code-editor mockup, tabbed code snippets, typing effect, CTAs, and a working contact form.
- **About (`about.html`)** — Personal background, profile highlights, and quick trait cards.
- **Skills (`skills.html`)** — Categorized tech stack: programming languages, web technologies, and AI/ML tools.
- **Projects (`projects.html`)** — Showcase grid with live search, category filtering, demo links, and GitHub repos.
- **Certificates (`certificates.html`)** — Credential cards with embedded PDF previews.
- **Resume (`resume.html`)** — Resume preview and downloadable PDF.

### Interactions & Effects
- **Canvas particle background** — Interactive particle network with mouse repulsion, powered by `particles.js`.
- **Typing animation** — Rotating role headlines in the hero.
- **Live project search** — Navbar search filters projects and skills across the site.
- **Category filtering** — Filter projects by Web, Python, and AI/ML.
- **Scroll progress bar** — Top-of-page scroll indicator.
- **Reveal-on-scroll** — Staggered entrance animations for page sections.
- **Scroll-aware navbar** — Blur/shadow transition on scroll + slide-in mobile drawer menu.
- **Form validation & success state** — Client-side validation with an animated success confirmation.

---

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Styling:** Tailwind CSS (CDN) + custom CSS variables, monochrome theme
- **Fonts:** Space Grotesk, Inter, Fira Code (Google Fonts)
- **Icons:** Inline SVGs
- **Contact:** FormSubmit (email backend)
- **Build:** None — pure static files, deployable anywhere

---

## 📂 Directory Structure

```
├── index.html                # Home + Contact
├── about.html                # About page
├── skills.html               # Skills page
├── projects.html             # Projects page
├── certificates.html         # Certificates page
├── resume.html               # Resume page
├── src/
│   ├── style.css             # Theme variables, global & shared styles
│   ├── home.css              # Home page styles
│   ├── about.css             # About page styles
│   ├── skills.css            # Skills page styles
│   ├── projects.css          # Projects page styles
│   ├── certificates.css      # Certificates page styles
│   ├── resume.css            # Resume page styles
│   ├── app.js                # Search, filters, typing, form, tabs
│   ├── navbar.js             # Mobile drawer & navbar scroll effect
│   ├── particles.js          # Canvas particle background
│   └── scroll.js             # Scroll progress & reveal animations
└── assests/                  # Images, favicon, PDFs & certificate files
```

---

## 🚀 Getting Started

### Option 1 — Open directly
Open `index.html` in your browser.

### Option 2 — Local server (recommended)
```bash
git clone https://github.com/saitele325/portfolio.git
cd portfolio
npx serve .
```

No package installs or configuration required.

---

## 📄 License

This project is open for personal reference and inspiration. Please avoid direct redistribution of personal content (name, photo, resume, and certifications) without permission.

---

## 🙋‍♂️ Author

**Sai Tele** — AI/ML Student & Python Developer
- 🔗 [LinkedIn](https://linkedin.com/in/sai-tele)
- 🐙 [GitHub](https://github.com/saitele325)
