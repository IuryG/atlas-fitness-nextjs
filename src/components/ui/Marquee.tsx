"use client";

import { useAnimationFrame, useMotionValue, useReducedMotion, motion } from "framer-motion";
import { useEffect, useRef } from "react";

type MarqueeProps = {
  items: string[];
  /** px por segundo (medido no original: ~55 px/s para a esquerda) */
  speed?: number;
  /** fator de velocidade no hover (original desacelera para ~35%) */
  hoverFactor?: number;
};

/**
 * Faixa vermelha do rodapé. A velocidade é integrada quadro a quadro, então
 * a desaceleração do hover é contínua: sem salto e sem parar de vez.
 */
export function Marquee({ items, speed = 55, hoverFactor = 0.35 }: MarqueeProps) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const setRef = useRef<HTMLDivElement>(null);
  const width = useRef(0);
  const rate = useRef(1);
  const target = useRef(1);

  useEffect(() => {
    const el = setRef.current;
    if (!el) return;
    const measure = () => {
      width.current = el.offsetWidth;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (reduce || !width.current) return;
    // aproxima a taxa do alvo (~150ms de constante de tempo)
    rate.current += (target.current - rate.current) * Math.min(1, delta / 150);
    let next = x.get() - (speed * rate.current * delta) / 1000;
    if (next <= -width.current) next += width.current;
    x.set(next);
  });

  const group = (hidden?: boolean) => (
    <div ref={hidden ? undefined : setRef} className="flex shrink-0" aria-hidden={hidden}>
      {items.map((t) => (
        <div key={t} className="flex h-[25px] items-center gap-6 px-6">
          <span className="font-display text-[16px] leading-[1.2] tracking-[1px] whitespace-pre text-white">{t}</span>
          <span className="flex h-3 w-[6px] flex-col items-start opacity-60">
            <span className="block size-[5px] translate-y-[3px] rounded-full bg-white" />
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div
      className="relative h-[54px] w-full overflow-clip bg-red"
      onPointerEnter={() => (target.current = hoverFactor)}
      onPointerLeave={() => (target.current = 1)}
    >
      <motion.div style={{ x }} className="absolute top-[14px] left-[-177px] flex w-max">
        {group()}
        {group(true)}
        {group(true)}
      </motion.div>
    </div>
  );
}
