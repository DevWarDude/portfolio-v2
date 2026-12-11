"use client";

import { useRef, type ReactNode } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function animateBlueprint(root: HTMLElement) {
  const svg = root.querySelector<SVGSVGElement>("[data-blueprint]");

  if (!svg) return;

  const interfacePath = svg.querySelector<SVGGeometryElement>(
    '[data-flow-path="interface-api"]',
  );

  const databasePath = svg.querySelector<SVGGeometryElement>(
    '[data-flow-path="api-database"]',
  );

  const packet = svg.querySelector<SVGCircleElement>("[data-flow-packet]");

  if (!interfacePath || !databasePath || !packet) {
    return;
  }

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: svg,
      start: "top 85%",
      once: true,
    },
  });

  function travel(path: SVGGeometryElement, returning = false) {
    if (!packet) return;

    const length = path.getTotalLength();

    const progress = {
      value: 0,
    };

    const reverse = path.hasAttribute("data-flow-reverse") !== returning;

    function position(value: number) {
      if (!packet) return;

      const distance = reverse ? length * (1 - value) : length * value;

      const point = path.getPointAtLength(distance);

      packet.setAttribute("cx", String(point.x));
      packet.setAttribute("cy", String(point.y));
    }

    timeline
      .call(() => position(0))
      .set(packet, { opacity: 1 })
      .to(progress, {
        value: 1,
        duration: 0.65,
        ease: "none",
        onUpdate: () => position(progress.value),
      })
      .set(packet, { opacity: 0 });
  }

  // Request: interface to API.

  travel(interfacePath);

  // API to database.

  travel(databasePath);

  // Result: database to API.

  travel(databasePath, true);

  // Response: API to interface.

  travel(interfacePath, true);

  return () => {
    packet.setAttribute("cx", "0");
    packet.setAttribute("cy", "0");
  };
}

export function HomeMotion({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = container.current;

      if (!root) return;

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        // Hero entrance.

        const heroElements = root.querySelectorAll('[data-motion="hero"]');

        if (
          heroElements.length &&
          !window.location.hash &&
          window.scrollY < 40
        ) {
          gsap.from(heroElements, {
            y: 24,
            opacity: 0.65,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        }

        // Section reveals.

        const revealElements = root.querySelectorAll<HTMLElement>(
          '[data-motion="reveal"]',
        );

        revealElements.forEach((element) => {
          if (element.getBoundingClientRect().top < window.innerHeight) {
            return;
          }

          gsap.from(element, {
            y: 28,
            opacity: 0.65,
            duration: 0.8,
            ease: "power3.out",
            immediateRender: false,
            clearProps: "transform,opacity",

            scrollTrigger: {
              trigger: element,
              start: "top bottom",
              once: true,
            },
          });
        });

        // System blueprint.

        return animateBlueprint(root);
      });

      return () => media.revert();
    },
    { scope: container },
  );

  return <div ref={container}>{children}</div>;
}
