// START: intro (plays alone) -> Open Menu -> eight stalls -> a stall.
// The intro file tells us when it is finished by sending the message "intro:done".
let introDone = false;
function introFinished() {
  if (introDone) return; introDone = true;
  $("openMenu").hidden = false;                       // the single entry button fades in over the logo
}
addEventListener("message", e => { if (e.data === "intro:done") introFinished(); });
setTimeout(introFinished, 60000);                      // safety: never leave a guest stuck

// INTRO VIDEO: the intro is a pre-made video (media/intro-*.mp4), so it plays the same, smoothly, on every phone.
// The logo loader fills with the real download progress; the video starts only when it can play without stopping.
(function () {
  const L = $("loader"), fill = $("lFill"), v = $("introVid");
  if (/[?&]skip=1/.test(location.search)) return L.remove();
  let shown = 0, started = false, full = 0; const t0 = Date.now();
  // five videos, one per screen shape; the closest shape to this screen is used (so nothing is cropped badly)
  const SHAPES = { "046": .462, "052": .52, "058": .58, "075": .75, "133": 1.333, "178": 1.778, "225": 2.247 }, ratio = innerWidth / innerHeight;
  const best = Object.keys(SHAPES).sort((a, b) => Math.abs(Math.log(SHAPES[a] / ratio)) - Math.abs(Math.log(SHAPES[b] / ratio)))[0];
  v.src = "media/intro-v-r" + best + ".mp4";
  const buffered = () => { try { return v.duration ? v.buffered.end(v.buffered.length - 1) / v.duration : 0; } catch (e) { return 0; } };
  const go = () => {                                               // hide the loader, play the video
    if (started) return; started = true;
    const p = v.play(); if (p && p.catch) p.catch(() => introFinished());      // autoplay refused: just show the Open Menu button
    L.classList.add("out"); setTimeout(() => L.remove(), 700);
  };
  v.addEventListener("ended", introFinished);
  v.addEventListener("error", () => { go(); introFinished(); });
  const tick = setInterval(() => {
    const want = (v.readyState >= 4 || buffered() > .98) ? 100 : Math.min(buffered() * 100, 98);
    shown += (want - shown) * .2 + (want > shown ? .4 : 0); if (shown > want) shown = want;
    fill.style.clipPath = `inset(0 ${100 - shown}% 0 0)`;
    $("lProg").set && $("lProg").set(shown / 100);                    // the Sakuga progress bar follows the real download
    const long = Date.now() - t0 > 12000 && v.readyState >= 3;     // slow network: start once it can play a little
    if (shown >= 99.5 && !full) { full = Date.now(); $("lProg").set && $("lProg").set(1); }
    if (!started && ((full && Date.now() - full > 7000) || long)) { clearInterval(tick); go(); }   // normally the bar tells us it is done (below)
  }, 30);
  setTimeout(() => { if (!started) { clearInterval(tick); go(); } }, 25000);   // never wait forever
  // the bar finished: let its burst, check and word play out fully (about 2.2 s) BEFORE the intro starts, so the two never overlap
  $("lProg").addEventListener("sakuga:done", () => { if (full) setTimeout(() => { clearInterval(tick); go(); }, 2200); });
  v.load();
})();

let opening = false;
$("openMenu").onclick = () => {
  if (opening) return; opening = true;
  const b = $("openMenu");
  if (window.openMenuPop) openMenuPop(b);              // a small checkbox-style pop (parts/stallfx.js)
  b.animate([{ transform: "scale(1.06,.9)" }, { transform: "scale(.97,1.05)", offset: .4 }, { transform: "scale(1)" }], { duration: 460, easing: "ease-out" });
  loadMenu();                                          // fetch the live menu while the pop plays (demo mode keeps the sample menu)
  setTimeout(() => wipe(() => { $("intro").hidden = true; $("introVid").pause(); $("stalls").hidden = false; showStalls(); }), 700);   // 0.7 s: the pop finishes before the curtain
};

// A QR for one table opens   index.html?table=12   and the table number is filled in for the guest.
// For a quick look at the menu without the intro:  index.html?skip=1
if (/[?&]skip=1/.test(location.search)) { introDone = true; $("intro").hidden = true; showStalls(); $("stalls").hidden = false; loadMenu(); }
