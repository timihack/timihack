"use client";

import { useEffect, useId, useRef } from "react";
import gsap from "gsap";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";

const square = "M28 28 H100 V100 H28 Z";

/** The same converted SVG paths can render as vectors or canvas Bezier curves. */
export default function MorphingMark({
  mode = "canvas",
}: {
  mode?: "canvas" | "svg";
}) {
  const root = useRef<HTMLSpanElement>(null);
  const pathId = useId();

  useEffect(() => {
    const element = root.current;
    const path = element?.querySelector<SVGPathElement>(".morph-path");
    if (!element || !path) return;

    gsap.registerPlugin(MorphSVGPlugin);
    const shapes = MorphSVGPlugin.convertToPath(
      Array.from(
        element.querySelectorAll<
          SVGRectElement | SVGCircleElement | SVGPolygonElement
        >("defs > *"),
      ),
      false,
    ).map((shape) => shape.getAttribute("d")!);
    const canvas = element.querySelector("canvas");
    const context = canvas?.getContext("2d");
    const colors = getComputedStyle(element);
    const accent = colors.getPropertyValue("--accent").trim();
    const ink = colors.getPropertyValue("--ink").trim();
    let currentPath: number[][] = MorphSVGPlugin.getRawPath(square);

    const draw = (rawPath = currentPath) => {
      currentPath = rawPath;
      if (!canvas || !context) return;
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.setTransform(canvas.width / 128, 0, 0, canvas.height / 128, 0, 0);

      const outline = () => {
        context.beginPath();
        rawPath.forEach((segment) => {
          context.moveTo(segment[0], segment[1]);
          for (let i = 2; i < segment.length; i += 6) {
            context.bezierCurveTo(
              segment[i],
              segment[i + 1],
              segment[i + 2],
              segment[i + 3],
              segment[i + 4],
              segment[i + 5],
            );
          }
          context.closePath();
        });
        context.stroke();
      };

      context.strokeStyle = accent;
      context.lineWidth = 2;
      outline();
      context.save();
      context.translate(32, 32);
      context.scale(0.5, 0.5);
      context.strokeStyle = ink;
      context.lineWidth = 2;
      outline();
      context.restore();
    };

    const resize = () => {
      if (!canvas || !context) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(element.clientWidth * ratio);
      canvas.height = Math.round(element.clientHeight * ratio);
      draw();
      element.dataset.ready = "true";
    };
    const resizeObserver = new ResizeObserver(resize);
    if (canvas && context) {
      resize();
      resizeObserver.observe(element);
    }

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({
        repeat: -1,
        repeatDelay: 0.6,
        defaults: { duration: 1.8, ease: "power2.inOut" },
      });
      [...shapes.slice(1), shapes[0]].forEach((shape) => {
        timeline.to(
          path,
          {
            morphSVG: {
              shape,
              render: mode === "canvas" ? draw : undefined,
            },
          },
          "+=0.4",
        );
      });

      let inView = false;
      const syncPlayback = () => timeline.paused(!inView || document.hidden);
      const observer = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        syncPlayback();
      });
      timeline.pause();
      observer.observe(element);
      document.addEventListener("visibilitychange", syncPlayback);

      return () => {
        observer.disconnect();
        document.removeEventListener("visibilitychange", syncPlayback);
        path.setAttribute("d", square);
        draw(MorphSVGPlugin.getRawPath(square));
      };
    });

    return () => {
      media.revert();
      resizeObserver.disconnect();
      delete element.dataset.ready;
    };
  }, [mode]);

  return (
    <span
      className={`morphing-mark morphing-mark-${mode}`}
      ref={root}
      aria-hidden="true"
    >
      <svg
        className="morph-vector"
        viewBox="0 0 128 128"
        fill="none"
        focusable="false"
      >
        <defs>
          <rect x="28" y="28" width="72" height="72" />
          <circle cx="64" cy="64" r="42" />
          <polygon points="64,16 112,64 64,112 16,64" />
        </defs>
        <path
          className="morph-path"
          id={pathId}
          d={square}
          stroke="var(--accent)"
          strokeWidth="2"
        />
        <use
          href={`#${pathId}`}
          transform="translate(32 32) scale(0.5)"
          stroke="var(--ink)"
          strokeWidth="2"
        />
      </svg>
      {mode === "canvas" && <canvas />}
    </span>
  );
}
