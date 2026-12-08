import { Eyebrow } from "@/components/atoms/Eyebrow";
import type { FactCardProps } from "./FactCard.types";
import Image from "next/image";

export function FactCard({ label, title, body, hasImage, src }: FactCardProps) {
  return (
    <div className="hairline border-l-2 border-l-volt bg-graphite-900/60 p-6">
      <Eyebrow className="block">{label}</Eyebrow>
      <h3 className="mb-2 font-display text-xl font-semibold uppercase tracking-tight text-foam">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-muted">{body}</p>
      
      {hasImage && src && (
        <Image
          src={src}
          alt="Revenda autorizada Intelbras"
          width={1220}
          height={1220}
          className="mt-4 h-auto w-full object-contain"
        />
      )}
          
    </div>
  );
}
