// The kitten deck: swipe right to keep, left for "bye", up for later, pull down to undo, double-tap to add or remove a favorite.
// Same rules as the app: a swipe only marks, favorites wear a red frame and a heart, undo is unlimited.
{
  const deck = document.getElementById("deck");
  if (deck) {
    const root = document.documentElement;
    const T = {
      en: { kept: "kept", bye: "bye", later: "later", favs: "♥", done: "DONE!", nap: "No kittens were deleted. They are all napping.", again: "Deal again", aria: (n) => `Kitten ${n}. Swipe right to keep, left to say bye, up for later, pull down to undo, double-tap for Favorites.` },
      uk: { kept: "лишити", bye: "бувай", later: "потім", favs: "♥", done: "ГОТОВО!", nap: "Жодного котика не видалено. Ми просто спимо.", again: "Ще раз", aria: (n) => `Котик ${n}. Вправо лишити, вліво бувай, вгору на потім, униз скасувати. Двічі тапни, щоб додати в Улюблене.` },
    };
    const t = () => T[root.dataset.lang === "uk" ? "uk" : "en"];

    const INK = "#2B2B2B";
    // Our cats. Each one looks like itself in every pose.
    const CATS = {
      pusik: { name: "Pusik", uk: "Пусік", fur: "#FFFFFF", eyes: "iris", iris: "#7FC4F5" },
      // Kastus: white and fluffy, a ginger cap down around the eyes with a narrow white blaze, a ginger spot by
      // his pink nose, ginger patches on his back and a ginger tail.
      kastus: { name: "Kastus", uk: "Кастусь", fur: "#FFFFFF", mark: "cap", cap: "deep", body: "spots", patch: "#E8954A", earFill: "#E8954A", tail: "#E8954A", noseSpot: true, fluffy: true, eyes: "iris", iris: "#C8B45A" },
      // Tadeusz: big, very fluffy and white, a ginger cap only over the ears and the top of the head (a wide white
      // face), a big ginger saddle on his back, dark eyes.
      tadeusz: { name: "Tadeusz", uk: "Тадеуш", fur: "#FFFFFF", mark: "cap", cap: "high", body: "saddle", patch: "#EFA552", earFill: "#EFA552", tail: "#EFA552", fat: true, fluffy: true, eyes: "iris", iris: "#5E4A3A" },
      siri: { name: "Siri", uk: "Сірі", fur: "#A99A8C", mark: "stripes", stripe: "#7F7064", eyes: "iris", iris: "#C9D46A", acc: "flower" },
      una: { name: "Una", uk: "Уна", fur: "#9C9AA4", mark: "calico", fold: true, ear: "#85838D", paws: "#FFFFFF", muzzle: "#FFFFFF", eyes: "big", iris: "#E8892E" },
    };
    // The deck: every cat twice, in different poses, each on its own little landscape.
    const CARDS = [
      { cat: "pusik", pose: "sit", sky: ["#DFF3FF", "#F4FBFF"], sun: "#FFE27A", hill: "#7EDB9C" },
      { cat: "kastus", pose: "wave", sky: ["#FFF2C2", "#FFFDF5"], sun: "#FF6FA5", hill: "#A6E8B4" },
      { cat: "una", pose: "loaf", fav: true, sky: ["#FFD6E7", "#FFF6EE"], sun: "#FFE27A", hill: "#F4C27A" },
      { cat: "tadeusz", pose: "sit", sky: ["#E8FFE0", "#FFFDF5"], sun: "#FF8F86", hill: "#A8D8FF" },
      { cat: "siri", pose: "sleep", sky: ["#2E3A6B", "#8E7CC3"], sun: "#FFF2C2", hill: "#6C5B9E", night: true },
      { cat: "pusik", pose: "loaf", sky: ["#EEE6FF", "#FFF6EE"], sun: "#FFB38A", hill: "#C8B3FF" },
      { cat: "kastus", pose: "sleep", sky: ["#FFE6D6", "#FFF2C2"], sun: "#A8D8FF", hill: "#7EDB9C" },
      { cat: "tadeusz", pose: "loaf", fav: true, sky: ["#DFF3FF", "#FFF6EE"], sun: "#FF6FA5", hill: "#FFE27A" },
      { cat: "siri", pose: "wave", sky: ["#FFE6D6", "#FFF6EE"], sun: "#C8B3FF", hill: "#A6E8B4" },
      { cat: "una", pose: "sit", sky: ["#E8FFE0", "#FFF6EE"], sun: "#FFB38A", hill: "#FF8FB8" },
    ];
    const fresh = () => CARDS.map((card) => ({ ...CATS[card.cat], ...card }));

    // A soft scalloped outline for fluffy fur.
    const fluff = (cx, cy, rx, ry, n = 18, a = 0.09) => {
      const pt = (t, k = 1) => [cx + Math.cos(t) * rx * k, cy + Math.sin(t) * ry * k];
      let d = `M${pt(0).join(" ")}`;
      for (let i = 0; i < n; i++) {
        const t0 = (i / n) * Math.PI * 2, t1 = ((i + 1) / n) * Math.PI * 2;
        d += `Q${pt((t0 + t1) / 2, 1 + a).join(" ")} ${pt(t1).join(" ")}`;
      }
      return d + "Z";
    };
    const blob = (c, cx, cy, rx, ry, fill, extra = "") => c.fluffy
      ? `<path d="${fluff(cx, cy, rx, ry)}" fill="${fill}" stroke="${INK}" stroke-width="5" stroke-linejoin="round" ${extra}/>`
      : `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${INK}" stroke-width="5" ${extra}/>`;
    // A thick limb or tail: an ink stroke with the fur stroke on top.
    const limb = (d, fur, w = 20) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 10}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${fur}" stroke-width="${w}" stroke-linecap="round"/>`;

    // The head, drawn around (150,195), then placed with x, y, scale and tilt.
    const head = (c, k, x = 150, y = 195, s = 1, r = 0, sleeping = false) => {
      const hrx = c.fat ? 96 : 88, hry = c.fat ? 80 : 76;
      const iris = (cx) => c.eyes === "big"
        ? `<circle cx="${cx}" cy="198" r="20" fill="${c.iris}" stroke="${INK}" stroke-width="4"/><circle cx="${cx}" cy="199" r="12" fill="${INK}"/><circle cx="${cx + 6}" cy="191" r="5.5" fill="#fff"/><circle cx="${cx - 6}" cy="205" r="2.5" fill="#fff"/>`
        : `<circle cx="${cx}" cy="196" r="15" fill="${c.iris}" stroke="${INK}" stroke-width="4"/><circle cx="${cx}" cy="197" r="8" fill="${INK}"/><circle cx="${cx + 5}" cy="190" r="4.5" fill="#fff"/>`;
      const eyes = sleeping || c.eyes === "sleepy"
        ? `<path d="M103 196q15 12 30 0M167 196q15 12 30 0" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`
        : c.eyes === "happy" ? `<path d="M103 200q15-18 30 0M167 200q15-18 30 0" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`
        : iris(118) + iris(182);
      const ears = c.fold ? "" : `<path d="M76 175l14-82 52 50zM224 175l-14-82-52 50z" fill="${c.earFill || c.fur}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M94 160l6-42 26 25zM206 160l-6-42-26 25z" fill="#FFD6E7"/>`;
      const fold = c.fold ? `<path d="M90 140C96 112 126 104 142 122C128 130 110 140 96 152Z" fill="${c.ear}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M210 140C204 112 174 104 158 122C172 130 190 140 204 152Z" fill="${c.ear}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` : "";
      const marks = {
        stripes: `<path d="M150 122v24M126 127l7 19M174 127l-7 19" stroke="${c.stripe}" stroke-width="8" stroke-linecap="round"/>`,
        patches: `<g clip-path="url(#h${k})"><ellipse cx="150" cy="118" rx="112" ry="56" fill="${c.patch}"/><ellipse cx="98" cy="176" rx="42" ry="40" fill="${c.patch}"/></g>`,
        cap: c.cap === "deep"
          ? `<g clip-path="url(#h${k})"><ellipse cx="150" cy="146" rx="118" ry="58" fill="${c.patch}"/><ellipse cx="98" cy="186" rx="34" ry="20" fill="${c.patch}"/><ellipse cx="202" cy="186" rx="34" ry="20" fill="${c.patch}"/><path d="M150 128C142 154 134 180 126 212h48c-8-32-16-58-24-84z" fill="${c.fur}"/></g>`
          : `<g clip-path="url(#h${k})"><ellipse cx="150" cy="118" rx="120" ry="50" fill="${c.patch}"/><ellipse cx="84" cy="160" rx="30" ry="30" fill="${c.patch}"/><ellipse cx="216" cy="160" rx="30" ry="30" fill="${c.patch}"/><path d="M150 128C132 150 112 164 100 178h100c-12-14-32-28-50-50z" fill="${c.fur}"/></g>`,
        calico: `<g clip-path="url(#h${k})"><ellipse cx="150" cy="128" rx="100" ry="58" fill="${c.ear}"/><ellipse cx="114" cy="182" rx="40" ry="36" fill="#F2A65E"/><ellipse cx="196" cy="168" rx="26" ry="22" fill="${c.ear}"/></g>`,
      }[c.mark] || "";
      const muzzle = c.muzzle ? `<g clip-path="url(#h${k})"><ellipse cx="150" cy="238" rx="48" ry="34" fill="${c.muzzle}"/>${c.mark === "calico" || c.blaze ? `<path d="M150 150q-10 40 0 70q10-30 0-70z" fill="#fff"/>` : ""}${c.chest ? `<ellipse cx="150" cy="256" rx="70" ry="30" fill="${c.muzzle}"/>` : ""}</g>` : "";
      const acc = c.acc === "flower" ? `<g transform="translate(206 122)">${[0, 72, 144, 216, 288].map((a) => `<ellipse rx="8" ry="12" cy="-11" transform="rotate(${a})" fill="#FFD6E7" stroke="${INK}" stroke-width="3"/>`).join("")}<circle r="7" fill="#FFE27A" stroke="${INK}" stroke-width="3"/></g>` : "";
      return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-150 -195)">
        <clipPath id="h${k}"><ellipse cx="150" cy="195" rx="${hrx}" ry="${hry}"/></clipPath>
        ${ears}
        ${c.fluffy ? `<path d="${fluff(150, 195, hrx, hry, 22, 0.08)}" fill="${c.fur}"/>` : `<ellipse cx="150" cy="195" rx="${hrx}" ry="${hry}" fill="${c.fur}"/>`}
        ${marks}${muzzle}
        ${c.fluffy ? `<path d="${fluff(150, 195, hrx, hry, 22, 0.08)}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` : `<ellipse cx="150" cy="195" rx="${hrx}" ry="${hry}" fill="none" stroke="${INK}" stroke-width="5"/>`}
        ${fold}${eyes}
        <ellipse cx="${150 - hrx + 50}" cy="226" rx="15" ry="9" fill="#FF6FA5" opacity=".5"/><ellipse cx="${150 + hrx - 50}" cy="226" rx="15" ry="9" fill="#FF6FA5" opacity=".5"/>
        ${c.noseSpot ? `<ellipse cx="133" cy="217" rx="9" ry="6.5" fill="${c.patch}" transform="rotate(-20 133 217)"/>` : ""}
        <path d="M142 214h16l-8 9z" fill="#FF8FB8" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M150 223v5M136 228q7 9 14 0q7 9 14 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <path d="M${150 - hrx + 2} 214l-40-7M${150 - hrx + 2} 225l-42 4M${150 + hrx - 2} 214l40-7M${150 + hrx - 2} 225l42 4" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        ${acc}
      </g>`;
    };

    // Fur markings on a body, clipped to it.
    const bodyMarks = (c, k, cx, cy, rx, ry) => {
      const clip = `<clipPath id="b${k}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>`;
      const chest = c.chest ? `<g clip-path="url(#b${k})"><ellipse cx="${cx - rx * 0.12}" cy="${cy + ry * 0.35}" rx="${rx * 0.55}" ry="${ry * 0.75}" fill="#fff"/></g>` : "";
      if (c.mark === "stripes") return clip + chest + `<g clip-path="url(#b${k})" stroke="${c.stripe}" stroke-width="9" stroke-linecap="round" fill="none"><path d="M${cx - rx * 0.7} ${cy - ry * 0.5}q16 10 14 34M${cx + rx * 0.7} ${cy - ry * 0.5}q-16 10-14 34M${cx + rx * 0.45} ${cy - ry * 0.85}q-10 14-6 32"/></g>`;
      if (c.mark === "patches") return clip + `<g clip-path="url(#b${k})"><ellipse cx="${cx + rx * 0.35}" cy="${cy - ry * 0.6}" rx="${rx * 0.75}" ry="${ry * 0.55}" fill="${c.patch}"/><ellipse cx="${cx + rx * 0.85}" cy="${cy + ry * 0.1}" rx="${rx * 0.35}" ry="${ry * 0.5}" fill="${c.patch}"/></g>`;
      if (c.mark === "cap" && c.body === "saddle") return clip + `<g clip-path="url(#b${k})"><ellipse cx="${cx + rx * 0.3}" cy="${cy - ry * 0.55}" rx="${rx * 0.9}" ry="${ry * 0.62}" fill="${c.patch}"/></g>`;
      if (c.mark === "cap") return clip + `<g clip-path="url(#b${k})"><ellipse cx="${cx + rx * 0.55}" cy="${cy - ry * 0.55}" rx="${rx * 0.42}" ry="${ry * 0.42}" fill="${c.patch}"/><ellipse cx="${cx - rx * 0.05}" cy="${cy - ry * 0.8}" rx="${rx * 0.3}" ry="${ry * 0.3}" fill="${c.patch}"/><ellipse cx="${cx + rx * 0.9}" cy="${cy + ry * 0.25}" rx="${rx * 0.22}" ry="${ry * 0.3}" fill="${c.patch}"/></g>`;
      if (c.mark === "calico") return clip + `<g clip-path="url(#b${k})"><ellipse cx="${cx + rx * 0.5}" cy="${cy - ry * 0.3}" rx="${rx * 0.45}" ry="${ry * 0.45}" fill="#F2A65E"/><ellipse cx="${cx - rx * 0.1}" cy="${cy + ry * 0.35}" rx="${rx * 0.5}" ry="${ry * 0.6}" fill="#fff"/></g>`;
      return c.chest ? clip + chest : "";
    };
    const outline = (c, cx, cy, rx, ry) => c.fluffy
      ? `<path d="${fluff(cx, cy, rx, ry)}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`
      : `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${INK}" stroke-width="5"/>`;
    const body = (c, k, cx, cy, rx, ry) =>
      (c.fluffy ? `<path d="${fluff(cx, cy, rx, ry)}" fill="${c.fur}"/>` : `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c.fur}"/>`)
      + bodyMarks(c, k, cx, cy, rx, ry) + outline(c, cx, cy, rx, ry);
    const paw = (c, x, y, rx = 24, ry = 15) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c.paws || c.fur}" stroke="${INK}" stroke-width="5"/><path d="M${x - 7} ${y - 4}v7M${x + 7} ${y - 4}v7" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;

    const POSES = {
      sit: (c, k) => {
        const rx = c.fat ? 104 : 80, ry = c.fat ? 80 : 72;
        return limb("M205 345q60-10 50-90", c.tail || c.fur) + body(c, k, 150, 316, rx, ry)
          + paw(c, c.fat ? 112 : 120, 384) + paw(c, c.fat ? 188 : 180, 384) + head(c, k, 150, 192, c.fat ? 1.02 : 1);
      },
      wave: (c, k) => limb("M205 345q60-10 50-90", c.tail || c.fur) + body(c, k, 150, 316, 80, 72) + paw(c, 120, 384)
        + head(c, k, 146, 194, 1, -6)
        + limb("M188 322Q214 300 224 262", c.fur, 22) + `<circle cx="226" cy="250" r="18" fill="${c.paws || c.fur}" stroke="${INK}" stroke-width="5"/><path d="M219 240v6M226 237v7M233 240v6" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
      loaf: (c, k) => limb("M262 300q46-14 30-66", c.tail || c.fur) + body(c, k, 178, 318, c.fat ? 120 : 108, c.fat ? 70 : 62)
        + paw(c, 112, 376, 27, 16) + paw(c, 176, 380, 27, 16) + head(c, k, 138, 250, 0.96),
      sleep: (c, k) => body(c, k, 160, 330, c.fat ? 118 : 106, c.fat ? 68 : 60)
        + limb("M264 338Q256 394 150 390Q100 388 84 370", c.tail || c.fur, 22)
        + head(c, k, 112, 318, 0.74, -14, true)
        + `<g font-family="ui-rounded,Nunito,system-ui" font-weight="900" fill="${INK}"><text x="212" y="252" font-size="34">z</text><text x="238" y="222" font-size="26">z</text><text x="258" y="198" font-size="18">z</text></g>`,
    };

    const catSVG = (c, k) => `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><linearGradient id="s${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.sky[0]}"/><stop offset="1" stop-color="${c.sky[1]}"/></linearGradient></defs>
        <rect width="300" height="400" fill="url(#s${k})"/>
        ${c.night ? `<g fill="#FFF2C2">${[[40, 60], [90, 30], [130, 80], [270, 140], [30, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join("")}</g>` : ""}
        <circle cx="236" cy="70" r="30" fill="${c.sun}" stroke="${INK}" stroke-width="5"/>
        ${c.night ? "" : `<g fill="#fff"><ellipse cx="62" cy="64" rx="38" ry="15"/><ellipse cx="74" cy="52" rx="20" ry="16"/></g>`}
        <ellipse cx="150" cy="470" rx="290" ry="150" fill="${c.hill}" stroke="${INK}" stroke-width="5"/>
        ${POSES[c.pose](c, k)}
      </svg>`;

    const stamp = (kind) => {
      const m = { keep: ["✓", "KEEP"], bye: ["✕", "BYE!"], later: ["◷", "LATER"], undo: ["↺", "UNDO"] }[kind];
      return `<span class="st stamp ${kind}"><i>${m[0]}</i>${m[1]}</span>`;
    };
    const heartSVG = (size, fill = "#FF6FA5") => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.9 4.5 6.6 4.5c2.2 0 3.6 1.2 5.4 3.2 1.8-2 3.2-3.2 5.4-3.2 3.7 0 5.7 3.9 4.2 7.3C19.5 16.4 12 21 12 21z" fill="${fill}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/></svg>`;

    // The store artwork (store/tools/banner.html) draws the same cats from here.
    window.pbKittens = { catSVG, fresh, CATS };

    // State
    let cats = fresh();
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
        ${c.fav ? `<span class="badge">${heartSVG(22, INK)}</span>` : ""}${stamp("keep")}${stamp("bye")}${stamp("later")}${stamp("undo")}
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
    // Pulled down, like the app: the last kitten slides in from the left and UNDO shows. With nothing to undo the
    // card only gives a little.
    let peek = null;
    const downward = (dx, dy) => dy > 0 && Math.abs(dx) < dy * 0.5;
    const pullOf = (dx, dy, w, h) => history.length && downward(dx, dy) && Math.abs(dx) < w * 0.25 ? Math.min(1, Math.max(0, dy / (h * 0.16))) : 0;
    const showPeek = (pull) => {
      if (pull > 0 && !peek) {
        const last = history[history.length - 1];
        peek = cardEl(cats[last.i], last.i);
        peek.classList.add("peek");
        peek.style.zIndex = 20;
        peek.style.transition = "none";
        deck.appendChild(peek);
      }
      if (peek && pull === 0) { dropPeek(true); return; }
      if (peek) {
        peek.style.transform = `translateX(${-125 + 80 * (1 - (1 - pull) * (1 - pull))}%) rotate(${-10 * (1 - pull)}deg)`;
        peek.querySelector(".st.undo").style.opacity = pull;
      }
    };
    const dropPeek = (back) => {
      if (!peek) return;
      const p = peek;
      peek = null;
      if (!back) { p.remove(); return; }
      p.style.transition = "transform .35s cubic-bezier(.3,1.2,.5,1)";
      p.style.transform = "translateX(-130%) rotate(-10deg)";
      setTimeout(() => p.remove(), 380);
    };
    const paint = (el, dx, dy, grab) => {
      const w = el.offsetWidth, h = el.offsetHeight;
      const pull = pullOf(dx, dy, w, h);
      if (dy > 0) dy *= history.length ? 0.6 : 0.25;
      showPeek(pull);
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


    // Records the decision and sends the card flying from where it was let go.
    function commit(status, dx = 0, dy = 0, vx = 0, vy = 0, grab = 1) {
      const el = topCard();
      if (!el) return;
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

    function undo(fromPull = false) {
      const peekAt = peek && peek.style.transform;
      dropPeek(false);
      const last = history.pop();
      if (!last || busy) return;
      counts[last.status]--;
      pos = last.i;
      $("done").hidden = true;
      render();
      const el = topCard();
      const from = fromPull ? (peekAt || "translateX(-60%)")
        : { keep: "translate(120%,-40px) rotate(20deg)", bye: "translate(-120%,-40px) rotate(-20deg)", later: "translate(0,-130%)" }[last.status];
      el.style.transition = "none";
      el.style.transform = from;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        el.style.transition = "transform .5s cubic-bezier(.3,1.3,.4,1)";
        el.style.transform = "none";
      }));
    }

    // Double-tap toggles Favorite, like the app. It is not a decision: the kitten stays on top.
    function favorite() {
      const el = topCard();
      if (!el || busy) return;
      const c = cats[pos];
      if (c.fav) {
        c.fav = false;
        el.classList.remove("fav");
        el.querySelector(".badge")?.remove();
      } else {
        c.fav = true;
        const h = el.querySelector(".heart");
        h.classList.remove("go"); void h.offsetWidth; h.classList.add("go");
        const r = el.getBoundingClientRect();
        pbConfetti(r.left + r.width / 2, r.top + r.height / 2, 22);
        el.classList.add("fav");
        el.insertAdjacentHTML("beforeend", `<span class="badge">${heartSVG(22, INK)}</span>`);
      }
      $("c-fav").textContent = `♥ ${cats.filter((k) => k.fav).length}`;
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
      // Pulled down far enough (or flicked down): the last kitten comes back; the pulled one sinks back into the deck.
      if (!status && history.length && downward(dx, dy) && Math.abs(px) < w * 0.35 && (dy * 0.6 > h * 0.16 || (vy > 0.8 && dy > 30))) { undo(true); return; }
      dropPeek(true);
      if (status) commit(status, dx, dy, vx, vy, d.grab); else springBack(d.el);
    };
    deck.addEventListener("pointerup", end);
    deck.addEventListener("pointercancel", (e) => { if (drag) { const el = drag.el; drag = null; dropPeek(true); springBack(el); } });

    deck.addEventListener("keydown", (e) => {
      const k = { ArrowRight: "keep", ArrowLeft: "bye", ArrowUp: "later" }[e.key];
      if (k) { e.preventDefault(); fling(k); }
      else if (e.key === "z" || e.key === "Backspace" || e.key === "ArrowDown") { e.preventDefault(); undo(); }
      else if (e.key === "f" || e.key === "Enter") { e.preventDefault(); favorite(); }
    });
    $("keep").addEventListener("click", () => fling("keep"));
    $("bye").addEventListener("click", () => fling("bye"));
    $("later").addEventListener("click", () => fling("later"));
    undoBtn.addEventListener("click", () => undo());
    $("again").addEventListener("click", () => {
      cats = fresh();
      pos = 0; history.length = 0; counts.keep = counts.bye = counts.later = 0;
      $("done").hidden = true;
      deck.querySelectorAll(".card").forEach((e) => e.remove());
      render(true);
    });
    document.addEventListener("langchange", () => render());
    render();
  }
}
