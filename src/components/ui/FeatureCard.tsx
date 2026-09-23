"use client";

import { motion, type Variants } from "framer-motion";
import { springQuick } from "@/lib/motion";
import type { Feature } from "@/lib/content";

const card: Variants = {
  rest: { backgroundColor: "rgb(255, 255, 255)", color: "rgb(0, 0, 0)" },
  hover: { backgroundColor: "rgb(240, 7, 8)", color: "rgb(255, 255, 255)" },
};
const iconRest: Variants = { rest: { opacity: 1 }, hover: { opacity: 0 } };
const iconHover: Variants = { rest: { opacity: 0 }, hover: { opacity: 1 } };

/**
 * Componente "card" da Framer: no hover o fundo vira vermelho, o texto branco
 * e o ícone troca para a versão branca (hoverImg). Mola 0.4s · bounce 0.2.
 */
export function FeatureCard({
  feature,
  className = "",
  interactive = true,
}: {
  feature: Feature;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <motion.article
      initial="rest"
      animate="rest"
      whileHover={interactive ? "hover" : undefined}
      variants={card}
      transition={springQuick}
      className={`flex flex-col items-start gap-2 rounded-[20px] p-[30px] shadow-[0px_1px_4px_0px_rgba(12,12,13,0.05)] ${
        interactive ? "cursor-pointer" : ""
      } ${className}`}
    >
      <div className="flex w-full flex-col items-start gap-5">
        <span className="relative block size-[34px] shrink-0">
          <motion.img
            variants={iconRest}
            transition={springQuick}
            src={`/img/icons/${feature.icon}.svg`}
            alt=""
            aria-hidden
            className="absolute inset-0 size-full"
          />
          <motion.img
            variants={iconHover}
            transition={springQuick}
            src={`/img/icons/${feature.icon}-hover.svg`}
            alt=""
            aria-hidden
            className="absolute inset-0 size-full"
          />
        </span>
        <h3 className="font-geist w-full text-[26px] leading-[34px] font-bold tracking-[-0.02em]">{feature.title}</h3>
      </div>
      <p className="font-geist w-full text-[18px] leading-[24px] font-medium tracking-[-0.02em]">{feature.body}</p>
    </motion.article>
  );
}
