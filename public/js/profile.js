(() => {
  document.documentElement.classList.add("js");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const progress = document.querySelector("[data-progress]");
  const timeline = document.querySelector("[data-timeline]");
  const line = document.querySelector("[data-timeline-line]");

  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    if (progress) progress.style.transform = `scaleX(${ratio})`;
    if (timeline && line) {
      const rect = timeline.getBoundingClientRect();
      const visible = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (rect.height + window.innerHeight * 0.2)));
      line.style.transform = `scaleY(${visible})`;
    }
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const explorer = document.querySelector("[data-explorer]");
  if (explorer) {
    explorer.classList.add("is-enhanced");
    const tabs = [...explorer.querySelectorAll("[role='tab']")];
    const panels = [...explorer.querySelectorAll("[role='tabpanel']")];
    const activate = (id) => {
      tabs.forEach((tab) => {
        const on = tab.dataset.panel === id;
        tab.classList.toggle("is-active", on);
        tab.setAttribute("aria-selected", on ? "true" : "false");
      });
      panels.forEach((panel) => panel.classList.toggle("is-active", panel.dataset.panel === id));
    };
    tabs.forEach((tab) => tab.addEventListener("click", () => activate(tab.dataset.panel)));
  }

  const marquee = document.querySelector("[data-marquee]");
  const toggle = document.querySelector("[data-marquee-toggle]");
  if (marquee && toggle) {
    toggle.addEventListener("click", () => {
      const paused = marquee.classList.toggle("is-paused");
      toggle.textContent = paused ? toggle.dataset.play : toggle.dataset.pause;
      const aria = paused ? toggle.dataset.playAria : toggle.dataset.pauseAria;
      if (aria) toggle.setAttribute("aria-label", aria);
    });
  }

  if (!reduce) {
    const reveals = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });
    reveals.forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i % 4, 3) * 70}ms`;
      io.observe(el);
    });

    const impact = document.querySelector("[data-impact]");
    if (impact) {
      const counts = [...impact.querySelectorAll("[data-count]")];
      const countIo = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        counts.forEach((node) => {
          const end = Number(node.dataset.count);
          const start = performance.now();
          const tick = (now) => {
            const t = Math.min(1, (now - start) / 900);
            node.textContent = String(Math.round(end * t));
            if (t < 1) requestAnimationFrame(tick);
            else node.textContent = String(end);
          };
          requestAnimationFrame(tick);
          window.setTimeout(() => {
            node.textContent = String(end);
          }, 1200);
        });
        countIo.disconnect();
      }, { threshold: 0.4 });
      countIo.observe(impact);
    }

    if (window.matchMedia("(hover: hover)").matches) {
      document.querySelectorAll(".hero, .section-ink").forEach((panel) => {
        panel.addEventListener("pointermove", (event) => {
          const rect = panel.getBoundingClientRect();
          panel.style.setProperty("--mx", `${event.clientX - rect.left}px`);
          panel.style.setProperty("--my", `${event.clientY - rect.top}px`);
        });
      });
    }
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-in"));
  }
})();
