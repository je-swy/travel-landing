# AdriaWave — Travel Landing Page

A landing page for a travel agency, built as a technical assessment.

## Author
**Kateryna Shemonaieva** — Frontend Developer

---

## Project Structure

```
travel-landing/
├── index.html    — Main page (landing)
├── style.css     — All styles (responsive)
├── main.js       — Swiper, AJAX form, scroll, animations
├── i18n.js       — Language switcher (UA / EN)
├── save.php      — Server side: saves form submissions
├── data.tsv      — Auto-created on first form submit
└── README.md     — This file
```

---

## Page Sections

| # | Section |
|---|---------|
| 1 | **Navbar** — fixed, with anchor links and language switcher |
| 2 | **Hero** — full-screen section with photo background and CTA |
| 3 | **Video + Form** — YouTube on the left, registration form on the right |
| 4 | **About** — destination description, stats, photo grid |
| 5 | **Gallery (Slider)** — Swiper.js, 5 slides, prev/next buttons |
| 6 | **Footer** — contacts, social links, candidate info |

---

## Tech Stack

- **Bootstrap 5.3** — grid, responsive layout, components
- **Swiper 11** — gallery slider
- **jQuery 3.7** — AJAX requests, DOM manipulation
- **Font Awesome 6** — icons
- **Bootstrap Icons** — supplementary icons
- **Google Fonts** — Cormorant Garamond + DM Sans
- **PHP** — server-side form handling
- **Vanilla JS (i18n.js)** — language switching without page reload

---

## Form Functionality (AJAX)

1. Client validates all fields (first name, last name, phone, email)
2. Sends a `POST` request to `save.php` via jQuery AJAX
3. `save.php` sanitizes input and validates email
4. Appends a new row to `data.tsv` (tab-separated, one row per submission)
5. Returns JSON `{status: "ok"}` or `{status: "error", ...}`
6. Client displays a success or error message

**`data.tsv` format:**
```
timestamp	first_name	last_name	phone	email	ip
2026-04-15 11:22:10	Olena	Kovalenko	+380501234567	elena@example.com	127.0.0.1
```

---

## Language Switching

Supported languages: **Ukrainian (UA)** / **English (EN)**

- Switcher in the navbar (UA | EN)
- Clicking updates all text on the page without a reload
- The selected language is saved in `localStorage`
- All translations are defined in `i18n.js`

---

## Running Locally

A PHP server is required for the form to work.

### Option 1 — PHP built-in server (simplest)

Make sure PHP is installed:
```bash
php -v
```

Then navigate to the project folder and start the server:
```bash
cd travel-landing
php -S localhost:8000
```

Open http://localhost:8000 in your browser.

### Option 2 — MAMP / WAMP / Laragon (GUI tools)

| Tool | Platform | Link |
|------|----------|------|
| MAMP | macOS / Windows | https://www.mamp.info |
| WAMP | Windows | https://www.wampserver.com |
| Laragon | Windows | https://laragon.org |

1. Download and install one of the tools above
2. Place the `travel-landing/` folder inside the server root directory:
   - MAMP → `htdocs/`
   - WAMP → `www/`
   - Laragon → `www/`
3. Start the server via the app interface
4. Open `http://localhost/travel-landing/` in your browser

---

## How to Verify the Form Works

1. Open the page in your browser
2. Fill in all fields in the registration form and submit
3. Check that a success message appears on the page
4. Open the project folder — a `data.tsv` file should have been created
5. Open `data.tsv` in any text editor or Excel — you should see a new row with the submitted data

> **Without a PHP server:** HTML, CSS, JS, Swiper, and i18n all work fully.
> The form will show a success message in demo mode (see `main.js`) but data won't be saved to a file.

---

## Images

All photos are loaded from **Unsplash** (unsplash.com) and are free to use.# travel-landing
# travel-landing
