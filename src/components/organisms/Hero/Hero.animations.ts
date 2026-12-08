import { RefObject } from "react";
import { gsap, useIsomorphicLayoutEffect, prefersReducedMotion } from "@/lib/gsap";

type HeroRefs = {
  eyebrowRef: RefObject<HTMLSpanElement>;
  titleRef: RefObject<HTMLHeadingElement>;
  lineRefs: RefObject<(HTMLSpanElement | null)[]>;
  paragraphRef: RefObject<HTMLParagraphElement>;
  listRef: RefObject<HTMLUListElement>;
  ctaRef: RefObject<HTMLDivElement>;
};

export function useHeroTimeline({ eyebrowRef, titleRef, lineRefs, paragraphRef, listRef, ctaRef }: HeroRefs) {
  useIsomorphicLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power4.out" } })
        .fromTo(
          eyebrowRef.current, 
          { autoAlpha: 0, y: 140 }, 
          { autoAlpha: 1, y: 0, duration: 0.6 }
        )
        .fromTo(
          titleRef.current,
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.6 },
        )
        .fromTo(
          lineRefs.current,
          { yPercent: 115 },
          { yPercent: 0, duration: 0.9, stagger: 0.9 },
          "-=0.25"
        )
        .fromTo(
          paragraphRef.current,
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.7 },
          "-=0.5"
        )
        .fromTo(
          listRef.current,
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.6 },
          "-=0.4"
        )
        .fromTo(
          ctaRef.current,
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.5 },
          "-=0.3"
        );
    });

    return () => ctx.revert();
  }, []);
}
