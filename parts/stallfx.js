// STALL FX: the Primary Button hit (spiky burst behind the card, crystals, smoke, the big word, rings) for a tapped stall card.
// It uses the Sakuga core's own effects (window.SakugaFX) in the same order as <sakuga-button>'s impact. All of it is optional:
// if the core is missing, or the guest asked for reduced motion, the card just squashes and the stall opens.
(() => {
  const fx = window.SakugaFX; if (!fx) return;
  // a tiny invisible element whose only job is to own a canvas that sits BEHIND the card
  class FxHost extends fx.Base { render() { return ""; } setup() { this.back = this.backLayer(); } }
  fx.define("sakuga-fxhost", FxHost);

  window.stallPress = row => {                      // the moment the finger lands: three little wedges above, wobble marks at the sides
    if (fx.calm) return; const c = fx.at(row);
    fx.ticks(c.x, c.y - c.h / 2 - 6, { dir: -Math.PI / 2, n: 3, r: 4, len: 14, fan: .5 });
    fx.wob(c.x - c.w / 2 + 4, c.y, { dir: -1, r: 10, life: .3 }); fx.wob(c.x + c.w / 2 - 4, c.y, { dir: 1, r: 10, life: .3 });
  };
  window.stallImpact = row => {                     // the release: the hit
    if (fx.calm) return;
    const host = document.createElement("sakuga-fxhost");
    host.style.cssText = `position:absolute;pointer-events:none;left:${row.offsetLeft}px;top:${row.offsetTop}px;width:${row.offsetWidth}px;height:${row.offsetHeight}px;margin:0`;
    row.before(host); setTimeout(() => host.remove(), 1800);
    const c = fx.at(row), L = host.back, W = c.w, rnd = fx.rnd;
    const [sh, deep] = fx.burstColors(row); fx.P.shade = sh; fx.P.shadeDeep = deep;                   // burst colour that stands out from this card
    setTimeout(() => { fx.P.shade = "#6EC3F2"; fx.P.shadeDeep = "#3FA3DB"; }, 1800);
    row.classList.add("inv"); setTimeout(() => row.classList.remove("inv"), 150);                    // the impact frame: one beat of ink and paper
    fx.burst(c.x, c.y, { r: 210, spikes: 19, life: .5, layer: L });                                   // big spiky burst behind the card
    fx.shards(c.x - W / 2 + 6, c.y, { n: 7, speed: 300, size: 9, life: .95, dir: Math.PI, arc: 2.4, grav: 320 });   // crystals fly out of the LEFT side
    fx.shards(c.x + W / 2 - 6, c.y, { n: 7, speed: 300, size: 9, life: .95, dir: 0, arc: 2.4, grav: 320 });         // ...and the RIGHT side
    fx.shards(c.x, c.y, { n: 6, speed: 230, size: 8, life: .9, arc: 6.28, grav: 300 });
    for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [-1, 0], [1, 0]])                    // smoke puffs on both sides and at the corners
      fx.puff(c.x + dx * (W / 2 - 10), c.y + dy * (c.h / 2 - 4), { size: rnd(15, 21), n: 6, vx: dx * 70, vy: dy * 36 - 8, life: rnd(.8, 1.1), spread: 1.3 });
    fx.sfx("don", c.x + W * .22, c.y - c.h / 2 - 34, { size: 150, rot: -.12, life: 1.05 });          // the big word
    fx.later(200, () => {                                                                           // follow-through: marks and smoke rings drift up
      fx.wob(c.x - W / 2 + 4, c.y, { dir: -1 }); fx.wob(c.x + W / 2 - 4, c.y, { dir: 1 });
      fx.donut(c.x - W * .18, c.y - c.h / 2 - 10, { r: 26, vx: 22, vy: -52, life: 1.25 });
      fx.later(90, () => fx.donut(c.x + W * .02, c.y - c.h / 2 - 14, { r: 16, vx: 34, vy: -40, life: 1.1 }));
      fx.later(170, () => fx.donut(c.x + W * .16, c.y - c.h / 2 - 10, { r: 9, vx: 40, vy: -30, life: .95 }));
    });
  };

  // OPEN MENU: a small checkbox-style pop: a pink swoosh, speed lines, a few crystals and a glint. No big word.
  window.openMenuPop = btn => {
    if (fx.calm) return; const c = fx.at(btn);
    fx.puff(c.x, c.y, { size: 7, n: 3, life: .4 });
    fx.slash(c.x + 8, c.y + 2, { len: 150, ang: -.42, thick: 13, life: .5 }); fx.slash(c.x - 6, c.y + 12, { len: 110, ang: 2.72, thick: 7, life: .55 });
    fx.lines(c.x - 34, c.y + 26, { n: 6, dir: 2.75, len: 60, spread: 14 });
    fx.shards(c.x, c.y, { n: 6, speed: 190, size: 6, arc: 6.28, grav: 260 }); fx.later(380, () => fx.kira(c.x + 24, c.y - 22, { r: 9 }));
  };
})();
