// THEME: puts Coffee Lounge colours on the Sakuga components. It only sets the documented knobs:
// the effects palette (SakugaFX.P) and the --sk-* CSS variables. The effects themselves are untouched.
(() => {
  const fx = window.SakugaFX; if (!fx) return;
  const P = fx.P;
  Object.assign(P, { fill: "#FFFFFF", shade: "#6EC3F2", shadeDeep: "#3FA3DB", line: "#1B0F08", accent: "#FF8FB1", ink: "#1B0F08", sfx: ["#1B0F08", "#FFF3DC"] });
  const r = document.documentElement.style;
  Object.entries({
    "--sk-card": "#FFF8E8", "--sk-ink": "#1B0F08", "--sk-dim": "#7a5c44", "--sk-soft": "#FF8FB1", "--sk-pri": "#FFCB2E",
    "--sk-pri-ink": "#1B0F08", "--sk-acc": "#FF8FB1", "--sk-track": "#EBD9B0"
  }).forEach(([k, v]) => r.setProperty(k, v));
  // a burst colour that stands out from the card it sits behind: pink behind yellow, yellow behind pink, sky otherwise
  fx.burstColors = card => {
    const m = (getComputedStyle(card).backgroundColor.match(/\d+/g) || []).map(Number);
    if (m[0] > 235 && m[1] > 180 && m[2] < 120) return ["#FF8FB1", "#F0668F"];      // yellow card
    if (m[0] > 235 && m[1] < 190 && m[2] > 140) return ["#FFCB2E", "#E8A800"];      // pink card
    return ["#6EC3F2", "#3FA3DB"];
  };
})();
