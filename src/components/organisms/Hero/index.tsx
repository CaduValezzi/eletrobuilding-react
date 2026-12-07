"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import Image from "next/image";
import { hero } from "@/lib/content";
import { Button } from "@/components/atoms/Button";
import { VoltTrace } from "@/components/atoms/VoltTrace";
import { useHeroTimeline } from "./Hero.animations";
import { useTheme } from "next-themes";

export function Hero() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const src = mounted && resolvedTheme === "dark" ? "/images/andrey-metelev-qpAOxji4dAo-unsplash.jpg" : "/images/spencer-demera-2dubeOplsqM-unsplash.jpg";

  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useHeroTimeline({ eyebrowRef, titleRef, lineRefs, paragraphRef, listRef, ctaRef });

  return (
    <section id="top" className="relative overflow-hidden bg-graphite-950">
      <div className="relative min-h-[640px] w-full md:min-h-[760px] h-screen">
        <Image
          src={src}
          alt="Torres de transmissão de energia elétrica contra o céu"
          fill
          priority
          className={mounted && resolvedTheme === "dark" ? "object-cover scale-x-[-1]" : "object-cover"}
        />
        {/* Dark scrim for text legibility on the left/top of the photo */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-transparent to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
        {/* Fade the photo into the page's white background at the bottom seam */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent via-transparent to-graphite-950 md:h-40" />

        <div className="container-edge relative flex min-h-[640px] flex-col justify-center pb-20 pt-40 md:min-h-[760px] md:pb-28 md:pt-48">
          <div>
            {hero.eyebrow ? (
              <span
              ref={eyebrowRef}
              className="mb-6 block font-mono text-xs uppercase tracking-[0.28em] text-volt"
            >
              {hero.eyebrow}
            </span>) : null}

            <h1 
            ref={titleRef}
            className="max-w-4xl font-display text-6xl font-semibold uppercase leading-[0.95] tracking-tight text-white md:text-8xl">
              EFICIÊNCIA ENERGÉTICA
            </h1>
              <p
                ref={paragraphRef}
                className="mt-8 max-w-xl text-white leading-relaxed md:text-lg font-semibold"
              >
                A ELETRO BUILDING ATUA FORTEMENTE NO SETOR DE ENERGIA ELÉTRICA, TRAZENDO SOLUÇÕES TAIS COMO:
              </p>
              <ul 
              ref={listRef}
              className="max-w-xl list-inside list-disc text-base leading-relaxed md:text-lg text-volt font-semibold">
                <li>RECUPERAÇÃO DE VALORES EM CONTAS DE ENERGIA ELÉTRICA</li>
                <li>MIGRAÇÃO PARA O MERCADO LIVRE DE ENERGIA</li>
                <li>GERAÇÃO DE ENERGIA SOLAR</li>
              </ul>
            
            

            <div ref={ctaRef} className="mt-10 flex flex-wrap gap-4">
              <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
              <Button href={hero.secondaryCta.href} variant="outline-light">
                {hero.secondaryCta.label}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="relative -mt-1">
        <VoltTrace className="h-auto w-full" />
      </div>

      <div className="container-edge">
        <div className="hairline border-t-0 border-x-0 border-b py-6">
          <p className="font-mono text-xs uppercase tracking-[0.1em] text-muted md:text-sm text-center">
            FAZEMOS UM DIAGNÓSTICO COMPLETO NAS SUAS INSTALAÇÕES, MOSTRANDO O POTENCIAL DE ECONOMIA, E MELHOR, <strong className="text-volt">A CUSTO ZERO</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
