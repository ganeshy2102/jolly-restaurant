# Jolly Bar & Restaurant — Website Guide

This folder contains the website for **Jolly Bar & Restaurant** (Kotha Kaluva – Pallipadu Road, Kottha Kaluva, Radhakrishnan Colony, Sarvepalli, Pallipadu, Andhra Pradesh, India – 524002).

It is built with plain **HTML5, CSS3, and Vanilla JavaScript** for fast loading and free static hosting.

---

## 1. How to Run the Website Locally

1. Open **PowerShell** (Windows) or **Terminal** (Mac/Linux) inside the `jolly-restaurant` folder.
2. Run:
   ```bash
   python -m http.server 8091
   ```
3. Open your browser and go to: `http://localhost:8091`
4. Keep the terminal window open while viewing the site. Press `Ctrl + C` when finished.

---

## 2. Folder Structure

| File / Folder | Purpose |
| --- | --- |
| `index.html` | Page structure, SEO metadata, structured data, and layout sections. |
| `css/style.css` | Black & gold design system, Bodoni Moda & DM Sans fonts, dark/light themes, and animations. |
| `css/responsive.css` | Layout rules for mobile (`360px`–`390px`), tablet (`768px`), and desktop (`1024px`–`1920px`). |
| `js/business-data.js` | Official address, mobile number (`+91 98662 13736`), Google Maps coordinates, and opening hours. |
| `js/menu-data.js` | Dish names, categories, dietary types (`veg`, `non-veg`, `egg`), exact ₹ prices, and image paths. |
| `js/main.js` | Menu search, dietary/category filters, mobile navigation drawer, and scroll transitions. |
| `assets/images/hero/` | Homepage restaurant interior photograph (`hero-interior.jpg`). |
| `assets/images/menu/` | Individual dish photographs matched by filename. |
| `assets/icons/favicon.svg` | Gold **JOLLY** browser tab icon. |
| `robots.txt` | Search engine crawl permission file. |

---

## 3. How to Edit Food Prices & Add More Dishes

1. Open **`js/menu-data.js`** in Notepad or VS Code.
2. Find the dish inside `MENU_ITEMS` and change its `price` number (for example, `price: 249`).
3. To add a new dish, copy one existing `{ ... }` block, paste it at the end of `MENU_ITEMS` (adding a comma after the previous block), and update `id`, `name`, `category`, `categoryGroup`, `dietary`, `price`, and `quantity` (if any).

---

## 4. How to Change Food or Homepage Photographs

- **Homepage Hero**: Replace `assets/images/hero/hero-interior.jpg` with your chosen interior photograph using the exact same filename.
- **Menu Dishes**: Save dish photos inside `assets/images/menu/` (4:3 landscape `.jpg` or `.webp`) and ensure the filename matches the `image` field in `js/menu-data.js`.

---

## 5. How to Update Contact Info & Opening Hours

1. Open **`js/business-data.js`**.
2. To change the phone number, update `phone` and `telHref` (e.g., `"+91 98662 13736"` and `"tel:+919866213736"`).
3. To publish daily opening hours once confirmed:
   - Fill in `openingHours` with `{ day: "Monday", hours: "11:00 AM – 11:00 PM" }` for each day.
   - Change `hoursConfirmed: false` to `hoursConfirmed: true`.

---

## 6. How to Deploy for Free & Connect a Custom Domain

### Free Static Hosting Options
- **Netlify Drop**: Go to [app.netlify.com/drop](https://app.netlify.com/drop), sign in, and drag the entire `jolly-restaurant` folder onto the page.
- **Cloudflare Pages / GitHub Pages**: Upload the contents of `jolly-restaurant` to a GitHub repository and connect it to Cloudflare Pages or enable **Settings → Pages**.

### Connecting a Custom Domain Later
1. Purchase your domain (such as `jollyrestaurant.in`).
2. Inside your Netlify, Cloudflare Pages, or GitHub Pages dashboard, open **Custom Domains** and enter your domain name.
3. Add the `A` / `CNAME` DNS records shown by your host inside your domain registrar's DNS settings. HTTPS (the padlock icon) activates automatically.
4. Once live on your domain, add `<link rel="canonical" href="https://yourdomain.com/">` inside `index.html` and add a `sitemap.xml` file.
