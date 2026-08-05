/* =============================================================
   oSUMMIT 2027 — interactions
   nav · mobile menu · hero sound-cursor · countdown ·
   overview shader · voices stack · flip cards · map arcs · footer reveal
   All motion respects prefers-reduced-motion.
   ============================================================= */
(() => {
  "use strict";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));

  /* ---------- A · Nav: solid on scroll ---------- */
  const nav = $("#nav");
  const onScrollNav = () => nav.classList.toggle("is-scrolled", window.scrollY > 24);
  onScrollNav();
  window.addEventListener("scroll", onScrollNav, { passive: true });

  /* ---------- B · Hero parallax: text rows lag behind the image ----------
     Decent effect that plays out over the first 40% of the viewport: by the
     time you've scrolled 0.4×vh the parallax has fully resolved, then holds. */
  const heroMedia = $("#hero .hero__media");
  const heroInner = $("#hero .hero__inner");
  const heroVideo = $("#heroVideo");
  if (heroMedia && heroInner && !reduceMotion) {
    const SPAN = 0.40;       // effect resolves across the first 40% of the viewport
    const IMG_RATE = 0.12;   // image moves nearly with the page (the "motive")
    const TXT_RATE = 0.40;   // text shifts down → scrolls noticeably slower than the image
    let vh = window.innerHeight;
    let pTicking = false;
    const applyParallax = () => {
      pTicking = false;
      const maxY = vh * SPAN;
      const y = Math.min(window.scrollY, maxY);   // clamp so the effect resolves within 40% vh
      const p = maxY ? y / maxY : 0;              // 0 → 1
      heroMedia.style.transform = `translate3d(0, ${y * IMG_RATE}px, 0)`;
      heroInner.style.transform = `translate3d(0, ${y * TXT_RATE}px, 0)`;
      heroInner.style.opacity = String(Math.max(0, 1 - p * 0.85));
      // Video grows from 50% (at rest, top of page) to 100% across the same span
      if (heroVideo) heroVideo.style.transform = `scale(${0.5 + p * 0.5})`;
    };
    const onScrollParallax = () => { if (!pTicking) { pTicking = true; requestAnimationFrame(applyParallax); } };
    window.addEventListener("scroll", onScrollParallax, { passive: true });
    window.addEventListener("resize", () => { vh = window.innerHeight; applyParallax(); });
    applyParallax();
  }

  /* ---------- B1 · Overview parallax: content rises significantly as the
     section scrolls in. Progress runs from when the section's top sits at the
     bottom of the viewport (p=0) until it has travelled through the first 70%
     of the viewport (p=1). Heading and stats move at different rates for a
     layered, pronounced effect. */
  const overview = $("#overview");
  const overviewGrid = $("#overview .overview__grid");
  const overviewStats = $("#overview .stats");
  if (overview && overviewGrid && !reduceMotion) {
    const SPAN = 0.70;            // effect resolves across the first 70% of the viewport
    const GRID_SHIFT = 160;       // px the heading/body rise (significant)
    const STATS_SHIFT = 90;       // px the stats rise (faster → layered)
    const clamp01 = (n) => (n < 0 ? 0 : n > 1 ? 1 : n);
    const easeOut = (t) => 1 - (1 - t) * (1 - t);
    let vh = window.innerHeight;
    let oTicking = false;
    const applyOverview = () => {
      oTicking = false;
      const top = overview.getBoundingClientRect().top;
      const range = vh * SPAN;
      const p = easeOut(clamp01((vh - top) / range));   // 0 → 1 as it scrolls in
      overviewGrid.style.transform = `translate3d(0, ${(1 - p) * GRID_SHIFT}px, 0)`;
      overviewGrid.style.opacity = String(0.2 + p * 0.8);
      if (overviewStats) overviewStats.style.transform = `translate3d(0, ${(1 - p) * STATS_SHIFT}px, 0)`;
    };
    const onScrollOverview = () => { if (!oTicking) { oTicking = true; requestAnimationFrame(applyOverview); } };
    window.addEventListener("scroll", onScrollOverview, { passive: true });
    window.addEventListener("resize", () => { vh = window.innerHeight; applyOverview(); });
    applyOverview();
  }

  /* ---------- B2 · Motto section: scroll-pinned image reveal ----------
     Pin track = 1650px (CSS). Progress p = how far scrolled into the section.
     Images stack by z-index (05 base, then 10/15/17/20/25/30). Each higher
     layer starts fully transparent and fades to opaque, revealing it on top.
     The stage stays pinned for the whole track, so every fade below happens
     pinned — including a final 400px hold on the fully-revealed img30
     before the section releases into the next one.
       p    0 →  100 : HERO_desktop_10 transparency 100% → 0%.
       p  100 →  300 : HERO_desktop_15 transparency 100% → 0%.
       p  300 →  500 : HERO_desktop_17 transparency 100% → 0%.
       p  500 →  750 : HERO_desktop_20 transparency 100% → 0%.
       p  750 → 1000 : HERO_desktop_25 transparency 100% → 0%.
       p 1000 → 1250 : HERO_desktop_30 transparency 100% → 0%.
       p 1250 → 1650 : hold — img30 stays fully visible before release.
     HERO_desktop_05 stays the visible base throughout. */
  const motto = $("#motto");
  if (motto && !reduceMotion) {
    const img10 = $("#mottoImg10");
    const img15 = $("#mottoImg15");
    const img17 = $("#mottoImg17");
    const img20 = $("#mottoImg20");
    const img25 = $("#mottoImg25");
    const img30 = $("#mottoImg30");
    const FADE10 = 100;   // px to reveal img10
    const FADE15 = 200;   // px to reveal img15
    const FADE17 = 200;   // px to reveal img17
    const FADE20 = 250;   // px to reveal img20
    const FADE25 = 250;   // px to reveal img25
    const FADE30 = 250;   // px to reveal img30
    const START15 = FADE10;                     // 100
    const START17 = START15 + FADE15;            // 300
    const START20 = START17 + FADE17;            // 500
    const START25 = START20 + FADE20;            // 750
    const START30 = START25 + FADE25;            // 1000
    const clamp01 = (n) => (n < 0 ? 0 : n > 1 ? 1 : n);

    /* Flashlight reveal: over the first FLASH share of each image's own
       fade-in, a soft radial "beam" snaps open from the centre (quick,
       eased-back overshoot for a minimal bounce) instead of the image just
       materialising uniformly, with a brief brightness flare that settles
       back to normal as the beam finishes opening. Skips img05, which is
       the always-visible base layer. */
    const FLASH = 0.12;
    const easeOutBackSoft = (x) => {
      const c1 = 1.2, c3 = c1 + 1;
      return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
    };
    const applyFlash = (img, t) => {
      if (t <= 0 || t >= FLASH) {
        img.style.maskImage = img.style.webkitMaskImage = "";
        img.style.filter = "";
        return;
      }
      const ft = t / FLASH;
      const eased = Math.max(0, easeOutBackSoft(ft));
      const radius = eased * 70;
      const feather = 18;
      const grad = `radial-gradient(circle at 50% 50%, #fff 0%, #fff ${radius}%, transparent ${Math.min(100, radius + feather)}%)`;
      img.style.maskImage = grad;
      img.style.webkitMaskImage = grad;
      img.style.filter = `brightness(${(1 + 0.9 * (1 - ft)).toFixed(3)})`;
    };

    let mTicking = false;
    const applyMotto = () => {
      mTicking = false;
      const p = window.scrollY - motto.offsetTop;
      const t10 = clamp01(p / FADE10);
      const t15 = clamp01((p - START15) / FADE15);
      const t17 = clamp01((p - START17) / FADE17);
      const t20 = clamp01((p - START20) / FADE20);
      const t25 = clamp01((p - START25) / FADE25);
      const t30 = clamp01((p - START30) / FADE30);
      img10.style.opacity = String(t10);
      img15.style.opacity = String(t15);
      img17.style.opacity = String(t17);
      img20.style.opacity = String(t20);
      img25.style.opacity = String(t25);
      img30.style.opacity = String(t30);
      applyFlash(img10, t10);
      applyFlash(img15, t15);
      applyFlash(img17, t17);
      applyFlash(img20, t20);
      applyFlash(img25, t25);
      applyFlash(img30, t30);
    };
    const onScrollMotto = () => { if (!mTicking) { mTicking = true; requestAnimationFrame(applyMotto); } };
    window.addEventListener("scroll", onScrollMotto, { passive: true });
    window.addEventListener("resize", applyMotto);
    applyMotto();

    /* Ease-in handoff: once img30 finishes revealing (p 1250, just before the
       pinned hold), damp forward wheel/trackpad scrolling across a short zone
       so the facts section below eases into focus at a slowed-down speed
       instead of snapping to full scroll speed the instant the pin releases.
       Speed ramps from MIN_FACTOR up to normal (ease-in curve) as the zone
       completes. Touch devices keep native momentum scrolling. */
    if (!isTouch) {
      const SLOW_ZONE = 30;       // px of scroll distance the deceleration spans
      const MIN_FACTOR = 0.16;    // scroll speed multiplier at the start of the zone
      const easeIn = (t) => t * t;
      let virtualY = window.scrollY;
      let wRaf = null;
      const settleWheel = () => { window.scrollTo(0, virtualY); wRaf = null; };
      window.addEventListener("wheel", (e) => {
        virtualY = window.scrollY;
        const zoneStart = motto.offsetTop + START30 + FADE30;
        const zoneEnd = zoneStart + SLOW_ZONE;
        if (e.deltaY <= 0 || virtualY < zoneStart || virtualY >= zoneEnd) return;
        const t = (virtualY - zoneStart) / SLOW_ZONE;
        const factor = MIN_FACTOR + (1 - MIN_FACTOR) * easeIn(t);
        e.preventDefault();
        virtualY = Math.min(zoneEnd, virtualY + e.deltaY * factor);
        if (!wRaf) wRaf = requestAnimationFrame(settleWheel);
      }, { passive: false });
    }
  }

  /* ---------- A · Slide-in drawer menu (ref: animated-menu) ---------- */
  const toggle = $("#navToggle");
  const drawer = $("#navDrawer");
  const scrim = $("#navScrim");
  const closeBtn = $("#navClose");
  const isOpen = () => document.body.classList.contains("menu-open");
  let lastFocus = null;

  const setMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    drawer.setAttribute("aria-hidden", String(!open));
    drawer.style.transform = "";          // clear any drag offset
    if (open) {
      lastFocus = document.activeElement;
      const first = $(".nav__drawer-list a", drawer);
      if (first) first.focus();
    } else if (lastFocus) {
      lastFocus.focus();
    }
  };

  toggle.addEventListener("click", () => setMenu(!isOpen()));
  closeBtn.addEventListener("click", () => setMenu(false));
  scrim.addEventListener("click", () => setMenu(false));
  $$("a", drawer).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) setMenu(false);
    // basic focus trap inside the open drawer
    if (e.key === "Tab" && isOpen()) {
      const f = $$("a[href], button", drawer).filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* Drag-to-close (pointer): swipe the drawer left past a threshold */
  let dragStartX = null, dragging = false, dragX = 0;
  const drawerW = () => drawer.offsetWidth || 320;
  drawer.addEventListener("pointerdown", (e) => { dragStartX = e.clientX; dragging = false; dragX = 0; });
  drawer.addEventListener("pointermove", (e) => {
    if (dragStartX === null) return;
    const dx = e.clientX - dragStartX;
    if (!dragging && dx < -10) { dragging = true; drawer.classList.add("is-dragging"); }
    if (dragging) { dragX = Math.max(-drawerW(), Math.min(0, dx)); drawer.style.transform = `translateX(${dragX}px)`; }
  });
  const endDrag = () => {
    if (dragStartX === null) return;
    if (dragging) {
      drawer.classList.remove("is-dragging");
      drawer.style.transform = "";
      if (dragX < -90) setMenu(false);
    }
    dragStartX = null; dragging = false; dragX = 0;
  };
  drawer.addEventListener("pointerup", endDrag);
  drawer.addEventListener("pointercancel", endDrag);

  /* ---------- B · Hero sound-toggle cursor (signature) ---------- */
  const hero = $("#hero");
  const cursor = $("#soundCursor");
  const cursorIcon = $("#soundCursorIcon");
  const fallback = $("#soundFallback");
  const fallbackIcon = $("#soundFallbackIcon");
  const video = $("#heroVideo");
  const SOUND_ON_ICON = "img/navigation%20---%20CTA%20--%20Sound%20on.svg";
  const SOUND_OFF_ICON = "img/navigation%20---%20CTA%20--%20Sound%20off.svg";
  let soundOn = false;

  const applySound = () => {
    if (video) video.muted = !soundOn;
    if (video && soundOn && video.paused) video.play().catch(() => {});
    cursor.classList.toggle("is-on", soundOn);
    const icon = soundOn ? SOUND_OFF_ICON : SOUND_ON_ICON;
    if (cursorIcon) cursorIcon.src = icon;
    if (fallbackIcon) fallbackIcon.src = icon;
    fallback.setAttribute("aria-pressed", String(soundOn));
  };
  const toggleSound = () => { soundOn = !soundOn; applySound(); };

  if (isTouch || reduceMotion) {
    // Fallback: a plain, always-visible mute button; no cursor hijack.
    fallback.style.display = "grid";
    fallback.addEventListener("click", toggleSound);
  } else {
    hero.classList.add("cursor-active");
    hero.addEventListener("pointerenter", () => cursor.classList.add("is-visible"));
    hero.addEventListener("pointerleave", () => cursor.classList.remove("is-visible"));
    hero.addEventListener("pointermove", (e) => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
    });
    // Click anywhere in the hero (but not on links/buttons) toggles sound.
    hero.addEventListener("click", (e) => {
      if (e.target.closest("a, button")) return;
      toggleSound();
    });
  }
  applySound();

  /* ---------- A4 · Facts section: custom cursor per row ----------
     Desktop only. While the pointer is over a row, the native cursor is
     hidden and that row's replacement image is attached to the pointer with
     its left-bottom edge at the original cursor position; it follows the
     pointer until mouseleave, which restores the native cursor. */
  if (!isTouch) {
    const FACTS_CURSORS = [
      { row: "companies", cursor: "#factsCursor" },
      { row: "speakers", cursor: "#factsCursorB" },
      { row: "visitors", cursor: "#factsCursorC" },
      { row: "tracks", cursor: "#factsCursorD" },
    ];
    FACTS_CURSORS.forEach(({ row, cursor }) => {
      const rowEl = $(`[data-cursor-swap="${row}"]`);
      const cursorEl = $(cursor);
      if (!rowEl || !cursorEl) return;
      const moveFactsCursor = (e) => {
        cursorEl.style.left = e.clientX + "px";
        cursorEl.style.top = e.clientY + "px";
      };
      rowEl.addEventListener("mouseenter", (e) => {
        rowEl.classList.add("is-cursor-hidden");
        cursorEl.classList.add("is-visible");
        moveFactsCursor(e);
      });
      rowEl.addEventListener("mousemove", moveFactsCursor);
      rowEl.addEventListener("mouseleave", () => {
        rowEl.classList.remove("is-cursor-hidden");
        cursorEl.classList.remove("is-visible");
      });
    });
  }

  /* ---------- B · Countdown to 24 Jul 2027, 09:30 ---------- */
  const target = new Date(2027, 6, 24, 9, 30, 0).getTime();
  const cd = {
    days: $('[data-cd="days"]'), hours: $('[data-cd="hours"]'),
    mins: $('[data-cd="mins"]'), secs: $('[data-cd="secs"]'),
  };
  const pad = (n) => String(n).padStart(2, "0");
  const tick = () => {
    let diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 86400000); diff -= d * 86400000;
    const h = Math.floor(diff / 3600000); diff -= h * 3600000;
    const m = Math.floor(diff / 60000); diff -= m * 60000;
    const s = Math.floor(diff / 1000);
    if (cd.days) cd.days.textContent = d;
    if (cd.hours) cd.hours.textContent = pad(h);
    if (cd.mins) cd.mins.textContent = pad(m);
    if (cd.secs) cd.secs.textContent = pad(s);
  };
  tick();
  setInterval(tick, 1000);

  /* ---------- D · Voices: scroll-stacked cards ---------- */
  const voiceCards = $$(".voice-card");
  if (voiceCards.length && !reduceMotion) {
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 76;
    const stickyTop = navH + window.innerHeight * 0.04;
    let ticking = false;
    const update = () => {
      ticking = false;
      voiceCards.forEach((card, i) => {
        // how many later cards have reached the sticky line and stacked on top
        let above = 0;
        for (let j = i + 1; j < voiceCards.length; j++) {
          if (voiceCards[j].getBoundingClientRect().top <= stickyTop + 2) above++;
        }
        const scale = Math.max(0.86, 1 - above * 0.045);
        const lift = above * -10;
        card.style.transform = `translateY(${lift}px) scale(${scale})`;
        card.style.opacity = String(Math.max(0.5, 1 - above * 0.14));
      });
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  /* ---------- C1 · Summit voices: speaker carousel ---------- */
  const svTrack = $("#summitvoicesTrack");
  if (svTrack) {
    const svViewport = svTrack.parentElement;
    const svCards = $$(".summitvoices__card", svTrack);
    const svPrev = $("#summitvoicesPrev");
    const svNext = $("#summitvoicesNext");

    const svUpdateNav = () => {
      svPrev.disabled = svViewport.scrollLeft <= 4;
      svNext.disabled = svViewport.scrollLeft >= svViewport.scrollWidth - svViewport.clientWidth - 4;
    };

    const svUpdateActive = () => {
      const center = svViewport.scrollLeft + svViewport.clientWidth / 2;
      let closest = svCards[0];
      let closestDist = Infinity;
      svCards.forEach((card) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(cardCenter - center);
        if (dist < closestDist) { closestDist = dist; closest = card; }
      });
      svCards.forEach((card) => card.classList.toggle("is-active", card === closest));
    };

    const svScrollBy = (dir) => {
      const step = (svCards[0]?.offsetWidth || 320) + 24;
      svViewport.scrollBy({ left: dir * step, behavior: reduceMotion ? "auto" : "smooth" });
    };

    svPrev.addEventListener("click", () => svScrollBy(-1));
    svNext.addEventListener("click", () => svScrollBy(1));

    let svTicking = false;
    svViewport.addEventListener("scroll", () => {
      if (!svTicking) {
        svTicking = true;
        requestAnimationFrame(() => { svUpdateNav(); svUpdateActive(); svTicking = false; });
      }
    }, { passive: true });
    window.addEventListener("resize", () => { svUpdateNav(); svUpdateActive(); });

    svUpdateNav();
  }

  /* ---------- E · Flip cards: tap + keyboard ---------- */
  $$(".flip").forEach((flip) => {
    const flipIt = () => flip.classList.toggle("is-flipped");
    flip.addEventListener("click", flipIt);
    flip.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flipIt(); }
    });
  });

  /* ---------- J · Map arcs: dash-draw when in view ---------- */
  const mapSvg = $("#mapSvg");
  if (mapSvg) {
    const arcs = $$("[data-arc]", mapSvg);
    arcs.forEach((p) => {
      const len = p.getTotalLength();
      p.style.setProperty("--len", len);
    });
    if (reduceMotion) {
      arcs.forEach((p) => p.classList.add("animate"));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            arcs.forEach((p) => p.classList.add("animate"));
            io.disconnect();
          }
        });
      }, { threshold: 0.3 });
      io.observe(mapSvg);
    }
  }

  /* ---------- J2 · Year's facts: count-up on hover (Section 008) ---------- */
  const COUNT_WEIGHT_FROM = 300;
  const COUNT_WEIGHT_TO = 700;
  const COUNT_TRACKING_FROM = -12;  // % — start
  const COUNT_TRACKING_MID = 20;    // % — reached at COUNT_TRACKING_MID_AT
  const COUNT_TRACKING_TO = 10;     // % — end
  const COUNT_TRACKING_MID_AT = 0.6; // 60% through the animation
  $$(".yearfacts__row").forEach((row) => {
    const numEl = $(".yearfacts__count-num", row);
    if (!numEl) return;
    const target = parseInt(numEl.dataset.countTarget, 10) || 0;
    if (reduceMotion) {
      numEl.textContent = target;
      numEl.style.fontWeight = COUNT_WEIGHT_TO;
      numEl.style.letterSpacing = `${COUNT_TRACKING_TO / 100}em`;
      return;
    }

    const DURATION = 1100;
    const ease = (t) => 1 - Math.pow(1 - t, 5); // quick out of the gate, decent ease-out tail
    const easeSoft = (t) => 1 - Math.pow(1 - t, 8); // gentler landing — slows down more at the very end
    const trackingAt = (t) => {
      if (t < COUNT_TRACKING_MID_AT) {
        const segT = t / COUNT_TRACKING_MID_AT;
        return COUNT_TRACKING_FROM + (COUNT_TRACKING_MID - COUNT_TRACKING_FROM) * ease(segT);
      }
      const segT = (t - COUNT_TRACKING_MID_AT) / (1 - COUNT_TRACKING_MID_AT);
      return COUNT_TRACKING_MID + (COUNT_TRACKING_TO - COUNT_TRACKING_MID) * easeSoft(segT);
    };
    let frame = null;

    const animate = () => {
      cancelAnimationFrame(frame);
      const start = performance.now();
      const step = (now) => {
        const t = Math.min((now - start) / DURATION, 1);
        const eased = ease(t);
        numEl.textContent = Math.round(target * eased);
        numEl.style.fontWeight = Math.round(COUNT_WEIGHT_FROM + (COUNT_WEIGHT_TO - COUNT_WEIGHT_FROM) * eased);
        numEl.style.letterSpacing = `${trackingAt(t) / 100}em`;
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    row.addEventListener("mouseenter", animate);
    row.addEventListener("focus", animate);
  });

  /* ---------- K · Footer image slide-in ---------- */
  const footerImage = $("#footerImage");
  if (footerImage && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) footerImage.classList.add("is-revealed"); });
    }, { threshold: 0.25 });
    io.observe(footerImage);
  } else if (footerImage) {
    footerImage.classList.add("is-revealed");
  }
})();
