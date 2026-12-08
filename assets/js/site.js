// Motion for the portfolio. Everything here is an enhancement: without it the page reads complete.
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();

  // Moving name: a constant 40px per second whatever the screen width; both copies share one clock.
  const tracks = document.querySelectorAll(".track");
  const setPace = () => {
    tracks.forEach((t) => {
      const half = t.scrollWidth / 2;
      t.style.setProperty("--dur", `${Math.max(20, half / 40)}s`);
      if (reduce) {
        // Stopped: one copy centred, both ends cropped.
        const first = t.querySelector("span:nth-child(2)") || t.firstElementChild;
        const mid = first.offsetLeft + first.offsetWidth / 2;
        t.style.transform = `translateX(${window.innerWidth / 2 - mid}px)`;
      }
    });
  };

  // Display lines that must run from margin to margin (a work's name, the email, the name in the footer).
  // data-fit-max caps the size as a share of the screen's height.
  const fitted = [...document.querySelectorAll("[data-fit]")];
  const fit = () => {
    fitted.forEach((el) => {
      const box = el.parentElement;
      const cs = getComputedStyle(box);
      const room = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      el.style.fontSize = "100px";
      const w = el.getBoundingClientRect().width;
      if (!w || !room) { el.style.fontSize = ""; return; }
      const cap = window.innerHeight * (parseFloat(el.dataset.fitMax) || 0.62);
      el.style.fontSize = `${Math.min((100 * room) / w, cap).toFixed(2)}px`;
    });
  };

  const onResize = () => { if (tracks.length) setPace(); if (fitted.length) fit(); };
  onResize();
  fontsReady.then(onResize);
  window.addEventListener("resize", onResize, { passive: true });

  // Entrances: the parts of each block rise in turn, once, as the block enters.
  const blocks = document.querySelectorAll("[data-in]");
  blocks.forEach((b) => [...b.children].forEach((c, i) => c.style.setProperty("--i", Math.min(i, 8))));
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.05 });
    blocks.forEach((b) => io.observe(b));
  } else {
    blocks.forEach((b) => b.classList.add("is-in"));
  }

  const decimals = (s) => (String(s).split(".")[1] || "").length;

  // The list: each value counts once from its old figure to its new one as the list comes into view.
  const figures = [...document.querySelectorAll(".lineup [data-before]")];
  const lineup = document.querySelector(".lineup");
  if (lineup && figures.length && !reduce && "IntersectionObserver" in window) {
    const ease = (x) => 1 - Math.pow(1 - x, 3);
    const count = () => {
      figures.forEach((el, n) => {
        const from = parseFloat(el.dataset.before);
        const to = parseFloat(el.dataset.after);
        if (Number.isNaN(from) || Number.isNaN(to)) return;
        const d = Math.max(decimals(el.dataset.before), decimals(el.dataset.after));
        const unit = el.dataset.unit || "";
        const fmt = (v) => (d === 0 ? Math.round(v).toLocaleString("ko-KR") : v.toFixed(d)) + unit;
        const start = performance.now() + n * 70;
        el.textContent = fmt(from);
        const tick = (now) => {
          const x = Math.min(1, Math.max(0, (now - start) / 1400));
          el.textContent = x >= 1 ? el.dataset.final : fmt(from + (to - from) * ease(x));
          if (x < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    };
    const io2 = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { count(); io2.disconnect(); }
    }, { threshold: 0.12 });
    io2.observe(lineup);
  }

  // The pair: wait out both times for real. Each field fills over exactly the seconds it measured.
  const compare = document.querySelector("[data-compare]");
  if (compare) {
    const run = compare.querySelector("[data-run]");
    const picksList = compare.querySelector(".compare__picks");
    const picks = [...compare.querySelectorAll("[data-pick]")];
    const status = compare.querySelector("[data-status]");
    const work = compare.querySelector("[data-work]");
    const metric = compare.querySelector("[data-metric]");
    const side = (name) => {
      const root = compare.querySelector(`.spec[data-side="${name}"]`);
      return { box: root.querySelector(".spec__box"), digits: [...root.querySelectorAll("[data-digits]")], units: [...root.querySelectorAll("[data-unit]")] };
    };
    const sides = { before: side("before"), after: side("after") };
    const state = { before: "", after: "", unit: "", raf: 0, timer: 0, running: false };
    const seconds = (v, unit) => (unit === "ms" ? parseFloat(v) / 1000 : parseFloat(v));
    const show = (s, text) => s.digits.forEach((d) => { d.textContent = text; });
    const label = (text) => { run.textContent = text; };

    const rest = () => {
      cancelAnimationFrame(state.raf); clearTimeout(state.timer);
      state.running = false;
      compare.classList.remove("is-clearing");
      Object.entries(sides).forEach(([k, s]) => { s.box.style.setProperty("--p", 0); show(s, state[k]); });
      label("이 시간만큼 기다려 보기");
    };

    const load = (b) => {
      state.before = b.dataset.before; state.after = b.dataset.after; state.unit = b.dataset.unit;
      Object.values(sides).forEach((s) => s.units.forEach((u) => { u.textContent = state.unit; }));
      work.textContent = b.dataset.work; work.setAttribute("href", b.dataset.href);
      metric.textContent = b.dataset.metric;
      picks.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      rest();
    };

    const start = () => {
      rest();
      state.running = true;
      label("멈추기");
      const len = { before: seconds(state.before, state.unit) * 1000, after: seconds(state.after, state.unit) * 1000 };
      const d = { before: decimals(state.before), after: decimals(state.after) };
      const scale = state.unit === "ms" ? 1 : 0.001; // what one millisecond adds to the printed number
      const t0 = performance.now();
      if (status) status.textContent = "";
      const tick = (now) => {
        const t = now - t0;
        let open = false;
        Object.entries(sides).forEach(([k, s]) => {
          const x = Math.min(1, t / len[k]);
          s.box.style.setProperty("--p", reduce ? (x >= 1 ? 1 : 0) : x);
          show(s, x >= 1 ? state[k] : (t * scale).toFixed(d[k]));
          if (x < 1) open = true;
        });
        if (open) { state.raf = requestAnimationFrame(tick); return; }
        state.running = false;
        label("다시 기다려 보기");
        if (status) status.textContent = `고친 뒤는 ${state.after}${state.unit}, 고치기 전은 ${state.before}${state.unit} 만에 끝났습니다.`;
        state.timer = setTimeout(() => {
          compare.classList.add("is-clearing");
          state.timer = setTimeout(() => {
            Object.values(sides).forEach((s) => s.box.style.setProperty("--p", 0));
            compare.classList.remove("is-clearing");
          }, 520);
        }, 2200);
      };
      state.raf = requestAnimationFrame(tick);
    };

    if (run && picks.length) {
      const first = picks[0];
      state.before = first.dataset.before; state.after = first.dataset.after; state.unit = first.dataset.unit;
      run.hidden = false;
      if (picks.length > 1) picksList.hidden = false;
      run.addEventListener("click", () => (state.running ? rest() : start()));
      picks.forEach((b) => b.addEventListener("click", () => { load(b); start(); }));
    }
  }
})();
