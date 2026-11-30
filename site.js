// Shared by every page: language switch (EN / UK) and the dropping logo letters.
{
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem("undupped-lang"); } catch (e) {}
  const guess = (navigator.language || "en").toLowerCase().startsWith("uk") ? "uk" : "en";
  const setLang = (l) => {
    root.dataset.lang = l;
    root.lang = l;
    document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.l === l)));
    try { localStorage.setItem("undupped-lang", l); } catch (e) {}
    document.dispatchEvent(new CustomEvent("langchange", { detail: l }));
  };
  document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.l)));
  setLang(saved === "en" || saved === "uk" ? saved : guess);

  // Logo: one span per letter so they drop in, then hop in a wave every few seconds.
  document.querySelectorAll(".logo").forEach((el) => {
    const word = el.textContent.trim();
    el.setAttribute("aria-label", word);
    el.textContent = "";
    [...word].forEach((ch, i) => {
      const s = document.createElement("span");
      s.textContent = ch;
      s.style.setProperty("--i", i);
      s.setAttribute("aria-hidden", "true");
      el.appendChild(s);
    });
  });
}

// A little box that pops up from the bottom, like the app's toasts.
window.pbToast = (text) => {
  document.querySelectorAll(".toast").forEach((t) => t.remove());
  const t = document.createElement("div");
  t.className = "toast";
  t.setAttribute("role", "status");
  t.textContent = text;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2500);
};

// Pastel squares and dots with ink outlines bursting from a point.
window.pbConfetti = (x, y, n = 18) => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#FF6FA5", "#A8D8FF", "#7EDB9C", "#FFE27A", "#C8B3FF", "#FFB38A"];
  for (let i = 0; i < n; i++) {
    const c = document.createElement("i");
    const size = 8 + Math.random() * 8;
    c.className = "confetti";
    c.style.cssText = `left:${x}px;top:${y}px;width:${size}px;height:${size}px;background:${colors[i % colors.length]};border-radius:${i % 2 ? "50%" : "3px"}`;
    document.body.appendChild(c);
    const a = Math.random() * Math.PI * 2, d = 70 + Math.random() * 110;
    c.animate([
      { transform: "translate(-50%,-50%) scale(.4) rotate(0)", opacity: 1 },
      { transform: `translate(${Math.cos(a) * d - 8}px,${Math.sin(a) * d - 60}px) scale(1) rotate(${Math.random() * 400 - 200}deg)`, opacity: 1, offset: .6 },
      { transform: `translate(${Math.cos(a) * d * 1.2}px,${Math.sin(a) * d + 80}px) scale(.8) rotate(${Math.random() * 600}deg)`, opacity: 0 },
    ], { duration: 1100 + Math.random() * 400, easing: "cubic-bezier(.2,.7,.4,1)" }).onfinish = () => c.remove();
  }
};
