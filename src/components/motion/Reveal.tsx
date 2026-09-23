"use client";

import { motion, useReducedMotion, type Transition } from "framer-motion";
import { useRef, type ComponentPropsWithoutRef, type ElementType, type ReactNode } from "react";
import { enter, shown, THRESHOLD, type EnterPreset } from "@/lib/motion";
import { useInViewThreshold } from "./useInViewThreshold";

type RevealProps = {
  children?: ReactNode;
  preset: EnterPreset;
  transition: Transition;
  /** false = repete a entrada toda vez que o bloco volta à tela */
  once?: boolean;
  threshold?: number;
  as?: "div" | "section" | "p" | "li" | "ul" | "a" | "article" | "footer" | "nav" | "form" | "span";
  className?: string;
} & Omit<ComponentPropsWithoutRef<"div">, "children" | "className">;

/**
 * Entrada por rolagem no molde de `__framer__enter` + `__framer__animate`.
 * Com prefers-reduced-motion o bloco já nasce no estado final.
 */
export function Reveal({
  children,
  preset,
  transition,
  once = true,
  threshold = THRESHOLD,
  as = "div",
  className,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const inView = useInViewThreshold(ref, { threshold, once });
  const Tag = motion[as] as ElementType;

  return (
    <Tag
      ref={ref}
      className={className}
      initial={reduce ? false : enter[preset]}
      animate={reduce || inView ? shown : enter[preset]}
      transition={transition}
      {...rest}
    >
      {children}
    </Tag>
  );
}
