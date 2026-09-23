"use client";

import { motion, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { results } from "@/lib/content";
import { springSoft } from "@/lib/motion";
import { Reveal } from "@/components/motion/Reveal";
import { useCenterProgress } from "@/components/motion/useCenterProgress";
import { WordReveal } from "@/components/motion/WordReveal";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { Section, leadClass } from "@/components/ui/Section";

/**
 * Cartão de foto do carrossel ("horizontal slider card"): foto em cover,
 * textura pontilhada centralizada e os feixes de luz por cima.
 */
function PhotoCard({ tall }: { tall: boolean }) {
  return (
    <div className={`relative w-[498px] shrink-0 overflow-clip rounded-[20px] bg-white ${tall ? "h-[689px]" : "h-[409px]"}`}>
      <img
        src="/img/results-photo.jpg"
        alt="Coach e aluna em treino funcional"
        loading="lazy"
        className="absolute top-0 left-[-206px] aspect-[1.4993] w-[1033px] max-w-none"
      />
      <img
        src="/img/results-texture.png"
        alt=""
        aria-hidden
        loading="lazy"
        className="absolute top-1/2 left-1/2 h-[753px] w-[1442px] max-w-none -translate-x-1/2 -translate-y-1/2"
      />
      <img
        src="/img/results-overlay.png"
        alt=""
        aria-hidden
        loading="lazy"
        className="absolute top-0 left-0 h-[545px] w-[1736px] max-w-none"
      />
    </div>
  );
}

/**
 * "Trusted By Hundreds": a trilha anda na horizontal conforme a seção cruza
 * o meio da tela — x de 512 a −1126px entre "topo no centro" e "base no
 * centro", suavizada por mola (stiffness 500 · damping 60), como no original.
 */
export function Results() {
  // alvo do scroll: camada absoluta do tamanho da seção
  const sectionRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const progress = useCenterProgress(sectionRef);
  // valores em pixel de layout (o transform é aplicado dentro do zoom)
  const raw = useTransform(progress, [0, 1], [512, -1126]);
  const x = useSpring(raw, { stiffness: 500, damping: 60, mass: 1 });

  return (
    <Section id="updates" tight className="flex flex-col items-start overflow-clip">
      <div ref={sectionRef} className="pointer-events-none absolute inset-0" aria-hidden />
      <div className="flex w-full flex-col items-start justify-center gap-[76px] overflow-clip">
        <div className="flex w-full flex-col items-center justify-center gap-2 overflow-clip md:gap-5">
          <WordReveal
            as="h2"
            lines={[results.title]}
            className="font-display w-full text-center text-[28px] leading-[1.2] text-white md:text-[40px] lg:text-[44px]"
          />
          <Reveal as="p" preset="fadeUp10" transition={springSoft} className={`${leadClass} w-full text-center`}>
            {results.lead}
          </Reveal>
        </div>

        <div className={`w-full ${reduce ? "overflow-x-auto" : ""}`} data-lenis-prevent={reduce ? true : undefined}>
          {/* movimento reduzido: trilha parada em 0 e rolagem horizontal nativa */}
          <motion.div style={{ x: reduce ? 0 : x }} className="relative z-10 flex h-[689px] w-full items-start gap-5">
            <div className="flex w-[500px] shrink-0 items-center justify-center">
              <PhotoCard tall />
            </div>
            <div className="flex w-[500px] shrink-0 flex-col items-start gap-5">
              <FeatureCard feature={results.card} className="h-[260px] w-[500px]" />
              <PhotoCard tall={false} />
            </div>
            <PhotoCard tall />
            <div className="flex w-[500px] shrink-0 flex-col items-start gap-5">
              <PhotoCard tall={false} />
              <FeatureCard feature={results.card} className="h-[260px] w-[500px]" />
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
