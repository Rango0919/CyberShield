# CyberShield

CyberShield is a static cybersecurity awareness website that provides practical safety tips, security guides, and informative articles for general users. It includes a homepage with daily security tips, a set of featured articles, and a demo admin area for managing content.

## What it includes

- `index.html` — homepage with awareness messaging, topic sections, and featured article links
- `cyber.js` — client-side logic for random security tips and dark mode theme toggle
- `assets/css/style.css` — site styling (layout, colors, typography)
- `assets/js/auth.js` — demo admin authentication/dashboard logic using localStorage
- `articles/` — cybersecurity articles covering phishing, passwords, safe browsing, authentication methods, and Zambia cybersecurity laws
- `pages/` — informational pages such as About, Contact, Privacy, and Terms
- `admin/` — admin login and dashboard pages for demonstration purposes

## How to use

1. Open `index.html` in a browser to view the public site.
2. Use `assets/js/auth.js` only for demo purposes; it does not provide secure authentication.
3. Read the article files in `articles/` to see the educational content.

## Notes

- The site is intended for awareness and educational use.
- The admin authentication is client-side only and should not be used in production.
- For a production project, move authentication and content management to a backend service.
