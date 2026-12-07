"use client";

import { useRef } from "react";
import Image from "next/image";
import { services } from "@/lib/content";
import { BackLink } from "@/components/atoms/BackLink";
import { Numeral } from "@/components/atoms/Numeral";
import { Button } from "@/components/atoms/Button";
import { ChecklistItem } from "@/components/molecules/ChecklistItem";
import { ServiceLinkCard } from "@/components/molecules/ServiceLinkCard";
import type { ServiceDetailBodyProps } from "./ServiceDetailBody.types";
import { useServiceTitleReveal } from "./ServiceDetailBody.animations";
import { Accordion } from "@/components/molecules/Accordion";
import { Tabs } from "@/components/molecules/Tabs";

export function ServiceDetailBody({ service }: ServiceDetailBodyProps) {
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useServiceTitleReveal(titleRef);

  return (
    <>
      <section className="relative overflow-hidden bg-graphite-950">
        <div className="relative h-[380px] w-full md:h-[460px]">
          <Image src={service.image} alt={service.imageAlt} fill priority className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/50 to-ink/10" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-graphite-950" />

          <div className="container-edge relative flex h-full flex-col justify-center pt-20">
            <BackLink href="/servicos" label="Todos os serviços" className="text-white/70 hover:text-volt" />

            <div className="mt-8 flex items-start gap-4">
              <Numeral value={service.number} className="mt-2 text-lg !text-volt" />
              <h1 ref={titleRef} className="max-w-3xl font-display text-5xl font-semibold uppercase leading-[1.02] tracking-tight text-white md:text-6xl">
                {service.title}
              </h1>
            </div>
          </div>
        </div>

        <div className="container-edge py-12">
          <p className="max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            {service.intro}
          </p>
          <div className="mt-10">
            <Button href="/contato">Solicitar orçamento</Button>
          </div>
        </div>
      </section>

      {(service.tabs1)  || (service.tabs2) || (service.tabs3) ? (
        <section className="section-pad bg-graphite-950">
          <div className="container-edge">
            <Tabs
              tabs={[
                ...(service.tabs1 ? [{ id: "tab1", label: (service.tabs1 as { Title?: string }).Title ?? "1", content: (
                  <div className="space-y-6">
                    {Object.entries(service.tabs1).map(([key, value]) => (
                      key === "Title" ? null : <Accordion answersList key={key} question={key} answer={value} />
                    ))}
                  </div>
                ) }] : []),
                ...(service.tabs2 ? [{ id: "tab2", label: (service.tabs2 as { Title?: string }).Title ?? "2", content: (
                  <div className="space-y-6">
                    {Object.entries(service.tabs2).map(([key, value]) => (
                      key === "Title" ? null : <Accordion answersList key={key} question={key} answer={value} />
                    ))}
                  </div>
                ) }] : []),
                ...(service.tabs3 ? [{ id: "tab3", label: (service.tabs3 as { Title?: string }).Title ?? "3", content: (
                  <div className="space-y-6">
                    {Object.entries(service.tabs3).map(([key, value]) => (
                      key === "Title" ? null : <Accordion answersList key={key} question={key} answer={value} />
                    ))}
                  </div>
                ) }] : []),
              ]}
            />
          </div>
        </section>
      ) : null}

      <section className="section-pad bg-graphite-900/60">
      {service.videos && service.videos.length > 0 ? (
          <div className="container-edge ">
            <h2 className="mb-10 font-display text-2xl font-semibold uppercase tracking-tight text-foam">
              Conheça melhor o serviço
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 ">
              {service.videos.map((videoUrl, index) => (
                <div key={index} className="aspect-video w-full overflow-hidden rounded-lg border border-line">
                  <iframe
                    src={videoUrl}
                    title={`Vídeo ${index + 1}`}
                    allowFullScreen
                    className="h-full w-full"
                  />
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {service.includes && service.includes.length > 0 && service.idealFor && service.idealFor.length > 0 ?
          (<div className="container-edge grid grid-cols-1 gap-12 lg:grid-cols-2 *:mt-12">
            <div>
              <h2 className="mb-6 font-display text-2xl font-semibold uppercase tracking-tight text-foam">
                O que está incluído
              </h2>
              <ul>
                {service.includes.map((item) => (
                  <ChecklistItem key={item}>{item}</ChecklistItem>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-6 font-display text-2xl font-semibold uppercase tracking-tight text-foam">
                Indicado para
              </h2>
              <ul>
                {service.idealFor.map((item) => (
                  <ChecklistItem key={item}>{item}</ChecklistItem>
                ))}
              </ul>
            </div>
          </div>
        ) : null}
      
        
      </section>

      

      <section className="section-pad bg-graphite-950">
        <div className="container-edge">
          <h2 className="mb-10 font-display text-2xl font-semibold uppercase tracking-tight text-foam">
            Outros serviços
          </h2>
          <div className="grid grid-cols-1 gap-px overflow-hidden border border-line bg-line sm:grid-cols-3">
            {related.map((item) => (
              <div key={item.slug} className="bg-graphite-950">
                <ServiceLinkCard {...item} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
