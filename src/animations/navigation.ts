"use client";

import { gsap, ScrollTrigger, EASE } from "@/lib/gsap";
import { magnetic } from "@/lib/motion";
import { on, onEnter } from "@/lib/events";
import { getLenis, scrollToSection } from "@/lib/lenis";
import { CHAPTERS } from "@/lib/chapters";

/* --------------------------------------------------------------------------
   Navigation
   Chrome, not film. Everything here stays quiet: a wordmark, five labels, one
   action, and a colour that keeps itself readable as the page changes value
   underneath it. The single expressive move is the underline, which draws from
   the left and retracts to the right, so the gesture is never a mirror of itself.
   -------------------------------------------------------------------------- */

/** The bar only ever sits on one of two grounds. */
const INK = "#0e1315";
const PAPER = "#f4f1ea";

type Theme = "light" | "dark";

export function initNavigation(root: HTMLElement): () => void {
  const q = gsap.utils.selector(root);

  const mark = q<HTMLElement>("[data-nav-mark]")[0];
  const wordmark = q<HTMLElement>("[data-nav-wordmark]")[0];
  const chapterEl = q<HTMLElement>("[data-nav-chapter]")[0];
  const links = q<HTMLElement>("[data-nav-link]");
  const labels = q<HTMLElement>("[data-nav-label]");
  const rules = q<HTMLElement>("[data-nav-rule]");
  const ctaWrap = q<HTMLElement>("[data-nav-cta-wrap]");
  const cta = q<HTMLElement>("[data-nav-cta]")[0];
  const ctaRing = q<HTMLElement>("[data-cta-ring]")[0];
  const ctaArrow = q<SVGElement>("[data-cta-arrow]");
  const hair = q<HTMLElement>("[data-nav-hair]")[0];
  const toggle = q<HTMLElement>("[data-menu-toggle]")[0];
  const toggleLabel = q<HTMLElement>("[data-menu-toggle-label]")[0];
  const panel = q<HTMLElement>("[data-menu-panel]")[0];
  const menuLinks = q<HTMLElement>("[data-menu-link]");
  const menuLines = q<HTMLElement>("[data-menu-line]");
  const menuFoot = q<HTMLElement>("[data-menu-foot]");

  /** Shared between the theme observer and the menu, which overrides it. */
  let theme: Theme = "dark";
  let menuOpen = false;
  /** Survives a breakpoint change: the bar only ever assembles itself once. */
  let entered = false;

  const paint = (duration: number) => {
    gsap.to(root, {
      color: menuOpen || theme === "dark" ? PAPER : INK,
      duration,
      ease: EASE.tick,
      overwrite: "auto",
    });
  };

  /* ---------------------------------------------------------------- theme --
     The one place in the project allowed to look outside its own root: the bar
     has to know what value the page holds 40px from the top, and that
     information lives on the chapters, not here. */
  function observeTheme(duration: number): () => void {
    const triggers: ScrollTrigger[] = [];

    // Sibling chapters may still be mounting on the first client frame.
    const frame = requestAnimationFrame(() => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-theme]"));

      for (const section of sections) {
        const value: Theme = section.dataset.theme === "light" ? "light" : "dark";
        const adopt = () => {
          theme = value;
          paint(duration);
        };

        triggers.push(
          ScrollTrigger.create({
            trigger: section,
            start: "top 40px",
            end: "bottom 40px",
            onEnter: adopt,
            onEnterBack: adopt,
          }),
        );
      }

      paint(0);
    });

    return () => {
      cancelAnimationFrame(frame);
      for (const t of triggers) t.kill();
    };
  }

  /* ------------------------------------------------------- scrolled state --
     A hairline appears under the bar once the hero is behind you. It draws from
     the left and, like the link underline, leaves from the other end. */
  function observeScrolled(): () => void {
    if (!hair) return () => {};
    gsap.set(hair, { scaleX: 0, transformOrigin: "left center" });

    const st = ScrollTrigger.create({
      trigger: document.body,
      start: 90,
      end: "max",
      onEnter: () =>
        gsap.to(hair, {
          scaleX: 1,
          transformOrigin: "left center",
          duration: 0.7,
          ease: EASE.wipe,
          overwrite: true,
        }),
      onLeaveBack: () =>
        gsap.to(hair, {
          scaleX: 0,
          transformOrigin: "right center",
          duration: 0.45,
          ease: EASE.fall,
          overwrite: true,
        }),
    });

    return () => st.kill();
  }

  /* ------------------------------------------------------ chapter readout -- */
  function observeChapter(animated: boolean): () => void {
    if (!chapterEl) return () => {};

    return on("wa:chapter", (index) => {
      const chapter = CHAPTERS.find((c) => c.index === index);
      if (!chapter) return;

      const next = `${chapter.index} — ${chapter.name}`;
      if (chapterEl.textContent === next) return;

      if (!animated) {
        chapterEl.textContent = next;
        return;
      }

      gsap
        .timeline()
        .to(chapterEl, { yPercent: -120, duration: 0.26, ease: EASE.fall, overwrite: true })
        .add(() => {
          chapterEl.textContent = next;
        })
        .fromTo(chapterEl, { yPercent: 120 }, { yPercent: 0, duration: 0.55, ease: EASE.wipe });
    });
  }

  /* ------------------------------------------------------------- entrance --
     Wordmark first, then the coordinate line, then the labels, then the action.
     Nothing arrives together; the bar assembles itself. */
  function playEntrance(): () => void {
    // Dragging the window across 1024px re-runs this branch. Replaying the
    // entrance there would blank the bar for the length of the fallback timer.
    if (entered) {
      gsap.set(q<HTMLElement>("[data-anim-hidden]"), { opacity: 1, y: 0, yPercent: 0 });
      return () => {};
    }

    gsap.set(q<HTMLElement>("[data-anim-hidden]"), { opacity: 0 });
    if (wordmark) gsap.set(wordmark, { yPercent: 118 });
    if (chapterEl) gsap.set(chapterEl, { yPercent: 118 });
    if (links.length) gsap.set(links, { y: -14 });
    if (toggle) gsap.set(toggle, { y: -12 });
    if (ctaWrap.length) gsap.set(ctaWrap, { y: 12 });

    let tl: gsap.core.Timeline | null = null;

    const off = onEnter(() => {
      entered = true;
      tl = gsap.timeline({ defaults: { ease: EASE.rise } });
      if (wordmark) tl.to(wordmark, { yPercent: 0, opacity: 1, duration: 1.05, ease: EASE.wipe }, 0);
      if (chapterEl) {
        tl.to(chapterEl, { yPercent: 0, opacity: 1, duration: 0.95, ease: EASE.wipe }, 0.16);
      }
      if (links.length) tl.to(links, { y: 0, opacity: 1, duration: 0.85, stagger: 0.06 }, 0.3);
      if (toggle) tl.to(toggle, { y: 0, opacity: 1, duration: 0.75 }, 0.3);
      if (ctaWrap.length) tl.to(ctaWrap, { y: 0, opacity: 1, duration: 0.95 }, 0.64);
    });

    return () => {
      off();
      tl?.kill();
    };
  }

  /* --------------------------------------------------------- desktop hover -- */
  function wireDesktop(): () => void {
    const cleanups: Array<() => void> = [];

    links.forEach((link, i) => {
      const label = labels[i];
      const rule = rules[i];
      if (!label || !rule) return;

      gsap.set(rule, { scaleX: 0, transformOrigin: "left center" });

      // Draws from the left, retracts to the right. The asymmetry is the point.
      const enter = () => {
        gsap.to(rule, {
          scaleX: 1,
          transformOrigin: "left center",
          duration: 0.42,
          ease: EASE.tick,
          overwrite: true,
        });
        gsap.to(label, { y: -2, duration: 0.34, ease: EASE.tick, overwrite: true });
      };
      const leave = () => {
        gsap.to(rule, {
          scaleX: 0,
          transformOrigin: "right center",
          duration: 0.38,
          ease: EASE.tick,
          overwrite: true,
        });
        gsap.to(label, { y: 0, duration: 0.42, ease: EASE.tick, overwrite: true });
      };
      const click = (event: MouseEvent) => {
        const href = link.getAttribute("href");
        if (!href) return;
        event.preventDefault();
        scrollToSection(href);
      };

      link.addEventListener("pointerenter", enter);
      link.addEventListener("pointerleave", leave);
      link.addEventListener("focus", enter);
      link.addEventListener("blur", leave);
      link.addEventListener("click", click);

      cleanups.push(() => {
        link.removeEventListener("pointerenter", enter);
        link.removeEventListener("pointerleave", leave);
        link.removeEventListener("focus", enter);
        link.removeEventListener("blur", leave);
        link.removeEventListener("click", click);
      });
    });

    if (cta) {
      const arrow = ctaArrow[0];
      if (ctaRing) gsap.set(ctaRing, { opacity: 0.38 });

      const enter = () => {
        if (ctaRing) {
          gsap.to(ctaRing, {
            scale: 1.07,
            opacity: 1,
            duration: 0.42,
            ease: EASE.tick,
            overwrite: true,
          });
        }
        if (arrow) {
          gsap.to(arrow, {
            rotate: -45,
            x: 3,
            y: -3,
            duration: 0.45,
            ease: EASE.tick,
            overwrite: true,
          });
        }
      };
      const leave = () => {
        if (ctaRing) {
          gsap.to(ctaRing, {
            scale: 1,
            opacity: 0.38,
            duration: 0.5,
            ease: EASE.tick,
            overwrite: true,
          });
        }
        if (arrow) {
          gsap.to(arrow, { rotate: 0, x: 0, y: 0, duration: 0.5, ease: EASE.tick, overwrite: true });
        }
      };
      const click = (event: MouseEvent) => {
        const href = cta.getAttribute("href");
        if (!href) return;
        event.preventDefault();
        scrollToSection(href);
      };

      cta.addEventListener("pointerenter", enter);
      cta.addEventListener("pointerleave", leave);
      cta.addEventListener("focus", enter);
      cta.addEventListener("blur", leave);
      cta.addEventListener("click", click);
      cleanups.push(magnetic(cta, { strength: 0.26, radius: 1.5 }));

      cleanups.push(() => {
        cta.removeEventListener("pointerenter", enter);
        cta.removeEventListener("pointerleave", leave);
        cta.removeEventListener("focus", enter);
        cta.removeEventListener("blur", leave);
        cta.removeEventListener("click", click);
        gsap.set(cta, { x: 0, y: 0 });
      });
    }

    return () => {
      for (const fn of cleanups) fn();
    };
  }

  /* ----------------------------------------------------------------- menu --
     Full-bleed panel wiped down from the top edge, links pushed up from behind
     their own masks. Lenis is stopped while it is open so the film cannot creep
     along underneath the fingers. */
  function wireMenu(animated: boolean): () => void {
    if (!panel || !toggle || !toggleLabel) return () => {};

    const cleanups: Array<() => void> = [];
    let tl: gsap.core.Timeline | null = null;
    let pending = 0;

    const build = () => {
      const t = gsap.timeline({ paused: true });
      t.fromTo(
        panel,
        { clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: EASE.wipe },
      );
      if (menuLines.length) {
        t.fromTo(
          menuLines,
          { yPercent: 120 },
          { yPercent: 0, duration: 0.9, stagger: 0.07, ease: EASE.wipe },
          0.28,
        );
      }
      if (menuFoot.length) {
        t.fromTo(
          menuFoot,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.6, ease: EASE.glide },
          0.58,
        );
      }
      return t;
    };

    const swapToggleLabel = (text: string) => {
      if (!animated) {
        toggleLabel.textContent = text;
        return;
      }
      gsap
        .timeline()
        .to(toggleLabel, { opacity: 0, y: -7, duration: 0.13, ease: EASE.tick, overwrite: true })
        .add(() => {
          toggleLabel.textContent = text;
        })
        .fromTo(
          toggleLabel,
          { opacity: 0, y: 7 },
          { opacity: 1, y: 0, duration: 0.22, ease: EASE.tick },
        );
    };

    const setOpen = (next: boolean) => {
      if (next === menuOpen) return;
      menuOpen = next;

      toggle.setAttribute("aria-expanded", String(next));
      panel.setAttribute("aria-hidden", String(!next));
      // A clipped panel is still tabbable without this; inert takes the whole
      // subtree out of the focus order while it is off screen.
      panel.toggleAttribute("inert", !next);
      swapToggleLabel(next ? "CLOSE" : "MENU");
      paint(animated ? 0.3 : 0);

      const lenis = getLenis();
      if (next) {
        lenis?.stop();
        document.documentElement.style.overflow = "hidden";
      } else {
        lenis?.start();
        document.documentElement.style.overflow = "";
      }

      if (!animated) {
        gsap.set(panel, {
          clipPath: next ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
          pointerEvents: next ? "auto" : "none",
        });
        if (menuLines.length) gsap.set(menuLines, { yPercent: 0 });
        if (menuFoot.length) gsap.set(menuFoot, { opacity: 1, y: 0 });
        return;
      }

      if (!tl) tl = build();
      gsap.set(panel, { pointerEvents: next ? "auto" : "none" });
      if (next) tl.timeScale(1).play();
      else tl.timeScale(1.55).reverse();
    };

    const onToggle = () => setOpen(!menuOpen);
    toggle.addEventListener("click", onToggle);
    cleanups.push(() => toggle.removeEventListener("click", onToggle));

    for (const link of menuLinks) {
      const click = (event: MouseEvent) => {
        const href = link.getAttribute("href");
        event.preventDefault();
        setOpen(false);
        if (!href) return;
        window.clearTimeout(pending);
        // Let the panel clear the frame before the page starts travelling.
        pending = window.setTimeout(() => scrollToSection(href), animated ? 380 : 0);
      };
      link.addEventListener("click", click);
      cleanups.push(() => link.removeEventListener("click", click));
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !menuOpen) return;
      setOpen(false);
      toggle.focus();
    };
    document.addEventListener("keydown", onKey);
    cleanups.push(() => document.removeEventListener("keydown", onKey));

    // Crossing to desktop tears this branch down; the panel must not be left open.
    cleanups.push(() => {
      window.clearTimeout(pending);
      if (menuOpen) {
        menuOpen = false;
        getLenis()?.start();
        document.documentElement.style.overflow = "";
      }
      tl?.kill();
      gsap.set(panel, { clipPath: "inset(0% 0% 100% 0%)", pointerEvents: "none" });
      panel.setAttribute("aria-hidden", "true");
      panel.toggleAttribute("inert", true);
      toggle.setAttribute("aria-expanded", "false");
      toggleLabel.textContent = "MENU";
      gsap.set(toggleLabel, { opacity: 1, y: 0 });
      paint(0);
    });

    return () => {
      for (const fn of cleanups) fn();
    };
  }

  /* ------------------------------------------------------------- wordmark --
     Returns to the head of the film rather than jumping to a hash. */
  function wireMark(): () => void {
    if (!mark) return () => {};
    const click = (event: MouseEvent) => {
      event.preventDefault();
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(0, { duration: 1.4 });
      else window.scrollTo({ top: 0, behavior: "smooth" });
    };
    mark.addEventListener("click", click);
    return () => mark.removeEventListener("click", click);
  }

  const mm = gsap.matchMedia();

  mm.add(
    {
      desktop: "(min-width: 1024px)",
      mobile: "(max-width: 1023px)",
      reduced: "(prefers-reduced-motion: reduce)",
    },
    (ctx) => {
      const { desktop, reduced } = ctx.conditions as {
        desktop: boolean;
        mobile: boolean;
        reduced: boolean;
      };

      const cleanups: Array<() => void> = [];

      if (reduced) {
        // The bar is information, not spectacle: it simply exists, correctly
        // coloured. The colour observer still runs, because without it the nav
        // would sit ink-on-ink over the light chapters.
        gsap.set(q<HTMLElement>("[data-anim-hidden]"), {
          opacity: 1,
          clearProps: "transform",
        });
        cleanups.push(observeTheme(0));
        cleanups.push(observeChapter(false));
        cleanups.push(wireMark());
        if (!desktop) cleanups.push(wireMenu(false));
        return () => {
          for (const fn of cleanups) fn();
        };
      }

      cleanups.push(observeTheme(0.42));
      cleanups.push(observeScrolled());
      cleanups.push(observeChapter(true));
      cleanups.push(playEntrance());
      cleanups.push(wireMark());
      cleanups.push(desktop ? wireDesktop() : wireMenu(true));

      return () => {
        for (const fn of cleanups) fn();
      };
    },
  );

  return () => mm.revert();
}
