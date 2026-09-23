"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Fragment, useRef, type ElementType } from "react";
import { wordEffect } from "@/lib/motion";
import { useInViewThreshold } from "./useInViewThreshold";

/** Um trecho de texto; `accent` pinta o trecho na cor de destaque. */
export type Segment = { text: string; accent?: boolean };
/** Cada linha vira um bloco próprio (os <p> separados do original). */
export type Line = Segment[] | string;

type WordRevealProps = {
  lines: Line[];
  as?: "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
  lineClassName?: string;
  accentClassName?: string;
  /**
   * Pausa extra entre uma linha e a próxima. O efeito da Framer escalona
   * palavra a palavra (0.075s); no vídeo de referência a segunda linha do
   * hero só começa depois de a primeira terminar, daí o ajuste opcional.
   */
  lineDelay?: number;
  delay?: number;
  /** A Framer dispara o efeito de texto com threshold 0. */
  threshold?: number;
};

const toSegments = (line: Line): Segment[] => (typeof line === "string" ? [{ text: line }] : line);

/**
 * Efeito "appear" por palavra da Framer (tokenization: word):
 * opacity 0.001 → 1, y 10 → 0, mola sem rebote de 0.4s, 0.075s entre palavras.
 */
export function WordReveal({
  lines,
  as = "h2",
  className,
  lineClassName,
  accentClassName = "text-red",
  lineDelay = 0,
  delay = 0,
  threshold = 0,
}: WordRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const inView = useInViewThreshold(ref, { threshold, once: true });
  const Tag = as as ElementType;
  const label = lines.map((l) => toSegments(l).map((s) => s.text).join("")).join(" ");

  let index = 0;
  return (
    <Tag ref={ref} className={className} aria-label={label}>
      {lines.map((line, li) => {
        const words = toSegments(line).flatMap((seg) =>
          seg.text
            .split(/(\s+)/)
            .filter((w) => w.length > 0)
            .map((w) => ({ w, accent: seg.accent })),
        );
        return (
          <span key={li} className={lineClassName ?? "block"} aria-hidden>
            {words.map(({ w, accent }, wi) => {
              if (/^\s+$/.test(w)) return <Fragment key={wi}> </Fragment>;
              const i = index++;
              const d = delay + i * wordEffect.stagger + li * lineDelay;
              return (
                <motion.span
                  key={wi}
                  className={`inline-block ${accent ? accentClassName : ""}`}
                  initial={reduce ? false : wordEffect.from}
                  animate={reduce || inView ? { opacity: 1, y: 0 } : wordEffect.from}
                  transition={{ ...wordEffect.transition, delay: d }}
                >
                  {w}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}
