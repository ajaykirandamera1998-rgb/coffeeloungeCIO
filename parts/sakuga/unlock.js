// Sakuga Unlock: slide to confirm, with a toggle's flip at the end. Built on the Sakuga core, in the same style as the slider and toggle.
//   Drag the round thumb along the pill. Drag fast and a bank of cloud rolls up behind it with speed lines (the slider's reaction).
//   Let go past the end and it flips ON like a switch: the thumb pops, a splash and a ring go off, an arrow becomes a check, and カチッ.
//   Let go early and it springs back, quietly.
// Use <sakuga-unlock text="Slide to place your order" done-text="Order sent!"></sakuga-unlock>
//   change  fires once, when it flips on.     el.reset() puts it back to the start.     el.text = "..." changes the words on the pill.
(() => {
const fx = window.SakugaFX; if (!fx) return;
fx.registerWords?.({ shu: [520,266,"M8 258C11 255 14 252 14 251C14 251 15 250 16 249C17 248 19 244 19 242C19 242 20 241 20 240C22 237 22 236 19 238C16 239 16 238 21 234C25 231 26 229 26 227C26 226 27 225 27 224C28 223 29 222 28 222C28 221 60 197 61 198C62 198 86 181 120 157C144 140 146 138 171 118C216 81 246 58 270 42C277 37 277 37 256 58C235 78 217 98 182 138C139 187 131 194 76 230C56 242 57 242 63 236C66 233 68 230 68 230C67 230 67 230 51 240C45 244 38 249 36 250L32 252L36 247L42 242L37 245C35 246 31 249 28 250C24 253 22 254 24 252C24 251 24 251 23 252C22 252 17 255 12 258L2 264L8 258ZM24 221C28 216 42 207 40 209C38 212 30 218 24 221L20 223L24 221ZM192 189C192 188 194 187 197 185C202 182 203 180 200 181C199 182 202 179 206 175C210 171 213 168 212 168C211 168 211 168 212 166C216 161 216 160 213 161C211 162 209 162 209 162C209 161 217 156 218 156C218 156 220 155 222 153C227 149 250 140 277 132C287 129 290 128 291 127C291 125 294 118 298 109C301 101 304 94 304 93C304 93 291 99 276 106C261 113 247 119 244 120L240 122L242 120C243 118 244 117 244 116C244 116 245 115 246 114C246 113 247 112 247 111C246 111 247 109 247 108C249 106 248 103 246 103C245 104 246 102 248 100C253 94 253 94 249 94C247 95 245 95 245 95C245 94 257 88 258 88C258 89 262 87 266 86C282 78 340 57 341 58C341 59 340 60 338 62C335 67 336 67 344 64C347 63 349 62 350 62C350 62 346 68 342 74C333 88 313 122 314 123C314 123 325 121 336 118C361 111 367 110 366 111C366 112 365 112 364 112C363 112 363 112 364 113C365 114 366 115 365 115C365 116 368 116 373 116L380 115L376 117C373 118 360 123 348 127C336 132 323 136 321 138C319 139 300 146 280 154C259 162 233 172 222 177C192 189 192 189 192 189ZM38 158C43 153 46 150 46 150C45 150 46 148 46 146C47 145 47 143 47 143C46 143 46 142 47 141C48 139 48 139 47 139C45 140 45 139 47 137L49 133L44 136L40 138L46 132C54 124 55 120 48 124C43 127 42 127 46 122C53 115 77 103 108 91C123 85 138 79 150 73C156 71 163 68 166 68C168 67 172 66 174 65C180 62 180 63 172 69C164 76 160 80 164 79C165 78 164 79 162 81C161 82 160 84 160 84C159 85 155 89 149 93C138 100 132 105 135 103C145 98 108 124 82 139C63 150 61 151 66 147C71 143 68 144 56 151C50 155 45 158 44 158C43 158 40 159 36 161L30 165L38 158ZM379 158C380 157 386 149 392 141C411 116 432 84 453 48C463 32 471 22 472 22C472 23 475 22 477 20C480 18 482 17 483 17C483 17 487 15 492 13C497 11 501 9 502 9C503 10 513 5 516 3C526-6 468 68 451 84C441 95 413 124 392 146C384 154 378 160 379 158ZM380 93C380 90 380 81 380 73C381 55 384 41 386 45C386 46 388 45 390 43C392 41 393 40 393 41C393 41 394 41 395 40C396 39 398 38 399 37C400 37 403 36 405 34C407 33 409 32 410 32C410 32 412 30 415 28C417 26 419 25 419 25C419 29 398 75 395 78C394 79 392 82 390 84C388 86 386 89 385 90C384 91 383 93 382 95C379 99 379 99 380 93ZM46 88C57 78 59 76 62 73C63 71 66 69 67 68C69 66 69 66 66 68C62 69 61 69 64 67C66 65 67 62 65 63C63 65 64 62 67 58L70 53L67 54C65 54 62 55 61 55C60 56 61 54 65 52C69 50 72 47 74 46C80 40 154 13 159 15C160 15 160 15 160 14C159 13 159 13 160 14C161 14 167 12 174 9C186 5 189 4 184 7C174 14 168 21 172 21C173 21 171 24 167 28C164 32 162 34 164 34C168 32 160 38 147 45C140 49 132 54 128 57C124 59 115 64 107 69C99 73 90 78 86 80C82 82 80 82 81 82C81 81 82 80 82 80C82 80 83 79 84 78C85 76 82 77 73 82C66 86 60 89 60 89C59 89 60 88 64 81C65 79 64 80 58 82C55 85 49 87 47 89L42 91L46 88ZM412 83C412 82 416 59 418 50C420 41 425 30 426 31C426 32 432 28 433 26C434 25 439 23 451 17C453 16 456 14 457 13C461 10 461 10 448 35C434 60 433 61 425 69C421 73 416 78 415 80C413 84 412 85 412 83Z"], kachi: [520,295,"M28 292C28 290 53 225 68 186C72 175 75 167 75 167C73 167 30 186 15 193C8 196 2 199 1 199C1 198 25 138 26 137C26 136 41 132 59 127C76 122 91 118 92 118C92 117 97 103 102 85C108 68 113 53 114 53C114 52 118 51 122 51C126 50 138 48 147 46C157 45 166 43 166 44C168 45 167 49 156 74C149 89 144 101 144 102C144 103 171 94 195 86C218 78 216 78 220 84C221 87 224 92 227 96L231 102L221 122C208 150 203 160 188 196C163 260 160 265 148 265C143 265 139 262 125 247C114 235 111 231 102 228C97 226 97 226 111 223C117 223 125 221 130 220L139 218L141 213C143 208 168 136 168 135C167 135 157 138 145 142L124 149L108 180C90 219 84 232 82 236C80 241 79 243 73 246C70 248 60 259 49 270C26 295 28 294 28 292ZM258 263C258 261 271 217 281 187C287 168 292 152 292 151C291 151 235 175 220 183C214 186 210 188 209 188C209 187 217 151 219 145C220 142 221 142 262 126C285 117 304 110 304 110C304 109 310 81 310 80C309 80 289 89 263 101C252 106 244 110 243 110C243 109 245 106 247 102C252 92 252 92 245 92C242 92 239 92 239 92C240 88 378 1 383 1C384 1 383 3 382 5C379 10 379 11 384 15C387 17 387 18 387 20C386 25 388 28 395 35L402 42L399 43C396 44 358 60 357 60C357 61 347 94 347 95C347 96 359 92 373 87C403 77 428 69 429 69C429 69 425 75 419 82C413 89 406 98 403 101C398 109 401 108 362 124C348 129 336 134 336 134C336 135 333 141 330 150C307 205 308 203 301 210C297 214 292 221 288 226C273 245 258 264 258 263ZM427 204C427 199 485 90 490 84C491 84 494 84 500 85C505 86 512 87 514 87C517 88 519 89 520 90C520 90 510 105 497 124L475 156L451 180C438 194 427 204 427 204ZM406 136C407 124 408 114 408 113C409 112 433 98 435 98C436 98 437 96 432 121L427 143L417 150C412 155 407 158 406 158C406 158 406 148 406 136ZM439 135C440 124 445 90 445 89C447 88 469 80 470 81C470 81 468 91 465 103L460 124L450 134C445 139 440 143 440 143C439 143 439 140 439 135Z"] });
const { Spring, clamp, rnd, later, at, esc, puff, lines, shards, burst, ticks, wob, sfx, splash, ring, kira, donut, hollow } = fx;

class SakugaUnlock extends fx.Base {
  static delegates = true;
  static observedAttributes = ['text', 'done-text', 'label'];
  static css = `
    :host { display: inline-block; margin: 30px 0 0; }
    .u { position: relative; width: var(--sk-unlock-width, 300px); max-width: 100%; height: 64px; }
    .trk { position: absolute; inset: 0; border: var(--sk-bw) solid var(--sk-ink); border-radius: 34px; background: var(--sk-card); box-shadow: var(--sk-sh); overflow: hidden; }
    .trk i { position: absolute; left: 0; top: 0; bottom: 0; width: calc(var(--w, 0) * 1px); background: var(--sk-pri); }
    .txt { position: absolute; inset: 0; display: grid; place-items: center; padding-left: 40px; font: italic 800 15px/1 -apple-system, "Segoe UI", system-ui, sans-serif; letter-spacing: .06em; text-transform: uppercase; color: var(--sk-ink); white-space: nowrap; pointer-events: none; }
    .th { position: absolute; top: 5px; left: 5px; width: 54px; height: 54px; border-radius: 50%; background: #fff; border: var(--sk-bw) solid var(--sk-ink); display: grid; place-items: center; will-change: transform; }
    .th svg { width: 28px; height: 28px; fill: none; stroke: var(--sk-ink); stroke-width: 3.4; stroke-linecap: round; stroke-linejoin: round; }
    .th .ck { display: none; } :host([on]) .th { background: var(--sk-acc); } :host([on]) .th .ar { display: none; } :host([on]) .th .ck { display: block; }
    input { position: absolute; inset: -6px 0; width: 100%; height: calc(100% + 12px); margin: 0; opacity: 0; cursor: grab; touch-action: pan-y; }
    input:disabled { cursor: default; }
    .u:has(input:focus-visible) { outline: 2.5px solid var(--sk-acc); outline-offset: 6px; border-radius: 36px; }`;
  get text() { return this.getAttribute('text') || 'Slide to confirm'; }
  set text(v) { this.setAttribute('text', v); }
  get on() { return this.hasAttribute('on'); }
  attributeChangedCallback(n, _, v) { if (!this.r) return; if (n === 'label') this.r.setAttribute('aria-label', v || 'Slide to confirm'); else this.words(); }
  words() { if (this.tx) this.tx.textContent = this.on ? (this.getAttribute('done-text') || 'Done!') : this.text; }
  render() {
    return `<div class="u" part="unlock"><div class="trk"><i></i><span class="txt"></span></div>
      <span class="th" part="thumb"><svg class="ar" viewBox="0 0 24 24"><path d="M5 6l6 6-6 6M12 6l6 6-6 6"/></svg><svg class="ck" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>
      <input type="range" min="0" max="100" step="5" value="0" aria-label="${esc(this.getAttribute('label') || this.text)}"></div>`;
  }
  setup() {
    const box = this.box = this.$('.u'), r = this.r = this.$('input'); this.th = this.$('.th'); this.tx = this.$('.txt'); this.words();
    this.back = this.backLayer();
    this.s = new Spring(0, 420, 30);     // where the thumb is (0 to 1)
    this.pop = new Spring(1, 520, 11);   // the flip: a squash that overshoots
    this.acc = 0; this.peak = 0; this.said = 0; this.t = 0; this.hand = false;
    r.addEventListener('pointerdown', () => { this.hand = true; });
    r.addEventListener('input', () => { this.s.to = this.frac(); });
    r.addEventListener('change', () => {
      const byHand = this.hand; this.hand = false;
      if (this.frac() >= (byHand ? 0.9 : 1)) return this.flip();
      const c = at(this.th); this.s.to = 0; r.value = 0;                 // let go early: back to the start, quietly
      if (byHand && this.s.x > 0.12) { puff(c.x, c.y + 8, { size: 6, n: 3, life: 0.4 }); wob(c.x - 30, c.y - 18, { dir: -1, r: 9 }); }
    });
  }
  frac() { return clamp((+this.r.value) / 100); }
  flip() {                                  // the toggle half: it lands ON
    if (this.on) return; this.r.value = 100; this.s.to = 1; this.r.disabled = true; this.setAttribute('on', ''); this.words();
    this.pop.x = 0.62; navigator.vibrate?.(18);
    later(60, () => {
      const c = at(this.th);
      burst(c.x, c.y, { r: 50, spikes: 13, life: 0.4, layer: this.back });
      splash(c.x - 4, c.y - 4, { w: 64, h: 46 });
      ring(c.x, c.y + 4, { rx: 50, ry: 15, life: 0.6 });
      shards(c.x, c.y, { n: 8, size: 5, speed: 200, dir: -Math.PI / 2, arc: 3, grav: 280 });
      ticks(c.x, c.y, { dir: -Math.PI / 2, n: 5, r: 38, len: 14, fan: 0.6, life: 0.5 });
      sfx('kachi', c.x - 42, c.y - 66, { size: 104, rot: -0.14, ...hollow() });
      later(260, () => kira(c.x - 18, c.y - 26, { r: 10 }));
      later(520, () => { puff(c.x - 52, c.y - 30, { size: 10, n: 4, vy: -12, life: 0.8 }); donut(c.x - 36, c.y - 34, { r: 14, vx: -10, vy: -36, life: 1 }); });
    });
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }
  reset() { this.removeAttribute('on'); this.r.disabled = false; this.r.value = 0; this.s.to = 0; this.pop.x = 1; this.words(); }
  frame(dt) {
    this.t += dt; const W = this.box.clientWidth - 64, x = this.s.step(dt), v = this.s.v, p = Math.max(0, this.pop.step(dt));
    const st = 1 + Math.min(1.3, Math.abs(v) * 0.3), dir = Math.sign(v) || 1;
    this.th.style.transformOrigin = v > 0 ? '100% 50%' : '0 50%';
    this.th.style.transform = `translateX(${x * W}px) scale(${st * (this.on ? 1 + (1 - p) * -0.6 : 1) * (this.on ? 1 : 1)}, ${(1 / Math.sqrt(st)) * (this.on ? p : 1)})`;
    this.box.style.setProperty('--w', (x * W + 32).toFixed(1));
    if (Math.abs(v) > Math.abs(this.peak)) this.peak = v; else this.peak *= 0.96;
    if (!this.on && Math.abs(v) > 0.35) {          // fast: a bank of cloud rolls up behind the thumb, with speed lines and chips (the slider's reaction)
      this.acc += dt * Math.abs(v) * 20; const c = at(this.th), big = Math.min(1, Math.abs(v) / 2.4);
      while (this.acc > 1) { this.acc -= 1; puff(c.x - dir * rnd(14, 30), c.y - rnd(2, 12) - big * 8, { size: rnd(6, 9) + big * 9, n: 4, vx: -dir * rnd(26, 70), vy: -rnd(22, 58) * (0.5 + big), life: rnd(0.7, 1.15) });
        lines(c.x - dir * 16, c.y + rnd(-4, 12), { n: 1, dir: dir > 0 ? Math.PI : 0, len: 50 + big * 50, spread: 2, life: 0.24 }); if (Math.random() < 0.3) shards(c.x - dir * 20, c.y + 6, { n: 1, size: 3.5, speed: 120, dir: dir > 0 ? Math.PI + 0.5 : -0.5, arc: 1 }); }
      if (Math.abs(v) > 1.5 && this.t - this.said > 1.1) { this.said = this.t; sfx('shu', c.x - dir * 6, c.y - 70, { size: 100, life: 0.75, rot: -0.16 }); }
    }
  }
}
fx.define('sakuga-unlock', SakugaUnlock);
})();
