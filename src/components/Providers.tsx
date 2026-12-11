"use client";

import React, { useEffect } from "react";
import { MotionConfig } from "framer-motion";

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    let startX = 0;
    let startY = 0;
    let moved = false;

    const onDown = (e: PointerEvent) => {
      startX = e.clientX;
      startY = e.clientY;
      moved = false;
    };

    const onMove = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 8) {
        moved = true;
      }
    };

    const onClick = (e: MouseEvent) => {
      // Never trigger click red orbit ring if the user was scrolling/dragging
      if (moved) return;
      const target = (e.target as HTMLElement | null)?.closest(".orbit-click") as HTMLElement | null;
      if (!target) return;
      target.classList.remove("orbit-active");
      void target.offsetWidth;
      target.classList.add("orbit-active");
      const prevTimer = Number(target.dataset.orbitTimer || "0");
      if (prevTimer) window.clearTimeout(prevTimer);
      const timer = window.setTimeout(() => {
        target.classList.remove("orbit-active");
      }, 980);
      target.dataset.orbitTimer = String(timer);
    };

    // Scroll-driven depth focus + subtle red wave + scroll-stop centered red circle
    let raf = 0;
    let settleTimer = 0;
    let activeSettled: HTMLElement | null = null;
    let isInitial = true;

    const clearSettled = () => {
      if (activeSettled) {
        activeSettled.classList.remove("scroll-settled");
        activeSettled = null;
      }
    };

    const applySettledHalo = () => {
      const vh = window.innerHeight || 800;
      const center = vh * 0.5;
      const cards = document.querySelectorAll<HTMLElement>(".depth-item.oled-card");
      let best: HTMLElement | null = null;
      let bestDist = Infinity;

      cards.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) return;
        const elCenter = rect.top + rect.height * 0.5;
        const d = Math.abs(elCenter - center);
        if (d < bestDist) {
          bestDist = d;
          best = el;
        }
      });

      clearSettled();
      if (best && bestDist < vh * 0.44) {
        const target = best as HTMLElement;
        void target.offsetWidth;
        target.classList.add("scroll-settled");
        activeSettled = target;
      }
      // Gently ease background wave down to calm resting glow
      document.documentElement.style.setProperty("--wave-alpha", "0.24");
    };

    const updateScrollEffects = (fromScroll: boolean) => {
      raf = 0;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const vh = window.innerHeight || 800;
      const center = vh * 0.5;
      const scrollY = window.scrollY;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - vh);
      const progress = Math.min(1, Math.max(0, scrollY / docHeight));

      // Subtle ambient OLED top light shift
      const glowY = 14 + progress * 58;
      const glowOp = 0.08 + Math.sin(progress * Math.PI) * 0.06;
      document.documentElement.style.setProperty("--scroll-glow-y", `${glowY.toFixed(1)}%`);
      document.documentElement.style.setProperty("--scroll-glow-opacity", glowOp.toFixed(3));

      // Subtle flowing red wave across background while scrolling
      const waveX = 50 + Math.sin(scrollY * 0.0075) * 24;
      const waveY = 20 + progress * 60;
      document.documentElement.style.setProperty("--wave-x", `${waveX.toFixed(1)}%`);
      document.documentElement.style.setProperty("--wave-y", `${waveY.toFixed(1)}%`);
      if (fromScroll) {
        document.documentElement.style.setProperty("--wave-alpha", "1");
        clearSettled();
        if (settleTimer) window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(applySettledHalo, 160);
      }

      const items = document.querySelectorAll<HTMLElement>(".depth-item");
      items.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const elCenter = rect.top + rect.height * 0.5;
        const dist = (elCenter - center) / (vh * 0.65);
        const clamped = Math.max(-1.2, Math.min(1.2, dist));
        const abs = Math.abs(clamped);
        const scale = Math.max(0.945, 1 - abs * 0.048);
        const opacity = Math.max(0.56, 1 - abs * 0.35);
        el.style.transform = `scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
      });
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(() => updateScrollEffects(true));
    };

    const onResize = () => {
      if (!raf) raf = window.requestAnimationFrame(() => updateScrollEffects(false));
    };

    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("click", onClick);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    if (isInitial) {
      isInitial = false;
      updateScrollEffects(false);
    }

    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (raf) window.cancelAnimationFrame(raf);
      if (settleTimer) window.clearTimeout(settleTimer);
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
