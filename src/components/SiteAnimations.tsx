"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Progressive enhancement: native scrolling and visible server-rendered content. */
export default function SiteAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        // Position-only motion keeps content visible during hydration and scrolling.
        gsap.from(".hero-name, .hero-copy", {
          y: 20,
          duration: 0.7,
          stagger: 0.08,
          ease: "power2.out",
        });
        gsap.utils
          .toArray<HTMLElement>(".section, .contact-section")
          .forEach((section) => {
            gsap.from(
              section.querySelectorAll(".section-index, .section-content"),
              {
                y: 20,
                duration: 0.6,
                stagger: 0.08,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: section,
                  start: "top 90%",
                  once: true,
                },
              },
            );
          });
      });
      return () => context.revert();
    });
    return () => media.revert();
  }, []);
  return null;
}
