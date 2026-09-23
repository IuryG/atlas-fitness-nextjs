"use client";

import { motion, useReducedMotion } from "framer-motion";
import { hero } from "@/lib/content";
import { springSoft, tweenLights } from "@/lib/motion";
import { Reveal } from "@/components/motion/Reveal";
import { WordReveal, type Line } from "@/components/motion/WordReveal";
import { Button } from "@/components/ui/Button";
import { Navbar } from "./Navbar";

/**
 * Hero. A foto com o casal e a moldura branca já vem pronta na imagem de fundo
 * (é assim no original). O botão "Watch Video" do original foi removido a
 * pedido do cliente. Alturas fixas por breakpoint, como na Framer, para a
 * moldura cair no lugar.
 */
export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex h-[1283px] w-full flex-col items-center gap-[120px] overflow-clip px-4 pt-10 md:h-[1258px] md:px-10 lg:h-[1615px] lg:px-7 xl:h-[1376px] xl:px-0"
    >
      <img
        src="/img/hero-bg.png"
        alt=""
        aria-hidden
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover"
      />

      {/* Feixes de luz: fade de 2s ao carregar */}
      <motion.img
        src="/img/hero-light-right.png"
        alt=""
        aria-hidden
        initial={reduce ? false : { opacity: 0.001 }}
        animate={{ opacity: 1 }}
        transition={tweenLights}
        className="pointer-events-none absolute top-0 left-[-120px] z-0 aspect-[1.2395] w-[calc(100%+274px)] max-w-none md:right-[-140px] md:left-auto md:w-[700px] lg:right-[-139px] lg:w-[1300px]"
      />
      <motion.img
        src="/img/hero-light-left.png"
        alt=""
        aria-hidden
        initial={reduce ? false : { opacity: 0.001 }}
        animate={{ opacity: 1 }}
        transition={tweenLights}
        className="pointer-events-none absolute top-[-30px] left-[-203px] z-0 aspect-[1.2413] w-[664px] max-w-none md:top-0 md:left-[-140px] md:w-[700px] lg:left-[-128px] lg:w-[1300px]"
      />

      <Reveal preset="fadeUp10" transition={springSoft} className="relative z-10 w-full xl:w-[1320px]">
        <Navbar />
      </Reveal>

      <div className="relative z-10 flex w-full flex-col items-center gap-10 xl:w-auto">
        <div className="flex w-full flex-col items-center gap-[10px] xl:w-auto">
          <WordReveal
            as="h1"
            lines={hero.title as Line[]}
            lineDelay={0.15}
            className="font-display w-full text-center text-[28px] leading-[1.2] text-white md:text-[40px] lg:text-[54px] xl:w-auto xl:text-[64px] xl:whitespace-pre"
          />
          <Reveal
            preset="fadeUp10"
            transition={springSoft}
            className="font-geist w-full text-center text-[14px] leading-[1.2] font-medium text-copy md:text-[18px] lg:text-[20px] xl:w-auto xl:text-[24px] xl:whitespace-nowrap"
          >
            {hero.lead.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </Reveal>
        </div>

        <Reveal
          preset="fadeUp10"
          transition={springSoft}
          className="flex w-full flex-col items-center justify-center gap-5 md:w-auto md:flex-row"
        >
          <Button variant="secondary" href={hero.secondary.href}>
            {hero.secondary.label}
          </Button>
          <Button variant="primary-lg" href={hero.primary.href}>
            {hero.primary.label}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
