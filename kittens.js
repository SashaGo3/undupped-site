// The kitten deck: swipe right to keep, left for "bye", up for later, double-tap for a favorite.
// Same rules as the app: a swipe only marks, favorites can never be sent away, undo is unlimited.
{
  const deck = document.getElementById("deck");
  if (deck) {
    const root = document.documentElement;
    const T = {
      en: { fav: "♥ Added to Favorites · always kept", refuse: "♥ Favorites are always kept", kept: "kept", bye: "bye", later: "later", favs: "♥", done: "DONE!", nap: "No kittens were deleted. They are all napping.", again: "Deal again", aria: (n) => `Kitten ${n}. Swipe right to keep, left to say bye, up for later, double-tap for Favorites.` },
      uk: { fav: "♥ Додано в Улюблене · завжди лишається", refuse: "♥ Улюблене завжди лишається", kept: "лишити", bye: "бувай", later: "потім", favs: "♥", done: "ГОТОВО!", nap: "Жодного котика не видалено. Вони всі сплять.", again: "Роздати знову", aria: (n) => `Котик ${n}. Вправо — лишити, вліво — бувай, вгору — потім, подвійний тап — в Улюблене.` },
    };
    const t = () => T[root.dataset.lang === "uk" ? "uk" : "en"];

    const INK = "#2B2B2B";
    // Each kitten: fur, markings, eyes, accessory and its own little landscape.
    const CATS = [
      { name: "Mochi", uk: "Мочі", fur: "#FFFFFF", eyes: "open", acc: "bow", sky: ["#DFF3FF", "#F4FBFF"], sun: "#FFE27A", hill: "#7EDB9C" },
      { name: "Pumpkin", uk: "Гарбузик", fur: "#FFB38A", mark: "stripes", stripe: "#E8875A", eyes: "happy", sky: ["#FFF2C2", "#FFFDF5"], sun: "#FF6FA5", hill: "#A6E8B4" },
      { name: "Pixel", uk: "Піксель", fur: "#C9C4D6", mark: "stripes", stripe: "#9C95AE", eyes: "open", acc: "glasses", sky: ["#EEE6FF", "#FFF6EE"], sun: "#FFB38A", hill: "#C8B3FF" },
      { name: "Tofu", uk: "Тофу", fur: "#FFF2C2", eyes: "sleepy", acc: "flower", fav: true, sky: ["#E8FFE0", "#FFFDF5"], sun: "#FF8F86", hill: "#A8D8FF" },
      { name: "Boba", uk: "Боба", fur: "#3A3A3A", dark: true, eyes: "gold", sky: ["#FFD6E7", "#FFF6EE"], sun: "#FFE27A", hill: "#FF8FB8" },
      { name: "Noodle", uk: "Локшинка", fur: "#FFFFFF", mark: "calico", eyes: "open", acc: "hat", sky: ["#FFE6D6", "#FFF2C2"], sun: "#A8D8FF", hill: "#7EDB9C" },
      { name: "Sushi", uk: "Суші", fur: "#4A4A4A", dark: true, mark: "tuxedo", eyes: "happy", fav: true, sky: ["#DFF3FF", "#FFF6EE"], sun: "#FF6FA5", hill: "#FFE27A" },
      { name: "Biscuit", uk: "Бісквіт", fur: "#F4C27A", mark: "stripes", stripe: "#D9A24F", eyes: "open", acc: "bow", sky: ["#FFF2C2", "#FFE6D6"], sun: "#C8B3FF", hill: "#A6E8B4" },
    ];

    const catSVG = (c, k) => {
      const f = c.dark ? "#FFF6EE" : INK; // eyes drawn as lines on a dark face
      const m = c.dark && c.mark !== "tuxedo" ? "#FFF6EE" : INK; // the mouth sits on a white muzzle for a tuxedo
      const eyes = {
        open: `<circle cx="118" cy="195" r="15" fill="${INK}"/><circle cx="182" cy="195" r="15" fill="${INK}"/><circle cx="123" cy="189" r="5" fill="#fff"/><circle cx="187" cy="189" r="5" fill="#fff"/>`,
        gold: `<circle cx="118" cy="195" r="17" fill="#FFE27A" stroke="${INK}" stroke-width="4"/><circle cx="182" cy="195" r="17" fill="#FFE27A" stroke="${INK}" stroke-width="4"/><ellipse cx="118" cy="195" rx="5" ry="11" fill="${INK}"/><ellipse cx="182" cy="195" rx="5" ry="11" fill="${INK}"/>`,
        happy: `<path d="M103 200q15-18 30 0M167 200q15-18 30 0" fill="none" stroke="${f}" stroke-width="6" stroke-linecap="round"/>`,
        sleepy: `<path d="M103 194q15 12 30 0M167 194q15 12 30 0" fill="none" stroke="${f}" stroke-width="6" stroke-linecap="round"/>`,
      }[c.eyes];
      const mark = {
        stripes: `<path d="M150 122v24M126 127l7 19M174 127l-7 19" stroke="${c.stripe}" stroke-width="8" stroke-linecap="round"/>`,
        calico: `<g clip-path="url(#h${k})"><circle cx="100" cy="160" r="42" fill="#FFB38A"/><circle cx="205" cy="222" r="34" fill="#3A3A3A"/><circle cx="196" cy="130" r="18" fill="#FFB38A"/></g>`,
        tuxedo: `<ellipse cx="150" cy="240" rx="46" ry="29" fill="#fff"/>`,
      }[c.mark] || "";
      const acc = {
        bow: `<g transform="rotate(-18 100 128)"><path d="M100 128l-26-14v28zM100 128l26-14v28z" fill="#FF6FA5" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><circle cx="100" cy="128" r="8" fill="#FFD6E7" stroke="${INK}" stroke-width="4"/></g>`,
        glasses: `<circle cx="118" cy="195" r="25" fill="#fff" fill-opacity=".25" stroke="${INK}" stroke-width="5"/><circle cx="182" cy="195" r="25" fill="#fff" fill-opacity=".25" stroke="${INK}" stroke-width="5"/><path d="M143 193q7-6 14 0" fill="none" stroke="${INK}" stroke-width="5"/>`,
        hat: `<path d="M126 128l29-86 27 84z" fill="#FFE27A" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M141 85l25 7M134 106l38 9" stroke="#FF6FA5" stroke-width="6"/><circle cx="155" cy="42" r="10" fill="#FF6FA5" stroke="${INK}" stroke-width="4"/>`,
        flower: `<g transform="translate(206 120)">${[0, 72, 144, 216, 288].map((a) => `<ellipse rx="8" ry="12" cy="-11" transform="rotate(${a})" fill="#FFD6E7" stroke="${INK}" stroke-width="3"/>`).join("")}<circle r="7" fill="#FFE27A" stroke="${INK}" stroke-width="3"/></g>`,
      }[c.acc] || "";
      return `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><linearGradient id="s${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.sky[0]}"/><stop offset="1" stop-color="${c.sky[1]}"/></linearGradient>
        <clipPath id="h${k}"><ellipse cx="150" cy="195" rx="88" ry="76"/></clipPath></defs>
        <rect width="300" height="400" fill="url(#s${k})"/>
        <circle cx="236" cy="70" r="30" fill="${c.sun}" stroke="${INK}" stroke-width="5"/>
        <g fill="#fff"><ellipse cx="62" cy="64" rx="38" ry="15"/><ellipse cx="74" cy="52" rx="20" ry="16"/></g>
        <ellipse cx="150" cy="470" rx="290" ry="150" fill="${c.hill}" stroke="${INK}" stroke-width="5"/>
        <path d="M205 345q60-10 50-90" fill="none" stroke="${INK}" stroke-width="30" stroke-linecap="round"/>
        <path d="M205 345q60-10 50-90" fill="none" stroke="${c.fur}" stroke-width="20" stroke-linecap="round"/>
        <ellipse cx="150" cy="318" rx="80" ry="72" fill="${c.fur}" stroke="${INK}" stroke-width="5"/>
        ${c.mark === "tuxedo" ? `<ellipse cx="150" cy="330" rx="40" ry="50" fill="#fff"/>` : ""}
        <ellipse cx="120" cy="382" rx="24" ry="15" fill="${c.fur}" stroke="${INK}" stroke-width="5"/>
        <ellipse cx="180" cy="382" rx="24" ry="15" fill="${c.fur}" stroke="${INK}" stroke-width="5"/>
        <path d="M76 175l14-82 52 50zM224 175l-14-82-52 50z" fill="${c.fur}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M94 160l6-42 26 25zM206 160l-6-42-26 25z" fill="#FFD6E7"/>
        <ellipse cx="150" cy="195" rx="88" ry="76" fill="${c.fur}"/>
        ${mark}
        <ellipse cx="150" cy="195" rx="88" ry="76" fill="none" stroke="${INK}" stroke-width="5"/>
        ${eyes}
        <ellipse cx="100" cy="224" rx="15" ry="9" fill="#FF6FA5" opacity=".5"/><ellipse cx="200" cy="224" rx="15" ry="9" fill="#FF6FA5" opacity=".5"/>
        <path d="M142 213h16l-8 9z" fill="#FF8FB8" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M150 222v5M136 227q7 9 14 0q7 9 14 0" fill="none" stroke="${m}" stroke-width="4" stroke-linecap="round"/>
        <path d="M86 214l-40-7M86 225l-42 4M214 214l40-7M214 225l42 4" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        ${acc}
      </svg>`;
    };

    const stamp = (kind) => {
      const m = { keep: ["✓", "KEEP"], bye: ["✕", "BYE!"], later: ["◷", "LATER"] }[kind];
      return `<span class="st stamp ${kind}"><i>${m[0]}</i>${m[1]}</span>`;
    };
    const heartSVG = (size, fill = "#FF6FA5") => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.9 4.5 6.6 4.5c2.2 0 3.6 1.2 5.4 3.2 1.8-2 3.2-3.2 5.4-3.2 3.7 0 5.7 3.9 4.2 7.3C19.5 16.4 12 21 12 21z" fill="${fill}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/></svg>`;

    // State
    let cats = CATS.map((c) => ({ ...c }));
    let pos = 0;
    const history = [];
    const counts = { keep: 0, bye: 0, later: 0 };
    let busy = false;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const $ = (id) => document.getElementById(id);
    const tube = $("tube"), frac = $("frac"), live = $("live");
    const undoBtn = $("undo");

    const cardEl = (c, i) => {
      const el = document.createElement("div");
      el.className = "card" + (c.fav ? " fav" : "");
      el.dataset.i = i;
      el.innerHTML = `<div class="pic">${catSVG(c, i)}</div><span class="tag">${root.dataset.lang === "uk" ? c.uk : c.name}</span>
        ${c.fav ? `<span class="badge">${heartSVG(22, INK)}</span>` : ""}${stamp("keep")}${stamp("bye")}${stamp("later")}
        <div class="heart">${heartSVG(110)}</div>`;
      return el;
    };
    const backTransform = (d, r = 0) => d === 0 ? "none" : `translateY(${(1 - r) * 12 * d}px) rotate(${(d === 1 ? -4 : 4) * (1 - r)}deg) scale(${1 - (0.05 * d) * (1 - r)})`;

    function render(arrive = false) {
      deck.querySelectorAll(".card:not(.flying)").forEach((e) => e.remove());
      for (let d = 2; d >= 0; d--) {
        const i = pos + d;
        if (i >= cats.length) continue;
        const el = cardEl(cats[i], i);
        el.style.zIndex = 10 - d;
        el.style.transform = backTransform(arrive && d === 0 ? 1 : d);
        deck.appendChild(el);
        if (arrive && d === 0) requestAnimationFrame(() => requestAnimationFrame(() => {
          el.style.transition = "transform .45s cubic-bezier(.3,1.4,.5,1)";
          el.style.transform = "none";
        }));
      }
      const top = deck.querySelector(`.card[data-i="${pos}"]`);
      deck.setAttribute("aria-label", top ? t().aria(root.dataset.lang === "uk" ? cats[pos].uk : cats[pos].name) : t().done);
      tube.style.width = (pos / cats.length) * 100 + "%";
      frac.textContent = `${pos} / ${cats.length}`;
      $("c-keep").textContent = `${counts.keep} ${t().kept}`;
      $("c-bye").textContent = `${counts.bye} ${t().bye}`;
      $("c-later").textContent = `${counts.later} ${t().later}`;
      $("c-fav").textContent = `♥ ${cats.filter((c) => c.fav).length}`;
      undoBtn.disabled = history.length === 0;
      const done = $("done");
      if (pos >= cats.length && !deck.querySelector(".flying")) showDone(); else if (pos < cats.length) done.hidden = true;
    }

    function showDone() {
      const done = $("done");
      if (!done.hidden) return;
      done.hidden = false;
      done.querySelector(".big").textContent = t().done;
      done.querySelector("p").textContent = t().nap;
      done.querySelector("button").textContent = t().again;
      const r = deck.getBoundingClientRect();
      pbConfetti(r.left + r.width / 2, r.top + r.height / 3, 30);
    }

    const topCard = () => deck.querySelector(`.card[data-i="${pos}"]:not(.flying)`);
    // Only the strongest direction shows its stamp, like the app.
    const level = (dx, dy, w, h) => {
      const l = {
        keep: Math.min(1, Math.max(0, dx / (w * 0.35))),
        bye: Math.min(1, Math.max(0, -dx / (w * 0.35))),
        later: Math.abs(dx) < w * 0.2 ? Math.min(1, Math.max(0, -dy / (h * 0.28))) : 0,
      };
      const top = Math.max(l.keep, l.bye, l.later);
      const win = l.later === top ? "later" : l.keep === top ? "keep" : "bye";
      for (const k in l) if (k !== win) l[k] = 0;
      return l;
    };
    const paint = (el, dx, dy, grab) => {
      const w = el.offsetWidth, h = el.offsetHeight;
      const l = level(dx, dy, w, h);
      const p = Math.min(1, Math.hypot(dx, dy) / (w * 0.35));
      el.style.transform = `translate(${dx}px,${dy}px) rotate(${(dx / w) * 12 * grab}deg) scale(${1 - 0.06 * p})`;
      el.querySelector(".st.keep").style.opacity = l.keep;
      el.querySelector(".st.bye").style.opacity = l.bye;
      el.querySelector(".st.later").style.opacity = l.later;
      const next = deck.querySelector(`.card[data-i="${pos + 1}"]`);
      if (next) { next.style.transition = "none"; next.style.transform = backTransform(1, p); }
      return l;
    };

    function springBack(el) {
      el.style.transition = "transform .5s cubic-bezier(.3,1.5,.5,1)";
      el.querySelectorAll(".st").forEach((s) => { s.style.transition = "opacity .25s"; s.style.opacity = 0; });
      el.style.transform = "none";
      const next = deck.querySelector(`.card[data-i="${pos + 1}"]`);
      if (next) { next.style.transition = "transform .5s cubic-bezier(.3,1.3,.4,1)"; next.style.transform = backTransform(1); }
    }

    function refuse(el) {
      if (el) springBack(el);
      const b = $("bye");
      b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake");
      pbToast(t().refuse);
    }

    // Records the decision and sends the card flying from where it was let go.
    function commit(status, dx = 0, dy = 0, vx = 0, vy = 0, grab = 1) {
      const el = topCard();
      if (!el) return;
      if (status === "bye" && cats[pos].fav) return refuse(el);
      el.classList.add("flying");
      el.style.pointerEvents = "none";
      const w = el.offsetWidth, out = Math.max(innerWidth, 800) * 1.1;
      let tx, ty, rot = (dx / w) * 12 * grab;
      if (status === "later") { tx = dx + vx * 150; ty = -out; }
      else { const dir = status === "keep" ? 1 : -1; tx = dir * out; ty = dy + Math.max(-300, Math.min(300, vy * 250)); rot += dir * 22; }
      el.querySelectorAll(".st").forEach((s) => (s.style.opacity = 0));
      el.querySelector(`.st.${status}`).style.opacity = 1;
      el.style.transition = reduce ? "opacity .2s" : "transform .6s cubic-bezier(.2,.7,.3,1), opacity .6s";
      requestAnimationFrame(() => { el.style.transform = `translate(${tx}px,${ty}px) rotate(${rot}deg) scale(.92)`; el.style.opacity = reduce ? 0 : 1; });
      setTimeout(() => { el.remove(); if (pos >= cats.length) showDone(); }, 620);
      history.push({ i: pos, status });
      counts[status]++;
      live.textContent = `${root.dataset.lang === "uk" ? cats[pos].uk : cats[pos].name}: ${t()[status === "keep" ? "kept" : status]}`;
      pos++;
      render(true);
      if (status === "keep") { const r = $("keep").getBoundingClientRect(); pbConfetti(r.left + r.width / 2, r.top + r.height / 2, 14); }
      if (status === "bye") { const b = $("bye"); b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); }
    }

    function fling(status) {
      if (busy || pos >= cats.length) return;
      const v = { keep: [2.4, -0.4], bye: [-2.4, -0.4], later: [0, -2.4] }[status];
      commit(status, 0, 0, v[0], v[1]);
    }

    function undo() {
      const last = history.pop();
      if (!last || busy) return;
      counts[last.status]--;
      if (last.fav) cats[last.i].fav = false;
      pos = last.i;
      $("done").hidden = true;
      render();
      const el = topCard();
      const from = { keep: "translate(120%,-40px) rotate(20deg)", bye: "translate(-120%,-40px) rotate(-20deg)", later: "translate(0,-130%)" }[last.status];
      el.style.transition = "none";
      el.style.transform = from;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        el.style.transition = "transform .5s cubic-bezier(.3,1.3,.4,1)";
        el.style.transform = "none";
      }));
    }

    // Double-tap: a heart pops, confetti, the kitten joins Favorites and is kept.
    function favorite() {
      const el = topCard();
      if (!el || busy) return;
      busy = true;
      const c = cats[pos];
      const was = c.fav;
      const h = el.querySelector(".heart");
      h.classList.remove("go"); void h.offsetWidth; h.classList.add("go");
      const r = el.getBoundingClientRect();
      pbConfetti(r.left + r.width / 2, r.top + r.height / 2, 22);
      if (!was) {
        c.fav = true;
        el.classList.add("fav");
        el.insertAdjacentHTML("beforeend", `<span class="badge">${heartSVG(22, INK)}</span>`);
      }
      setTimeout(() => {
        busy = false;
        commit("keep", 0, 0, 2.4, -0.4);
        history[history.length - 1].fav = !was;
        if (!was) pbToast(t().fav);
      }, 420);
    }

    // Pointer drag on the whole deck, like the app (start a swipe anywhere around the card).
    let drag = null, lastTap = 0;
    deck.addEventListener("pointerdown", (e) => {
      const el = topCard();
      if (!el || busy || e.button > 0) return;
      const r = el.getBoundingClientRect();
      drag = { el, x: e.clientX, y: e.clientY, t: performance.now(), grab: e.clientY > r.top + r.height * 0.6 ? -1 : 1, samples: [], moved: false };
      el.style.transition = "none";
      deck.setPointerCapture(e.pointerId);
    });
    deck.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) < 5) return;
      drag.moved = true;
      drag.samples.push({ x: e.clientX, y: e.clientY, t: performance.now() });
      if (drag.samples.length > 6) drag.samples.shift();
      paint(drag.el, dx, dy, drag.grab);
    });
    const end = (e) => {
      if (!drag) return;
      const d = drag;
      drag = null;
      const dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (!d.moved) {
        const now = performance.now();
        if (now - lastTap < 320) { lastTap = 0; favorite(); } else lastTap = now;
        return;
      }
      const s = d.samples, a = s[0], b = s[s.length - 1];
      const dt = b && a && b.t > a.t ? b.t - a.t : 1;
      const vx = a ? (b.x - a.x) / dt : 0, vy = a ? (b.y - a.y) / dt : 0; // px per ms
      const w = d.el.offsetWidth, h = d.el.offsetHeight;
      const px = dx + vx * 200, py = dy + vy * 200;
      let status = null;
      if (px > w * 0.35 || (vx > 0.8 && dx > 0)) status = "keep";
      else if (px < -w * 0.35 || (vx < -0.8 && dx < 0)) status = "bye";
      else if ((py < -h * 0.28 || vy < -0.8) && Math.abs(px) < w * 0.35) status = "later";
      if (status === "bye" && cats[pos].fav) return refuse(d.el);
      if (status) commit(status, dx, dy, vx, vy, d.grab); else springBack(d.el);
    };
    deck.addEventListener("pointerup", end);
    deck.addEventListener("pointercancel", (e) => { if (drag) { const el = drag.el; drag = null; springBack(el); } });

    deck.addEventListener("keydown", (e) => {
      const k = { ArrowRight: "keep", ArrowLeft: "bye", ArrowUp: "later" }[e.key];
      if (k) { e.preventDefault(); fling(k); }
      else if (e.key === "z" || e.key === "Backspace") { e.preventDefault(); undo(); }
      else if (e.key === "f" || e.key === "Enter") { e.preventDefault(); favorite(); }
    });
    $("keep").addEventListener("click", () => fling("keep"));
    $("bye").addEventListener("click", () => fling("bye"));
    $("later").addEventListener("click", () => fling("later"));
    undoBtn.addEventListener("click", undo);
    $("again").addEventListener("click", () => {
      cats = CATS.map((c) => ({ ...c }));
      pos = 0; history.length = 0; counts.keep = counts.bye = counts.later = 0;
      $("done").hidden = true;
      deck.querySelectorAll(".card").forEach((e) => e.remove());
      render(true);
    });
    document.addEventListener("langchange", () => render());
    render();
  }
}
