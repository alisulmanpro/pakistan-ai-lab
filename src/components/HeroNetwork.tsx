"use client";

import { useEffect, useRef } from "react";

type Node = { x: number; y: number; vx: number; vy: number };

const LINK = 140;
const MOUSE_REACH = 200;

/**
 * A living "neural network" behind the hero text. Decoration only: it starts
 * after the page is ready, stops while off screen and is left out for visitors
 * who ask for less movement.
 */
export function HeroNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const hero = canvas?.parentElement;
    if (!canvas || !context || !hero) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let nodes: Node[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let ready = false;
    const mouse = { x: -999, y: -999 };

    function resize() {
      const ratio = Math.min(devicePixelRatio || 1, 1.5);
      width = canvas!.clientWidth;
      height = canvas!.clientHeight;
      canvas!.width = width * ratio;
      canvas!.height = height * ratio;
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(70, Math.round((width * height) / 11000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
      }));
    }

    function line(a: Node, b: { x: number; y: number }, alpha: number) {
      context!.strokeStyle = `rgba(185, 243, 218, ${alpha})`;
      context!.beginPath();
      context!.moveTo(a.x, a.y);
      context!.lineTo(b.x, b.y);
      context!.stroke();
    }

    function draw(time: number) {
      context!.clearRect(0, 0, width, height);
      context!.lineWidth = 1;

      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance > LINK) continue;
          const strength = 1 - distance / LINK;
          line(a, b, strength * 0.35);

          // Now and then a signal travels along a link.
          if ((i * 7 + j) % 11 === 0) {
            const step = (time / 1400 + (i + j) * 0.13) % 1;
            context!.fillStyle = `rgba(255, 255, 255, ${strength})`;
            context!.beginPath();
            context!.arc(
              a.x + (b.x - a.x) * step,
              a.y + (b.y - a.y) * step,
              1.8,
              0,
              Math.PI * 2,
            );
            context!.fill();
          }
        }

        const near = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (near < MOUSE_REACH) line(a, mouse, (1 - near / MOUSE_REACH) * 0.8);

        context!.fillStyle = "rgba(127, 224, 194, 0.85)";
        context!.beginPath();
        context!.arc(a.x, a.y, 2.2, 0, Math.PI * 2);
        context!.fill();
      }

      frame = requestAnimationFrame(draw);
    }

    function update() {
      const run = ready && visible && !document.hidden;
      if (run && !frame) frame = requestAnimationFrame(draw);
      if (!run && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }

    function move(event: PointerEvent) {
      const box = canvas!.getBoundingClientRect();
      mouse.x = event.clientX - box.left;
      mouse.y = event.clientY - box.top;
    }

    function leave() {
      mouse.x = mouse.y = -999;
    }

    const start = window.setTimeout(() => {
      resize();
      ready = true;
      canvas.dataset.running = "true";
      update();
    }, 700);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(canvas);
    const resizer = new ResizeObserver(() => ready && resize());
    resizer.observe(canvas);
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", update);

    return () => {
      clearTimeout(start);
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizer.disconnect();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-network" aria-hidden="true" />;
}
