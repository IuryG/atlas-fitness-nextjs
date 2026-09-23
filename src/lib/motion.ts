import type { Transition, TargetAndTransition } from "framer-motion";

/**
 * Curvas e estados iniciais lidos do bundle da Framer do site original
 * (constantes do componente da página e dos componentes internos).
 * Nome da constante original entre colchetes.
 */

/** [Ql] luzes do hero: fade de 2s, tween simétrico. */
export const tweenLights: Transition = { duration: 2, ease: [0.44, 0, 0.56, 1] };

/** [tu] menu, parágrafos e botões: mola 0.7s com leve rebote, atraso 0.4s. */
export const springSoft: Transition = { type: "spring", duration: 0.7, bounce: 0.2, delay: 0.4 };

/** [fu] cartão de números: mola curta. Também é a curva de todos os hovers. */
export const springQuick: Transition = { type: "spring", duration: 0.4, bounce: 0.2 };

/** [mu] grade de serviços: tween com arrancada forte. */
export const tweenSnap: Transition = { duration: 0.4, ease: [0.8, 0, 0.3, 0.94] };

/** [_u] entradas laterais, planos, CTA e rodapé. */
export const tweenBase: Transition = { duration: 0.4, ease: [0.44, 0, 0.56, 1] };

/** [nu] efeito de texto por palavra. */
export const wordEffect = {
  from: { opacity: 0.001, y: 10 },
  transition: { type: "spring", duration: 0.4, bounce: 0 } as Transition,
  stagger: 0.075,
};

/** Estados iniciais das entradas por rolagem (__framer__enter). */
export const enter = {
  fadeUp10: { opacity: 0, y: 10 }, // eu
  fromRight150: { opacity: 0, x: 150 }, // du
  fromLeft150: { opacity: 0, x: -150 }, // gu
  rise97: { opacity: 1, y: 97 }, // pu (sem fade)
  rise150: { opacity: 0, y: 150 }, // vu
  fade: { opacity: 0 }, // yu
  fromLeft80: { opacity: 0, x: -80 }, // bu
  fromRight194: { opacity: 0, x: 194 }, // xu
  rise56: { opacity: 0, y: 56 }, // Su
} satisfies Record<string, TargetAndTransition>;

export type EnterPreset = keyof typeof enter;

export const shown: TargetAndTransition = { opacity: 1, x: 0, y: 0 };

/** Limiar padrão da Framer para "entrou na tela" (__framer__threshold). */
export const THRESHOLD = 0.5;

/** Duração do Lenis: intensity 20 / 10. */
export const SMOOTH_SCROLL_DURATION = 2;
