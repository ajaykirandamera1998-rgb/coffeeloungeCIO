// START: intro (plays alone) -> Open Menu -> eight stalls -> a stall.
// The intro file tells us when it is finished by sending the message "intro:done".
let introDone = false;
function introFinished() {
  if (introDone) return; introDone = true;
  $("skipIntro").hidden = true; $("openMenu").hidden = false;                       // the single entry button fades in over the logo
}
addEventListener("message", e => { if (e.data === "intro:done") introFinished(); });
setTimeout(introFinished, 60000);                      // safety: never leave a guest stuck

// INTRO VIDEO: the intro is a pre-made video (media/intro-*.mp4), so it plays the same, smoothly, on every phone.
// The logo loader fills with the real download progress; the video starts only when it can play without stopping.
(function () {
  const L = $("loader"), fill = $("lFill"), pct = $("lPct"), v = $("introVid");
  if (/[?&]skip=1/.test(location.search)) return L.remove();
  let shown = 0, started = false; const t0 = Date.now();
  // five videos, one per screen shape; the closest shape to this screen is used (so nothing is cropped badly)
  const SHAPES = { "046": .462, "075": .75, "133": 1.333, "178": 1.778, "225": 2.247 }, ratio = innerWidth / innerHeight;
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
    fill.style.clipPath = `inset(0 ${100 - shown}% 0 0)`; pct.textContent = Math.round(shown) + "%";
    const long = Date.now() - t0 > 12000 && v.readyState >= 3;     // slow network: start once it can play a little
    if (!started && ((shown >= 99.5 && Date.now() - t0 > 1100) || long)) { clearInterval(tick); go(); }
  }, 30);
  setTimeout(() => { if (!started) { clearInterval(tick); go(); } }, 25000);   // never wait forever
  v.load();
})();
// SKIP: a small button so nobody is ever stuck watching the intro
setTimeout(() => { const k = $("skipIntro"); if (k && !introDone) k.hidden = false; }, 2500);
$("skipIntro").onclick = () => { introFinished(); $("openMenu").click(); };

$("openMenu").onclick = () => {
  loadMenu();                                          // fetch the live menu while the curtain moves (demo mode keeps the sample menu)
  wipe(() => { $("intro").hidden = true; $("introVid").pause(); $("stalls").hidden = false; showStalls(); });
};

// A QR for one table opens   index.html?table=12   and the table number is filled in for the guest.
// For a quick look at the menu without the intro:  index.html?skip=1
if (/[?&]skip=1/.test(location.search)) { introDone = true; $("intro").hidden = true; showStalls(); $("stalls").hidden = false; loadMenu(); }
