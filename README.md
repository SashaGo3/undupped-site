# Undupped website

A static site in the app's Pastel Brutal style: plain HTML, CSS and JavaScript, no build step and no dependencies. It has English and Ukrainian; the EN / УК switch is in the header.

| File | What it is |
|---|---|
| `index.html` | Landing page: hero, the swipeable kitten deck, how it works, screenshots, features, privacy promise, FAQ |
| `privacy.html`, `terms.html`, `support.html` | Built from `src/*.html` by `src/build_pages.py` (shared header and footer) |
| `style.css` | Tokens and every component; follows `design/DESIGN.md` |
| `site.js` | Language switch, the dropping logo letters, toasts and confetti |
| `kittens.js` | The kitten deck: same swipe rules as the app (favorites can't be sent away, unlimited undo) |
| `img/` | App icon and simulator screenshots (sample illustrations instead of real photos) |

## Before publishing

1. The contact address is `oleks.apps.support@icloud.com`. To change it, edit `src/build_pages.py` (`EMAIL`) and the footer of `index.html`, then rebuild the policy pages:
   ```sh
   python3 -I site/src/build_pages.py
   ```
2. When the app is live, replace the "Coming soon" button in `index.html` with the App Store link (Apple's official "Download on the App Store" badge may be used once the app is on the store).
3. Use the page URLs in App Store Connect: Privacy Policy URL = `/privacy.html`, Support URL = `/support.html`.

## Preview locally

```sh
python3 -m http.server -d site 8080
```

Then open http://127.0.0.1:8080.

## Hosting

Any static host works: GitHub Pages, Netlify or Cloudflare Pages. Upload the folder as it is (`src/` and this README can stay; they are not linked).
