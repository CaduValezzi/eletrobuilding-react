import { process } from "@/lib/content";
import { Eyebrow } from "@/components/atoms/Eyebrow";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { ProcessStep } from "@/components/molecules/ProcessStep";

export function Process() {
  return (
    <section id="processo" className="section-pad bg-graphite-950">
      <div className="container-edge">
        <div className="mb-14 max-w-2xl">
          <div>
            <Eyebrow className="mb-5 block">Como Trabalhamos</Eyebrow>
            <SectionHeading>
              Diagnóstico, orçamento, execução, entrega e manutenção
            </SectionHeading>
          </div>
        </div>

        <div className="max-w-2xl">
          {process.map((step, index) => (
            <ProcessStep key={step.step} {...step} isLast={index === process.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
