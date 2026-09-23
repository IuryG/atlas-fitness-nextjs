"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * "Entrou na tela" com o mesmo critério da Framer: fração **vertical** visível
 * da caixa de layout do bloco.
 *
 * Por que não IntersectionObserver: ele mede a caixa já transformada e já
 * cortada pelos ancestrais com overflow. Um bloco que entra deslocado (x +194,
 * y +56) dentro de um contêiner com `overflow: clip` — o texto do CTA, o
 * "FITNESS" do rodapé — fica cortado no estado inicial, nunca atinge o limiar e
 * nunca aparece. Aqui a posição é lida do rect descontando o próprio translate,
 * e o corte dos ancestrais e o eixo horizontal não contam.
 *
 * Limiar medido no original: `threshold × min(1, janela / altura do bloco)` —
 * um contêiner de 1710px numa janela de 844px dispara com ~25% visível.
 *
 * Com `zoom` na raiz, rect e innerHeight estão em pixel pintado e o translate em
 * pixel de layout; a escala entre os dois sai de rect.height / offsetHeight.
 *
 * `once: false` devolve false quando o bloco sai de vez da tela (a Framer tem
 * a flag, mas no site publicado ela não reinicia; as seções usam `once`).
 */
export function useInViewThreshold(
  ref: RefObject<Element | null>,
  { threshold = 0.5, once = true }: { threshold?: number; once?: boolean } = {},
) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current as HTMLElement | null;
    if (!el) return;

    let raf = 0;
    let visible = false;

    const check = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      if (!r.height) return;
      const scale = el.offsetHeight ? r.height / el.offsetHeight : 1;
      const t = getComputedStyle(el).transform;
      const ty = t && t !== "none" ? new DOMMatrixReadOnly(t).m42 * scale : 0;

      const top = r.top - ty;
      const bottom = top + r.height;
      const vh = window.innerHeight;
      const seen = Math.max(0, Math.min(bottom, vh) - Math.max(top, 0)) / r.height;
      const need = threshold * Math.min(1, vh / r.height);

      if (!visible && seen > 0 && seen >= need - 0.001) {
        visible = true;
        setInView(true);
        if (once) stop();
      } else if (visible && !once && seen === 0) {
        visible = false;
        setInView(false);
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    const stop = () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      stop();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, threshold, once]);

  return inView;
}
