"""Builds privacy.html, terms.html and support.html from one shared layout.
Run: python3 -I site/src/build_pages.py  (from the repo root). Edit the page bodies in site/src/*.html."""
import pathlib

SITE = pathlib.Path(__file__).resolve().parent.parent
EMAIL = "oleks.apps.support@icloud.com"  # replace before publishing

HEAD = """<!doctype html>
<html lang="en" data-lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="claude:viewport-fit-sides" content="cover">
<title>{title}</title>
<meta name="theme-color" content="#FFF6EE">
<link rel="icon" href="img/icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="nav">
  <div class="wrap">
    <a class="logo" href="index.html">Undupped</a>
    <nav aria-label="Main">
      <a class="opt" href="index.html#play"><span class="en">Try it</span><span class="uk">Спробуйте</span></a>
      <a href="privacy.html"><span class="en">Privacy</span><span class="uk">Приватність</span></a>
      <a href="support.html"><span class="en">Help</span><span class="uk">Допомога</span></a>
      <span class="lang" role="group" aria-label="Language"><button data-l="en" aria-pressed="true">EN</button><button data-l="uk" aria-pressed="false">УК</button></span>
    </nav>
  </div>
</header>
<main class="band doc">
  <svg class="doodle" style="top:4%;right:4%;width:56px" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="#A8D8FF" stroke="#2B2B2B" stroke-width="4"/></svg>
  <svg class="doodle b" style="top:40%;left:1%;width:48px" viewBox="0 0 60 60" aria-hidden="true"><path d="M30 4l7 17 18 2-14 12 4 18-15-10-15 10 4-18L5 23l18-2z" fill="#FFE27A" stroke="#2B2B2B" stroke-width="4" stroke-linejoin="round"/></svg>
  <div class="wrap">
"""

FOOT = """  </div>
</main>
<footer class="band" style="padding-block:28px">
  <div class="wrap">
    <a class="logo" href="index.html" style="font-size:28px">Undupped</a>
    <nav aria-label="Footer">
      <a href="privacy.html"><span class="en">Privacy</span><span class="uk">Приватність</span></a>
      <a href="terms.html"><span class="en">Terms</span><span class="uk">Умови</span></a>
      <a href="support.html"><span class="en">Support</span><span class="uk">Підтримка</span></a>
      <a href="https://buymeacoffee.com/sashago3" rel="noopener">☕ <span class="en">Buy me a coffee</span><span class="uk">Кава для котиків</span></a>
      <span>{email}</span>
    </nav>
    <small>© 2026 Oleksandr K-H. <span class="en">iPhone, iPad and iCloud are trademarks of Apple Inc.</span><span class="uk">iPhone, iPad та iCloud є торговими марками Apple Inc.</span></small>
  </div>
</footer>
<script src="site.js"></script>
</body>
</html>
"""

for name, title in [("privacy", "Undupped Privacy"), ("terms", "Undupped Terms"), ("support", "Undupped Support")]:
    body = (SITE / "src" / f"{name}.html").read_text().replace("{email}", EMAIL)
    (SITE / f"{name}.html").write_text(HEAD.format(title=title) + body + FOOT.format(email=EMAIL))
    print("wrote", name + ".html")
