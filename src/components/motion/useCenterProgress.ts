"use client";

import { useMotionValue, useScroll, type MotionValue } from "framer-motion";
import { useEffect, type RefObject } from "react";

/**
 * Progresso 0 → 1 de um bloco cruzando o meio da tela: 0 com o topo no centro,
 * 1 com a base no centro (o `offset: ["start center", "end center"]` do
 * useScroll).
 *
 * Não usa `useScroll({ target })`: ele resolve o alvo pela cadeia de offsets
 * (pixel de layout) e compara com scrollY (pixel pintado). Com `zoom` na raiz
 * a animação começaria tarde e nunca completaria. Aqui tudo sai de
 * getBoundingClientRect() e innerHeight, que falam a mesma língua.
 */
export function useCenterProgress(ref: RefObject<Element | null>): MotionValue<number> {
  const progress = useMotionValue(0);
  const { scrollY } = useScroll();

  useEffect(() => {
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight / 2 - r.top) / (r.height || 1);
      progress.set(Math.min(1, Math.max(0, p)));
    };
    update();
    const unsub = scrollY.on("change", update);
    window.addEventListener("resize", update);
    return () => {
      unsub();
      window.removeEventListener("resize", update);
    };
  }, [ref, scrollY, progress]);

  return progress;
}
