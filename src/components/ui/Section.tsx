import type { ReactNode } from "react";

/**
 * Casca padrão das seções: fundo preto e o gutter de cada breakpoint da Framer
 * (16 → 40 → 64 → 120 → 300px). `tight` usa 20px no tablet, como Pricing e Results.
 */
export function Section({
  id,
  children,
  className = "",
  tight = false,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  tight?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative w-full bg-ink px-4 py-16 md:py-[100px] lg:px-16 xl:px-[120px] 2xl:px-[300px] ${
        tight ? "md:px-5" : "md:px-10"
      } ${className}`}
    >
      {children}
    </section>
  );
}

/** Parágrafo de apoio dos títulos: Geist 500, 14 → 18 → 24px, #CECDCD. */
export const leadClass =
  "font-geist text-[14px] leading-[1.2] font-medium text-copy md:text-[18px] lg:text-[24px]";
