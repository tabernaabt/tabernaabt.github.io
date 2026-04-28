# Taproom Menu App

A static, QR-friendly menu app for a bar or restaurant.

## What it does

- Shows a public menu with category tabs, search, thumbnails, prices, and tap-to-open item details.
- Lets staff edit the bar header, promotion, categories, and menu items directly in the app.
- Supports product image uploads for thumbnails and detail views.
- Saves edits in the browser with `localStorage`.
- Includes JSON import/export so staff can back up or move the menu data.

## Preview locally

Open `index.html` in a browser, or run a local static server from this folder:

```sh
python3 -m http.server 4173
```

Then visit:

```txt
http://localhost:4173
```

## Host online for QR access

Upload these files to any static host:

- `index.html`
- `styles.css`
- `app.js`

Good options include Netlify, Vercel, GitHub Pages, Cloudflare Pages, or your existing website hosting.
Once hosted, generate a QR code that points to the public URL.

## Staff editing note

This version stores edits in the browser that made them. For a production menu where edits from staff should immediately update for every customer device, connect the same interface to a small backend or hosted database such as Supabase, Firebase, Airtable, or a simple CMS API.
