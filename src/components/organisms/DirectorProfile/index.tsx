import { director } from "@/lib/content";
import Image from "next/image"
import { Eyebrow } from "@/components/atoms/Eyebrow";

export function DirectorProfile() {
  return (
    <section className="section-pad bg-graphite-900/40">
      <div className="container-edge grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow className="mb-5 block">{director.eyebrow}</Eyebrow>
          <div className="flex w-full max-w-xs justify-center border border-line bg-graphite-950 ">
            <Image
                src="/images/director.webp"
                alt={director.name}
                width={319}
                height={319}
                className="object-fill"
              />
          </div>
          
          <h3 className="mt-6 font-display text-2xl font-semibold uppercase tracking-tight text-foam">
            {director.name}
          </h3>
          <div className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-volt-dim">
            {director.role.map((role) => (
              <p key={role} className="">
                {role}
              </p>
            ))}
          </div>
          
        </div>

        <div>
           
         
          <div className="mt-6 space-y-5">
            {director.bio.map((paragraph) => (
              <p key={paragraph} className="max-w-2xl text-sm leading-relaxed text-muted md:text-lg">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
