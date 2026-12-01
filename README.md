# Undupped website

The website of **Undupped**, a sweet swipe-to-sort photo app for iPhone and iPad.
Live at **https://sashago3.github.io/undupped-site/**
On the App Store: **https://apps.apple.com/app/id6840747293**

<p>
  <img src="img/deck.png" width="200" alt="The swipe deck">
  <img src="img/fav.png" width="200" alt="A favorite card with a red frame and a heart">
  <img src="img/done.png" width="200" alt="The DONE! sheet before deleting">
</p>

Undupped deals your photo library as cards, one month at a time: swipe right to keep, left to mark for deleting, up to save for later. Nothing is deleted until you check and confirm, favorites wear a red frame and a heart (double-tap to add or remove one), and your photos never leave Apple's Photos library.

## What's here

| Page | |
|---|---|
| [`index.html`](index.html) | Landing page, with a deck of our five cats (Pusik, Kastus, Tadeusz, Siri and Una) you can swipe just like the app |
| [`privacy.html`](privacy.html) | Privacy Policy: the app collects no data |
| [`terms.html`](terms.html) | Terms of Use |
| [`support.html`](support.html) | Help and contact |

Everything is in English and Ukrainian (the EN / УК switch in the header). It is plain HTML, CSS and JavaScript in the app's Pastel Brutal style, with no build step, no trackers and no third-party scripts (only the Nunito font from Google Fonts).

## Files

| File | What it is |
|---|---|
| `style.css` | Colors, type and every component |
| `site.js` | Language switch, the dropping logo letters, toasts and confetti |
| `kittens.js` | The cat deck: the same swipe rules as the app (favorites can't be sent away, unlimited undo) |
| `src/` | Page bodies for the policies; `src/build_pages.py` wraps them in the shared header and footer |
| `img/` | App icon and screenshots (sample illustrations instead of real photos) |

To preview: `python3 -m http.server 8080` in this folder, then open http://127.0.0.1:8080.

## Contact and support

- Questions: **oleks.apps.support@icloud.com**
- Like Undupped? [Buy the cats a coffee ☕](https://buymeacoffee.com/sashago3)

© 2026 Oleksandr Kytsiuk-Horbunov. iPhone, iPad and iCloud are trademarks of Apple Inc.
