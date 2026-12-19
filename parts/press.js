// PRESS: a card squashes while the finger is down, then on release it stretches up, lands, and settles.
// It follows the animation basics: anticipation (the squash), squash and stretch (volume kept: wider = shorter),
// slow in and slow out, an arc, overshoot, follow-through (the icon swings a beat later) and a clean settle.
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pressBusy = new WeakSet();

// the release: returns a promise that is ready at "the hit" so the next screen opens AFTER the guest has seen the stretch
function releaseCard(el, hit = true) {
  if (REDUCED || pressBusy.has(el)) return Promise.resolve();
  pressBusy.add(el);
  const E = "cubic-bezier(.3,0,.2,1)";
  el.classList.remove("held");
  if (hit && window.stallImpact) stallImpact(el);                                                 // the Primary Button hit (parts/stallfx.js)
  el.animate([
    { transform: "scale(1.07,.76) translateY(8px)", easing: "cubic-bezier(.2,.7,.2,1)" },        // the held pose: pressed FLAT and wide
    { transform: "scale(.9,1.16) translateY(-14px)", offset: .2, easing: E },                       // stretch up and in (this opens room on the sides for the burst)
    { transform: "scale(1.05,.9) translateY(2px)", offset: .45, easing: E },                        // land with a squash
    { transform: "scale(.985,1.03) translateY(-2px)", offset: .7, easing: E },                      // overshoot back
    { transform: "scale(1) translateY(0)" }                                                         // settle
  ], { duration: 720 });
  const ic = el.querySelector(".ic");                                                             // follow-through: the icon swings after the card
  if (ic) ic.animate([
    { transform: "scale(.9) rotate(-4deg)" },
    { transform: "scale(1.14) rotate(11deg)", offset: .36 },
    { transform: "scale(.97) rotate(-4deg)", offset: .68 },
    { transform: "scale(1) rotate(0)" }
  ], { duration: 700, delay: 60, easing: "ease-out" });
  setTimeout(() => pressBusy.delete(el), 760);
  return new Promise(r => setTimeout(r, hit ? 950 : 300));            // give the hit time to play before the curtain opens
}

// hold the pose while pressed; let go without a tap (a scroll or a drag away) and it just eases back
const stallGridEl = $("stallGrid");
stallGridEl.addEventListener("pointerdown", e => { const r = e.target.closest(".srow"); if (r && !REDUCED && !pressBusy.has(r)) { r.classList.add("held"); if (!r.classList.contains("soon") && window.stallPress) stallPress(r); } });
const dropHeld = () => setTimeout(() => stallGridEl.querySelectorAll(".srow.held").forEach(r => { if (!pressBusy.has(r)) r.classList.remove("held"); }), 60);
addEventListener("pointerup", dropHeld); addEventListener("pointercancel", dropHeld);
