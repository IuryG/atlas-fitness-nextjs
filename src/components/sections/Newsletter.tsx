"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { newsletter } from "@/lib/content";
import { springQuick, tweenBase } from "@/lib/motion";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Cartão de newsletter. O bloco aparece em fade, a foto entra pela esquerda
 * (−80px) e o texto pela direita (+194px). Lado a lado só no xl; abaixo disso
 * a foto vira um quadrado na largura toda.
 */
export function Newsletter() {
  const [sent, setSent] = useState(false);

  return (
    <div
      id="contact"
      className="flex w-full flex-col items-center px-4 py-[100px] md:px-16 xl:px-[120px] 2xl:px-[300px]"
    >
      <Reveal
        preset="fade"
        transition={tweenBase}
        className="relative flex w-full flex-col items-center gap-10 overflow-clip rounded-[20px] bg-[linear-gradient(117deg,rgb(21,21,21)_0%,rgb(13,13,13)_100%)] p-10 xl:flex-row"
      >
        {/* manchas de luz: no xl ocupam a altura toda + 333px; abaixo, posições do tablet */}
        <img
          src="/img/light-red-right.png"
          alt=""
          aria-hidden
          className="pointer-events-none absolute top-[-14px] left-[-449px] aspect-[1.1889] w-[calc(100%+449px)] max-w-none xl:top-[-333px] xl:right-0 xl:left-auto xl:h-[calc(100%+333px)] xl:w-auto"
        />
        <img
          src="/img/light-red-left.png"
          alt=""
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-0 aspect-[1.1889] w-[462px] max-w-none xl:top-[-333px] xl:h-[calc(100%+333px)] xl:w-auto"
        />

        <Reveal
          preset="fromLeft80"
          transition={tweenBase}
          className="relative aspect-square w-full shrink-0 overflow-clip rounded-[20px] xl:aspect-auto xl:h-[260px] xl:w-[340px]"
        >
          <img
            src="/img/cta-gym.jpg"
            alt="Atleta levantando uma barra no chão da academia"
            loading="lazy"
            className="absolute inset-0 size-full rounded-[20px] object-cover"
          />
        </Reveal>

        <Reveal
          preset="fromRight194"
          transition={tweenBase}
          className="relative flex w-full flex-col items-center gap-5 xl:w-[640px] xl:items-start"
        >
          <div className="flex items-start gap-[10px]">
            <span className="font-inter flex h-[30px] items-center rounded-full bg-white px-4 text-[13px] leading-[1.2] font-semibold text-[rgb(10,10,10)]">
              {newsletter.tags[0]}
            </span>
            <span className="font-inter flex h-[30px] items-center rounded-full bg-field px-4 text-[13px] leading-[1.2] text-footer">
              {newsletter.tags[1]}
            </span>
          </div>

          <h2 className="font-display w-full text-center text-[20px] leading-[1.2] text-white md:text-[24px] xl:text-left">
            {newsletter.title.before}
            <em className="text-red">{newsletter.title.accent}</em>
            {newsletter.title.after}
          </h2>

          <form
            className="flex w-full max-w-[418px] items-start rounded-full bg-field p-[6px]"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              e.currentTarget.reset();
            }}
          >
            <label htmlFor="newsletter-email" className="sr-only">
              E-mail
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder={sent ? newsletter.thanks : newsletter.placeholder}
              className="h-[42px] min-w-0 flex-1 bg-transparent px-4 font-[Arial,sans-serif] text-[14px] text-white outline-none placeholder:text-footer"
            />
            <motion.button
              type="submit"
              aria-label={newsletter.submit}
              whileTap={{ scale: 0.94 }}
              transition={springQuick}
              className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-[20px] bg-red font-[Arial,sans-serif] text-[13px] text-white"
            >
              ➤
            </motion.button>
          </form>
        </Reveal>
      </Reveal>
    </div>
  );
}
