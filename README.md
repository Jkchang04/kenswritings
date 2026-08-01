# Testimony Writings

A static personal website for sharing testimony writings. It does not use authentication, a database, or an admin dashboard. New pieces are added by editing the writing data file.

## Files

- `index.html` contains the page structure.
- `styles.css` contains the responsive visual design.
- `data/writings.js` contains the writing archive.
- `scripts/app.js` renders the archive and individual writing pages.
- `assets/hero-writing-desk.png` is the generated hero image used on the home page.

## Add A Writing

Open `data/writings.js` and add another object to `window.TESTIMONY_WRITINGS`:

```js
{
  slug: "a-short-url-safe-title",
  title: "The Published Title",
  date: "2026-08-01",
  readingTime: "4 min read",
  featured: false,
  tags: ["Grace", "Hope"],
  summary: "One sentence that introduces the piece.",
  content: [
    "First paragraph of the testimony.",
    "Second paragraph of the testimony."
  ]
}
```

Use a unique `slug` for each piece. Set `featured: true` on only one piece when you want it highlighted on the home page.

## Preview

Open `index.html` in a browser. The site is fully static and can be hosted on any static hosting service.
