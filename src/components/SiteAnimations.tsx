"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/** Motion enhances the visible HTML; scrolling and navigation stay native. */
export default function SiteAnimations() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>(".page-shell");
    if (!page) return;

    gsap.registerPlugin(ScrollTrigger, SplitText);
    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const splits: SplitText[] = [];
        const entrance = gsap.timeline({
          defaults: {
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform",
          },
        });

        // Deep links should land directly on their section without replaying the hero.
        if (
          window.scrollY < 80 &&
          (!location.hash || location.hash === "#top")
        ) {
          const name = SplitText.create(
            page.querySelectorAll(".hero-line-text"),
            { type: "chars", tag: "span", charsClass: "split-char" },
          );
          splits.push(name);
          entrance
            .from(".header-inner", { y: -12, duration: 0.45 })
            .from(".hero-topline, .hero-intro", { y: 14, stagger: 0.06 }, 0.1)
            .from(
              name.chars,
              {
                yPercent: 115,
                rotationX: -65,
                opacity: 0,
                transformOrigin: "50% 100%",
                duration: 0.8,
                stagger: 0.028,
                ease: "power4.out",
                clearProps: "transform,opacity,transformOrigin",
              },
              0.12,
            )
            .from(
              ".hero-copy > h2, .hero-copy > p",
              { y: 26, stagger: 0.1 },
              0.25,
            )
            .from(".hero-actions > a", { y: 18, stagger: 0.08 }, 0.45)
            .from(".hero-bottom", { y: 12 }, 0.55);
        }

        gsap.utils
          .toArray<HTMLElement>(".section, .contact-section", page)
          .forEach((section) => {
            const index = section.querySelector(".section-index");
            const content = section.querySelector(".section-content");
            const heading = section.querySelector(
              ".section-heading h2, .about-statement, .contact-section h2",
            );
            const reveal = gsap.timeline({
              defaults: { duration: 0.7, ease: "power3.out" },
              scrollTrigger: { trigger: section, start: "top 88%", once: true },
            });

            if (index)
              reveal.from(index, { y: 24, clearProps: "transform" }, 0);
            if (content) {
              reveal.from(
                content,
                { "--rail-scale": 0, duration: 1, ease: "power2.inOut" },
                0,
              );
            }
            if (heading) {
              const title = SplitText.create(heading, {
                type: "words",
                mask: "words",
                tag: "span",
                wordsClass: "split-word",
              });
              splits.push(title);
              reveal.from(
                title.words,
                { yPercent: 110, stagger: 0.045, clearProps: "transform" },
                0.08,
              );
            }
          });

        // Each item triggers in its own viewport position, including long experience lists.
        gsap.utils
          .toArray<HTMLElement>(
            ".project-feature, .capability-card, .experience-row, .about-body > *, .contact-bottom",
            page,
          )
          .forEach((item) => {
            const isProject = item.matches(".project-feature");
            const targets = isProject
              ? item.querySelectorAll(
                  ".project-overview > *, .project-example, .ajoti-scope",
                )
              : item;

            gsap.from(targets, {
              y: isProject ? 24 : 30,
              duration: 0.75,
              stagger: isProject ? 0.055 : 0,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: { trigger: item, start: "top 92%", once: true },
            });
          });

        return () => splits.forEach((split) => split.revert());
      },
      page,
    );

    media.add(
      "(min-width: 801px) and (prefers-reduced-motion: no-preference)",
      () => {
        const cleanups: (() => void)[] = [];

        gsap.utils
          .toArray<HTMLElement>(".project-feature", page)
          .forEach((card) => {
            let bounds: DOMRect | null = null;
            gsap.set(card, { transformPerspective: 1100 });
            const rotationX = gsap.quickTo(card, "rotationX", {
              duration: 0.45,
              ease: "power3.out",
            });
            const rotationY = gsap.quickTo(card, "rotationY", {
              duration: 0.45,
              ease: "power3.out",
            });
            const move = (event: PointerEvent) => {
              // Check the actual input so a mouse also works on touch-capable laptops.
              if (event.pointerType === "touch") return;
              bounds ??= card.getBoundingClientRect();
              const x = gsap.utils.clamp(
                0,
                1,
                (event.clientX - bounds.left) / bounds.width,
              );
              const y = gsap.utils.clamp(
                0,
                1,
                (event.clientY - bounds.top) / bounds.height,
              );
              rotationX((0.5 - y) * 5);
              rotationY((x - 0.5) * 7);
            };
            const reset = () => {
              bounds = null;
              rotationX(0);
              rotationY(0);
            };

            card.addEventListener("pointermove", move);
            card.addEventListener("pointerleave", reset);
            card.addEventListener("pointercancel", reset);
            window.addEventListener("scroll", reset, { passive: true });
            window.addEventListener("resize", reset);
            window.addEventListener("blur", reset);
            cleanups.push(() => {
              card.removeEventListener("pointermove", move);
              card.removeEventListener("pointerleave", reset);
              card.removeEventListener("pointercancel", reset);
              window.removeEventListener("scroll", reset);
              window.removeEventListener("resize", reset);
              window.removeEventListener("blur", reset);
            });
          });

        return () => cleanups.forEach((cleanup) => cleanup());
      },
      page,
    );

    media.add(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const cleanups: (() => void)[] = [];

        gsap.utils
          .toArray<HTMLAnchorElement>(
            ".button, .text-link, .header-contact, .contact-email, .hero-bottom a, .footer-bottom a",
            page,
          )
          .forEach((link) => {
            const icon = link.querySelector<SVGSVGElement>("svg:last-of-type");
            if (!icon) return;

            const x = gsap.quickTo(icon, "x", {
              duration: 0.25,
              ease: "power2.out",
            });
            const y = gsap.quickTo(icon, "y", {
              duration: 0.25,
              ease: "power2.out",
            });
            const isDown = link.closest(".hero-bottom");
            const isUp = link.closest(".footer-bottom");
            const update = () => {
              const active = link.matches(":hover, :focus-visible");
              x(active && !isDown && !isUp ? 3 : 0);
              y(active ? (isDown ? 3 : -3) : 0);
            };
            const events = [
              "pointerenter",
              "pointerleave",
              "focus",
              "blur",
            ] as const;
            events.forEach((event) => link.addEventListener(event, update));
            cleanups.push(() => {
              events.forEach((event) =>
                link.removeEventListener(event, update),
              );
            });
          });

        return () => cleanups.forEach((cleanup) => cleanup());
      },
      page,
    );

    return () => media.revert();
  }, []);

  return null;
}
