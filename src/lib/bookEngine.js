/*
  Flip mode engine. The panels are the pages of a magazine: a page peels from the bottom-right
  corner, folds over onto its own back, and reveals the next page underneath.

  React renders the pages and the leaf structure (see components/Book.jsx). This module only
  measures, fits and animates those elements, so React never has to fight with the animation.
*/

const TH = (22 * Math.PI) / 180;
const TAN = Math.tan(TH);
const NX = Math.cos(TH);
const NY = Math.sin(TH);
const MIN_SCALE = 0.4;
const MAX_SCALE = 1.6;
const DESIGN_W = 1240;

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const gAngle = (vx, vy) => (Math.atan2(vx, -vy) * 180) / Math.PI;

export function createBook({ book, strip, nextC, prevC, onChange }) {
  const root = document.documentElement;
  const leaves = [...book.querySelectorAll(":scope > .leaf")].map((leaf) => {
    const front = leaf.querySelector(".front");
    const box = leaf.querySelector(".fitbox");
    return {
      leaf,
      front,
      space: leaf.querySelector(".fitspace"),
      box,
      el: box.firstElementChild,
      shade: leaf.querySelector(".shade"),
      cast: leaf.querySelector(".cast"),
      fold: leaf.querySelector(".fold"),
      foldshade: leaf.querySelector(".foldshade"),
      p: 0,
      raf: 0,
    };
  });
  const N = leaves.length;
  const pageEls = leaves.map((L) => L.el);
  const cover = pageEls[0];
  if (cover && !cover.id) cover.id = "cover";

  const cleanups = [];
  const on = (target, type, fn, opts) => {
    target.addEventListener(type, fn, opts);
    cleanups.push(() => target.removeEventListener(type, fn, opts));
  };

  let W = 0;
  let H = 0;
  let busy = false;
  let dragging = false;

  /* ---------- fit every page to the window, centred ---------- */
  function fitPage(L) {
    const { box } = L;
    const prevDisplay = L.leaf.style.display;
    L.leaf.style.display = "";
    box.style.transform = "none";
    const cap = Math.max(MIN_SCALE, Math.min(MAX_SCALE, W / DESIGN_W));
    let s = 1;
    let h = 0;
    for (let k = 0; k < 4; k++) {
      box.style.width = W / s + "px";
      h = box.offsetHeight;
      const ns = Math.max(MIN_SCALE, Math.min(cap, H / h));
      if (Math.abs(ns - s) < 0.004) {
        s = ns;
        break;
      }
      s = ns;
    }
    box.style.width = W / s + "px";
    h = box.offsetHeight;
    const scrolls = H / h < MIN_SCALE - 0.001;
    const shown = h * s;
    const top = scrolls ? 0 : Math.max(0, (H - shown) / 2);
    box.style.transform = "scale(" + s + ")";
    box.style.top = top + "px";
    L.space.style.height = Math.max(H, Math.ceil(shown)) + "px";
    L.front.classList.toggle("scrolls", scrolls);
    const cs = getComputedStyle(L.el);
    L.front.style.backgroundColor = cs.backgroundColor;
    L.front.style.backgroundImage = cs.backgroundImage;
    L.front.style.backgroundSize = cs.backgroundSize;
    L.scale = s;
    L.leaf.style.display = prevDisplay;
  }
  const fitAll = () => leaves.forEach(fitPage);

  function size() {
    root.style.setProperty("--barh", (strip ? strip.offsetHeight : 38) + "px");
    W = book.clientWidth;
    H = book.clientHeight;
    leaves.forEach((L) => {
      L.fold.style.width = W + "px";
      L.fold.style.height = H + "px";
    });
    fitAll();
  }

  /* ---------- the peel ---------- */
  function clipPoly(poly, side, xb) {
    const out = [];
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i];
      const b = poly[(i + 1) % poly.length];
      const sa = side * (NX * (a[0] - xb) + NY * (a[1] - H));
      const sb = side * (NX * (b[0] - xb) + NY * (b[1] - H));
      if (sa >= 0) out.push(a);
      if (sa >= 0 !== sb >= 0) {
        const t = sa / (sa - sb);
        out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
      }
    }
    return out;
  }
  const polyCss = (poly) =>
    poly.length < 3
      ? "polygon(0 0,0 0,0 0)"
      : "polygon(" + poly.map((v) => v[0].toFixed(1) + "px " + v[1].toFixed(1) + "px").join(",") + ")";
  function gPos(vx, vy, px, py) {
    const len = Math.abs(W * vx) + Math.abs(H * vy);
    const sx = W / 2 - (vx * len) / 2;
    const sy = H / 2 - (vy * len) / 2;
    return (px - sx) * vx + (py - sy) * vy;
  }
  function nextVisible(i) {
    for (let j = i + 1; j < N; j++) if (leaves[j].p < 1) return j;
    return -1;
  }
  const clearCast = () => leaves.forEach((L) => (L.cast.style.background = "none"));

  function apply(i) {
    const L = leaves[i];
    const p = L.p;
    if (p <= 0) {
      L.leaf.style.display = "";
      L.front.style.clipPath = "none";
      L.shade.style.background = "none";
      L.shade.style.clipPath = "none";
      L.fold.style.display = "none";
      return;
    }
    if (p >= 1) {
      L.leaf.style.display = "none";
      return;
    }
    L.leaf.style.display = "";
    const xb = W - p * (W + H * TAN + 60);
    const rect = [[0, 0], [W, 0], [W, H], [0, H]];
    const fp = polyCss(clipPoly(rect, -1, xb));
    L.front.style.clipPath = fp;
    L.shade.style.clipPath = fp;
    const k = 2 * (NX * xb + NY * H);
    const a = 1 - 2 * NX * NX;
    const b = -2 * NX * NY;
    const d = 1 - 2 * NY * NY;
    L.fold.style.display = "block";
    L.fold.style.clipPath = polyCss(clipPoly(rect, 1, xb));
    L.fold.style.transform =
      "matrix(" + [a, b, b, d, NX * k, NY * k].map((v) => v.toFixed(5)).join(",") + ")";
    const pl = gPos(NX, NY, xb, H);
    const ang = gAngle(NX, NY);
    L.foldshade.style.background =
      "linear-gradient(" + ang.toFixed(2) + "deg,rgba(0,0,0,.5) " + pl.toFixed(1) + "px,rgba(255,255,255,.4) " +
      (pl + 14).toFixed(1) + "px,rgba(0,0,0,.12) " + (pl + 70).toFixed(1) + "px,rgba(0,0,0,0) " + (pl + 220).toFixed(1) + "px)";
    const pl2 = gPos(-NX, -NY, xb, H);
    const ang2 = gAngle(-NX, -NY);
    L.shade.style.background =
      "linear-gradient(" + ang2.toFixed(2) + "deg,rgba(0,0,0,.4) " + pl2.toFixed(1) + "px,rgba(0,0,0,.14) " +
      (pl2 + 40).toFixed(1) + "px,rgba(0,0,0,0) " + (pl2 + 140).toFixed(1) + "px)";
    clearCast();
    const j = nextVisible(i);
    if (j >= 0) {
      leaves[j].cast.style.background =
        "linear-gradient(" + ang.toFixed(2) + "deg,rgba(0,0,0,.4) " + pl.toFixed(1) + "px,rgba(0,0,0,0) " +
        (pl + 130).toFixed(1) + "px),rgba(0,0,0," + (0.2 * (1 - p)).toFixed(3) + ")";
    }
  }
  const applyAll = () => leaves.forEach((_, i) => apply(i));

  /* ---------- state ---------- */
  function cur() {
    for (let i = 0; i < N; i++) if (leaves[i].p < 1) return i;
    return N - 1;
  }
  function tween(i, to, ms, done) {
    const L = leaves[i];
    const from = L.p;
    let t0 = null;
    cancelAnimationFrame(L.raf);
    function step(ts) {
      if (t0 === null) t0 = ts;
      const k = Math.min(1, (ts - t0) / ms);
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      L.p = from + (to - from) * e;
      apply(i);
      if (k < 1) L.raf = requestAnimationFrame(step);
      else {
        L.p = to;
        apply(i);
        clearCast();
        if (done) done();
      }
    }
    L.raf = requestAnimationFrame(step);
  }
  function afterChange() {
    const c = cur();
    leaves.forEach((L, i) => {
      if (i === c) L.leaf.removeAttribute("inert");
      else L.leaf.setAttribute("inert", "");
    });
    nextC.style.display = c >= N - 1 ? "none" : "";
    prevC.style.display = c <= 0 ? "none" : "";
    const nx = getComputedStyle(pageEls[c]).getPropertyValue("--next").trim();
    book.style.setProperty("--next", nx || "var(--paper)");
    try {
      history.replaceState(null, "", "#" + (pageEls[c].id || "cover"));
    } catch (e) {
      /* ignore */
    }
    if (onChange) onChange(c, N);
  }
  function next() {
    if (busy) return;
    const i = cur();
    if (i >= N - 1) return;
    busy = true;
    tween(i, 1, 950, () => {
      busy = false;
      afterChange();
    });
  }
  function prev() {
    if (busy) return;
    const i = cur() - 1;
    if (i < 0) return;
    busy = true;
    leaves[i].p = 0.999;
    apply(i);
    tween(i, 0, 950, () => {
      busy = false;
      afterChange();
    });
  }
  function goTo(k) {
    if (busy) return;
    const c = cur();
    if (k === c || k < 0 || k >= N) return;
    if (k > c) {
      for (let j = c + 1; j < k; j++) {
        leaves[j].p = 1;
        apply(j);
      }
      busy = true;
      tween(c, 1, 950, () => {
        busy = false;
        afterChange();
      });
    } else {
      busy = true;
      leaves[k].p = 0.999;
      apply(k);
      tween(k, 0, 950, () => {
        for (let q = k + 1; q < c; q++) {
          leaves[q].p = 0;
          apply(q);
        }
        busy = false;
        afterChange();
      });
    }
  }

  /* ---------- corners: hover peek, click, drag ---------- */
  on(nextC, "pointerenter", () => {
    if (busy || dragging) return;
    const i = cur();
    if (i >= N - 1) return;
    tween(i, 0.07, 260);
  });
  on(nextC, "pointerleave", () => {
    if (busy || dragging) return;
    const i = cur();
    if (i >= N - 1) return;
    if (leaves[i].p > 0 && leaves[i].p < 0.2) tween(i, 0, 260);
  });
  on(prevC, "pointerenter", () => {
    if (busy || dragging) return;
    const i = cur() - 1;
    if (i < 0) return;
    leaves[i].p = 1;
    tween(i, 0.93, 260);
  });
  on(prevC, "pointerleave", () => {
    if (busy || dragging) return;
    const i = cur() - 1;
    if (i < 0) return;
    if (leaves[i].p < 1 && leaves[i].p > 0.8) tween(i, 1, 260);
  });

  function dragForward(e) {
    if (busy) return;
    const i = cur();
    if (i >= N - 1) return;
    cancelAnimationFrame(leaves[i].raf);
    dragging = true;
    busy = true;
    const x0 = e.clientX;
    let moved = false;
    const start = leaves[i].p;
    nextC.setPointerCapture(e.pointerId);
    const mv = (ev) => {
      const dx = x0 - ev.clientX;
      if (Math.abs(dx) > 6) moved = true;
      leaves[i].p = clamp(start + dx / (W * 0.8), 0.001, 0.985);
      apply(i);
    };
    const up = () => {
      nextC.removeEventListener("pointermove", mv);
      nextC.removeEventListener("pointerup", up);
      nextC.removeEventListener("pointercancel", up);
      dragging = false;
      const go = !moved || leaves[i].p > 0.3;
      tween(i, go ? 1 : 0, go ? 700 : 300, () => {
        busy = false;
        afterChange();
      });
    };
    nextC.addEventListener("pointermove", mv);
    nextC.addEventListener("pointerup", up);
    nextC.addEventListener("pointercancel", up);
  }
  function dragBack(e) {
    if (busy) return;
    const i = cur() - 1;
    if (i < 0) return;
    cancelAnimationFrame(leaves[i].raf);
    dragging = true;
    busy = true;
    const x0 = e.clientX;
    let moved = false;
    if (leaves[i].p >= 1) leaves[i].p = 0.985;
    const start = leaves[i].p;
    prevC.setPointerCapture(e.pointerId);
    const mv = (ev) => {
      const dx = ev.clientX - x0;
      if (Math.abs(dx) > 6) moved = true;
      leaves[i].p = clamp(start - dx / (W * 0.8), 0.001, 0.985);
      apply(i);
    };
    const up = () => {
      prevC.removeEventListener("pointermove", mv);
      prevC.removeEventListener("pointerup", up);
      prevC.removeEventListener("pointercancel", up);
      dragging = false;
      const go = !moved || leaves[i].p < 0.7;
      tween(i, go ? 0 : 1, go ? 700 : 300, () => {
        busy = false;
        afterChange();
      });
    };
    prevC.addEventListener("pointermove", mv);
    prevC.addEventListener("pointerup", up);
    prevC.addEventListener("pointercancel", up);
  }
  on(nextC, "pointerdown", dragForward);
  on(prevC, "pointerdown", dragBack);
  [nextC, prevC].forEach((c, idx) =>
    on(c, "keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        (idx === 0 ? next : prev)();
      }
    })
  );

  /* ---------- keyboard, wheel, links ---------- */
  on(document, "keydown", (e) => {
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (e.key === "ArrowRight") next();
    else if (e.key === "ArrowLeft") prev();
  });
  let acc = 0;
  let lastWheel = 0;
  on(
    book,
    "wheel",
    (e) => {
      if (busy) return;
      const now = Date.now();
      if (now - lastWheel > 500) acc = 0;
      lastWheel = now;
      const f = leaves[cur()].front;
      const atBottom = f.scrollTop + f.clientHeight >= f.scrollHeight - 2;
      const atTop = f.scrollTop <= 0;
      if (e.deltaY > 0 && atBottom) acc += e.deltaY;
      else if (e.deltaY < 0 && atTop) acc += e.deltaY;
      else {
        acc = 0;
        return;
      }
      if (acc > 220) {
        acc = 0;
        next();
      } else if (acc < -220) {
        acc = 0;
        prev();
      }
    },
    { passive: true }
  );

  const pageIndexOf = (target) => {
    if (!target) return -1;
    for (let i = 0; i < N; i++) if (pageEls[i] === target || pageEls[i].contains(target)) return i;
    return -1;
  };
  on(document, "click", (e) => {
    const a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    if (!id) return;
    const idx = pageIndexOf(document.getElementById(id));
    if (idx < 0) return;
    e.preventDefault();
    goTo(idx);
  });
  on(window, "resize", () => {
    size();
    applyAll();
  });
  on(window, "load", () => {
    size();
    applyAll();
  });
  if (document.fonts && document.fonts.ready) {
    let alive = true;
    document.fonts.ready.then(() => {
      if (!alive) return;
      size();
      applyAll();
    });
    cleanups.push(() => {
      alive = false;
    });
  }

  /* ---------- start ---------- */
  root.classList.add("book-mode");
  size();
  const h = (location.hash || "").slice(1);
  const start = h ? pageIndexOf(document.getElementById(h)) : 0;
  for (let s = 0; s < Math.max(0, start); s++) leaves[s].p = 1;
  applyAll();
  afterChange();

  return {
    next,
    prev,
    goTo,
    cur,
    destroy() {
      leaves.forEach((L) => cancelAnimationFrame(L.raf));
      cleanups.forEach((fn) => fn());
      root.classList.remove("book-mode");
      root.style.removeProperty("--barh");
    },
  };
}
