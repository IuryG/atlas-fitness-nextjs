"use client";

import { motion, type Variants } from "framer-motion";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { springQuick } from "@/lib/motion";
import { PixelArrow } from "./icons";

type Variant = "primary-sm" | "primary-lg" | "secondary";

type ButtonProps = {
  variant: Variant;
  href?: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
};

/*
 * Componente "Primary Button" da Framer, com as três variantes do original.
 * Estados lidos do bundle (hover/pressed com mola 0.4s · bounce 0.2):
 *   small     hover → #E60202, os dois brilhos sobem e encolhem para o centro
 *   large     hover → #DA0000 + sombra vermelha; pressed → #C30000 + sombra interna
 *   secondary hover → #FFF5F5 + borda cinza; pressed → #F5EEEE + sombra interna
 */
const surface: Record<Variant, Variants> = {
  "primary-sm": {
    rest: { backgroundColor: "rgb(240, 7, 8)", boxShadow: "inset 0px 0px 2px 0px rgb(255, 255, 255)" },
    hover: { backgroundColor: "rgb(230, 2, 2)" },
    tap: { backgroundColor: "rgb(230, 2, 2)" },
  },
  "primary-lg": {
    rest: {
      backgroundColor: "rgb(240, 7, 8)",
      boxShadow: "inset 0px 0px 2px 0px rgb(255, 255, 255), 0px 0px 0px 0px rgba(240, 7, 8, 0)",
    },
    hover: {
      backgroundColor: "rgb(218, 0, 0)",
      boxShadow: "inset 0px 0px 2px 0px rgb(255, 255, 255), 0px 12px 26px 0px rgba(240, 7, 8, 0.38)",
    },
    tap: {
      backgroundColor: "rgb(195, 0, 0)",
      boxShadow: "inset 0px 2px 4px 0px rgba(80, 0, 0, 0.28), 0px 0px 0px 0px rgba(240, 7, 8, 0)",
    },
  },
  secondary: {
    rest: { backgroundColor: "rgb(255, 255, 255)", boxShadow: "inset 0px 0px 2px 0px rgb(255, 255, 255)" },
    hover: { backgroundColor: "rgb(255, 245, 245)", boxShadow: "inset 0px 0px 0px 0px rgba(255, 255, 255, 0)" },
    tap: { backgroundColor: "rgb(245, 238, 238)", boxShadow: "inset 0px 2px 5px 0px rgba(120, 0, 0, 0.12)" },
  },
};

const border: Variants = {
  rest: { borderColor: "rgba(184, 184, 184, 0)" },
  hover: { borderColor: "rgba(184, 184, 184, 0.34)" },
  tap: { borderColor: "rgba(38, 38, 38, 0.28)" },
};

/*
 * Posição dos brilhos (Ellipse 5 / Ellipse 4) em cada variante. A Framer usa
 * left/right negativos; num <img> absoluto isso não estica (vale a largura
 * intrínseca), então a largura vai explícita: 100% + (|left| + |right|).
 * As classes valem até a largura do botão ser medida (render do servidor).
 */
const glowNearClass = {
  "primary-sm": "left-[-10px] w-[calc(100%+21px)] bottom-[-28px]",
  "primary-lg": "left-[-23px] w-[calc(100%+46px)] bottom-[-67px]",
};
const glowFarClass = {
  "primary-sm": "left-[-38px] w-[calc(100%+75px)] bottom-[-62px]",
  "primary-lg": "left-[-64px] w-[calc(100%+129px)] bottom-[-127px]",
};

type Box = { left: number; width: number; bottom: number };

/*
 * Mesmas posições em números, a partir da largura do botão (px de layout).
 * No hover do botão pequeno os dois brilhos sobem e encolhem para o centro
 * (105px e 82px). Anima-se left/width/bottom direto, e não com `layout`: a
 * animação de layout mede em pixel pintado e aplica em pixel de layout, o que
 * dá um tranco com o zoom da raiz.
 */
function glowBoxes(variant: "primary-sm" | "primary-lg", w: number, rise: boolean): { near: Box; far: Box } {
  if (rise) {
    return {
      near: { left: (w - 105) / 2, width: 105, bottom: -10 },
      far: { left: (w - 82) / 2, width: 82, bottom: -11 },
    };
  }
  return variant === "primary-sm"
    ? { near: { left: -10, width: w + 21, bottom: -28 }, far: { left: -38, width: w + 75, bottom: -62 } }
    : { near: { left: -23, width: w + 46, bottom: -67 }, far: { left: -64, width: w + 129, bottom: -127 } };
}

export function Button({ variant, href = "#", children, className = "", onClick, ariaLabel }: ButtonProps) {
  const [hovered, setHovered] = useState(false);
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLAnchorElement>(null);
  const isPrimary = variant !== "secondary";

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !isPrimary) return;
    const measure = () => setWidth(el.offsetWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isPrimary]);

  const glows =
    isPrimary && width > 0 ? glowBoxes(variant, width, variant === "primary-sm" && hovered) : null;

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileTap="tap"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      variants={surface[variant]}
      transition={springQuick}
      className={`font-ui relative isolate inline-flex min-h-[43px] cursor-pointer items-center justify-center gap-[10px] overflow-clip rounded-[10px] px-4 py-3 text-[16px] leading-[1.2] font-semibold whitespace-nowrap no-underline ${
        isPrimary ? "text-white" : "text-black"
      } ${className}`}
    >
      <span className="relative">{children}</span>
      {isPrimary && <PixelArrow className="relative h-[10px] w-[6px] shrink-0" />}

      {/* textura de pontos por cima de tudo, como no original */}
      <img
        src="/img/texture-dots.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute top-[-46px] right-[-16px] left-[-16px] z-0 aspect-[1.2119] w-[calc(100%+32px)] max-w-none opacity-50"
      />

      {isPrimary && (
        <>
          <motion.img
            initial={false}
            animate={glows?.near}
            transition={springQuick}
            src="/img/btn-glow-1.png"
            alt=""
            aria-hidden
            className={`pointer-events-none absolute z-0 aspect-[2.5248] h-auto max-w-none ${glowNearClass[variant]}`}
          />
          <motion.img
            initial={false}
            animate={glows?.far}
            transition={springQuick}
            src="/img/btn-glow-2.png"
            alt=""
            aria-hidden
            className={`pointer-events-none absolute z-0 aspect-[1.9408] h-auto max-w-none ${glowFarClass[variant]}`}
          />
        </>
      )}

      {!isPrimary && (
        <motion.span
          aria-hidden
          variants={border}
          transition={springQuick}
          className="pointer-events-none absolute inset-0 rounded-[inherit] border border-solid"
        />
      )}
    </motion.a>
  );
}
