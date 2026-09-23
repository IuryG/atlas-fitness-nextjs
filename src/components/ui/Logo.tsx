import { brand } from "@/lib/content";

/**
 * Logo da Atlas Fitness. Redesenhado sobre o original (um "FITNESS" itálico e
 * largo com um traço vermelho curvo embaixo): "FITNESS" continua como peça
 * principal, "ATLAS" entra em cima, pequeno e espaçado, e o traço fecha o
 * conjunto. Tudo em `em`: o tamanho vem do `font-size` de quem usa.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display inline-flex flex-col items-start leading-none text-white ${className}`}>
      <span aria-hidden className="block -skew-x-12 pl-[0.08em] text-[0.42em] tracking-[0.62em] text-red uppercase">
        {brand.top}
      </span>
      <span aria-hidden className="mt-[0.18em] block -skew-x-12 whitespace-nowrap uppercase">
        {brand.bottom}
      </span>
      {/* traço curvo: mais grosso no meio, afinando nas pontas */}
      <svg aria-hidden viewBox="0 0 100 8" preserveAspectRatio="none" className="mt-[0.28em] block h-[0.22em] w-full">
        <path d="M1 7 C 28 1, 72 1, 99 6 C 72 3.2, 28 3.2, 1 7 Z" fill="#f00708" />
      </svg>
    </span>
  );
}
