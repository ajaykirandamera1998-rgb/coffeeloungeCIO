// "ALL" VIEW: every stall in one scroll. Each stall is a layer that slides up and covers the one before it.
// At the top of each layer a round plate is cut into slices (one per photo dish); scrolling turns the plate and
// the slice at the pointer shows its name + price. Needs no extra data: it uses the dishes already in MENU.
const LAYER_BG = ["#BFE3F7", "#FFD3E1", "#C9F1E0", "#FFF0B8"];          // pale sky, pink, mint, butter
const ENABLE_PLATE = false;                                   // the spinning pizza plate is paused for now (set true to bring it back)
let wheels = [], layers = [];

function openAll() {
  wipe(() => {
    $("stalls").hidden = true; $("app").hidden = false; scrollTo(0, 0);
    if (typeof killHero === "function") killHero();
    $("app").classList.add("allmode");
    $("app").style.setProperty("--bg", "#FFF3DC"); $("app").style.setProperty("--accent", "#FFCB2E");
    $("tableTag").textContent = tableNo ? "Table " + tableNo : "";
    curStall = CONFIG.stalls.find(s => s.ready) || curStall;
    showStallBar({ id: "all" }); buildAll();
  });
}
function leaveAll() { $("app").classList.remove("allmode"); wheels = []; layers = []; }

function wedge(i, n) {                                   // the clip polygon for slice i (centre of the slice points to the top)
  const st = 360 / n, a0 = (i - .5) * st, pts = ["50% 50%"];
  for (let k = 0; k <= 8; k++) { const a = (a0 + st * k / 8) * Math.PI / 180; pts.push(`${(50 + 75 * Math.sin(a)).toFixed(1)}% ${(50 - 75 * Math.cos(a)).toFixed(1)}%`); }
  return `polygon(${pts.join(",")})`;
}
function plateHTML(list) {
  const n = list.length, st = 360 / n;
  const slices = list.map((d, i) => `<i class="wedge" style="background-image:url(images/${d.hero}.webp);clip-path:${wedge(i, n)}"></i>`).join("");
  const spokes = list.map((d, i) => { const a = (i + .5) * st * Math.PI / 180; return `<line x1="0" y1="0" x2="${(50 * Math.sin(a)).toFixed(2)}" y2="${(-50 * Math.cos(a)).toFixed(2)}"/>`; }).join("");
  return `<div class="wheel"><div class="plate">${slices}<svg viewBox="-50 -50 100 100">${spokes}</svg></div><div class="rim"></div><div class="wpin"></div></div>`;
}
function dishRow(d) {
  return `<article class="arow ${d.avail === false ? "sold" : ""}"><div class="ico" data-id="${d.id}">${ico(d)}</div>
    <div class="mm"><h4><i class="vd ${d.veg ? "veg" : "non"}"></i>${esc(d.name)}</h4><p>${esc(d.desc || "")}</p></div>
    <b class="pr">${rupee(d.price)}</b>
    <button class="add" data-add="${d.id}" aria-label="Add ${esc(d.name)}" ${d.avail === false ? "disabled" : ""}>${d.avail === false ? "×" : "+"}</button></article>`;
}
function buildAll() {
  wheels = []; layers = [];
  const ready = CONFIG.stalls.filter(s => s.ready);
  $("allview").innerHTML = ready.map((s, k) => {
    const dishes = MENU.filter(d => d.stall === s.id), pics = dishes.filter(d => d.hero);
    const scene = ENABLE_PLATE && pics.length >= 3 ? `
      <div class="wscene" data-n="${pics.length}" style="height:calc(${(pics.length - 1) * 80}vh + 100vh)">
        <div class="wstick">${plateHTML(pics)}
          <div class="wcard"><small>${esc(s.name)} · swipe up to spin</small><h3></h3><div class="wprice"><b></b><button class="add" data-wadd>+</button></div>
            <div class="dots">${pics.map(() => "<i></i>").join("")}</div></div></div></div>` : "";
    const cats = [...new Set(dishes.map(d => d.cat))];
    const body = cats.map(c => `<h5 class="acat">${esc(c)}</h5>` + dishes.filter(d => d.cat === c).map(dishRow).join("")).join("");
    return `<section class="layer" style="--lc:${LAYER_BG[k % 4]};z-index:${k + 1}" data-stall="${s.id}">
      <div class="rib"><b>${esc(s.name)}</b><div class="rib2">${sico(s)} ${esc(s.sub)} · ${dishes.length} dishes</div></div>
      ${scene}<div class="abody">${body}</div></section>`;
  }).join("");
  layers = [...document.querySelectorAll(".layer")];
  document.querySelectorAll(".wscene").forEach(el => {
    const st = ready.find(s => s.id === el.closest(".layer").dataset.stall);
    wheels.push({ el, plate: el.querySelector(".plate"), n: +el.dataset.n, list: MENU.filter(d => d.stall === st.id && d.hero), card: el.querySelector(".wcard"), active: -1 });
  });
  sizeLayers(); onScroll();
}
// a layer taller than the screen sticks once its bottom reaches the bottom of the screen, so the next layer slides over it
function sizeLayers() { layers.forEach(l => { l.style.top = Math.min(0, innerHeight - l.offsetHeight) + "px"; }); }
const ease = x => x * x * (3 - 2 * x);
let ticking = false;
function onScroll() {
  if (!$("app").classList.contains("allmode") || ticking) return; ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    wheels.forEach(w => {
      const r = w.el.getBoundingClientRect(), p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - innerHeight)));
      const t = p * (w.n - 1), f = t - Math.floor(t), s = Math.floor(t) + ease(Math.max(0, Math.min(1, (f - .2) / .6)));   // each slice rests a moment
      w.plate.style.transform = `rotate(${-s * 360 / w.n}deg)`;
      const a = Math.min(w.n - 1, Math.round(s));
      if (a !== w.active) {
        w.active = a; const d = w.list[a], c = w.card;
        c.querySelector("h3").textContent = d.name; c.querySelector(".wprice b").textContent = rupee(d.price);
        c.querySelector("[data-wadd]").dataset.id = d.id; c.querySelector("[data-wadd]").disabled = d.avail === false;
        c.querySelectorAll(".dots i").forEach((x, i) => x.classList.toggle("on", i === a));
        c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop");
      }
    });
  });
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", () => { if ($("app").classList.contains("allmode")) { sizeLayers(); onScroll(); } });

$("allview").addEventListener("click", e => {
  const w = e.target.closest("[data-wadd]"); if (w && w.dataset.id) return addToCart(w.dataset.id, w.closest(".wcard"));
  const b = e.target.closest("[data-add]"); if (b && !b.disabled) addToCart(b.dataset.add, b.closest(".arow").querySelector(".ico"));
});
// the stall bar: "All" chip + stall chips. Capture phase so the single-stall code does not also run.
$("stallBar").addEventListener("click", e => {
  const a = e.target.closest("[data-all]"), s = e.target.closest("[data-s]");
  if (a) { e.stopImmediatePropagation(); if (!$("app").classList.contains("allmode")) openAll(); }
  else if (s && $("app").classList.contains("allmode")) { e.stopImmediatePropagation(); leaveAll(); openStall(s.dataset.s); }
}, true);
$("backStalls").addEventListener("click", leaveAll, true);
