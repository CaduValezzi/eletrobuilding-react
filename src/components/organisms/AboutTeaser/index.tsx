import { aboutTeaser } from "@/lib/content";
import { Eyebrow } from "@/components/atoms/Eyebrow";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Button } from "@/components/atoms/Button";
import { FactCard } from "@/components/molecules/FactCard";

export function AboutTeaser() {
  return (
    <section id="sobre" className="section-pad bg-graphite-950">
      <div className="container-edge">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Eyebrow className="mb-5 block">{aboutTeaser.eyebrow}</Eyebrow>
            <SectionHeading className="mb-6 max-w-xl">{aboutTeaser.title}</SectionHeading>
            <p className="max-w-xl text-base leading-relaxed text-muted">{aboutTeaser.body}</p>

            <div className="mt-8">
              <Button href={aboutTeaser.cta.href} variant="ghost">
                {aboutTeaser.cta.label}
              </Button>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {aboutTeaser.facts.map((fact, index) => (
                <FactCard
                  key={fact.title}
                  {...fact}
                  hasImage={index === 2}
                />
              ))}
            </div>
          </div>

          <div className="flex items-end justify-center border-l-2 border-l-volt bg-graphite-900/50 p-10 bg-[url('/images/1114.jpeg')] bg-cover bg-center">
            <div className="hairline w-full bg-graphite-900/90 p-6 text-center">
              <p className="font-display text-7xl font-semibold text-volt-dim md:text-8xl">
                {aboutTeaser.metric.value}
              </p>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.24em] text-foam w-[80%] mx-auto">
                {aboutTeaser.metric.label}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
