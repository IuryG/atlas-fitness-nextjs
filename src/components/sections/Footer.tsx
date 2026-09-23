"use client";

import { motion } from "framer-motion";
import { brand, footer, marquee } from "@/lib/content";
import { springQuick, tweenBase } from "@/lib/motion";
import { Reveal } from "@/components/motion/Reveal";
import { Logo } from "@/components/ui/Logo";
import { Marquee } from "@/components/ui/Marquee";

/* sublinhado vermelho que cresce no hover (barra de 1px do original) */
function FooterLink({ href, label, className = "" }: { href: string; label: string; className?: string }) {
  return (
    <motion.a href={href} initial="rest" animate="rest" whileHover="hover" className={`flex flex-col items-start ${className}`}>
      <span className="text-[14.5px] leading-[1.2] text-white">{label}</span>
      <motion.span
        aria-hidden
        className="block h-px bg-red-line"
        variants={{ rest: { width: 0 }, hover: { width: "100%" } }}
        transition={springQuick}
      />
    </motion.a>
  );
}

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <Reveal preset="rise56" transition={tweenBase} className="flex w-full flex-col items-center md:flex-1">
      <p className="text-[12px] leading-[1.2] font-bold tracking-[1.5px] text-footer uppercase">{title}</p>
      {links.map((l, i) => (
        <FooterLink
          key={l.label}
          href={l.href}
          label={l.label}
          className={`${i === 0 ? "pt-[18px]" : "pt-[14px]"} ${i === links.length - 1 && links.length > 3 ? "pb-[14px]" : ""}`}
        />
      ))}
    </Reveal>
  );
}

/** Rodapé: letreiro vermelho, três colunas e o "FITNESS" gigante subindo 56px. */
export function Footer() {
  return (
    // o rodapé inteiro sobe 56px com fade ("Footer:margin")
    <Reveal
      as="footer"
      preset="rise56"
      transition={tweenBase}
      className="flex w-full flex-col items-start gap-6 overflow-clip pt-[60px]"
    >
      <Marquee items={marquee} />

      <div className="font-inter flex w-full flex-col items-center gap-5 px-16 pt-16 pb-10 text-center md:flex-row md:items-start md:gap-0 md:text-left lg:font-geist xl:px-[300px]">
        <Reveal preset="rise56" transition={tweenBase} className="flex w-full flex-col items-center md:w-[383px] md:shrink-0 md:items-start">
          {/* caixas do logo original: 262×55 no celular, 159×51 a partir do tablet */}
          <a
            href="#home"
            aria-label={`${brand.name} — início`}
            className="flex h-[55px] w-[262px] items-center justify-center md:h-[51px] md:w-[159px] md:justify-start"
          >
            <Logo className="text-[26px] md:text-[20px]" />
          </a>
          <p className="max-w-[300px] pb-6 text-[14px] leading-[1.7] text-footer">{footer.blurb}</p>
          <a href={footer.cta.href} className="font-inter flex flex-col items-start pb-1 text-[14px] leading-[1.2] font-semibold text-white">
            <span>{footer.cta.label}</span>
            <span aria-hidden className="block h-px w-full bg-red-line" />
          </a>
        </Reveal>

        <Column title={footer.navigate.title} links={footer.navigate.links} />

        <Reveal preset="rise56" transition={tweenBase} className="flex w-full flex-col items-center md:flex-1">
          <p className="text-[12px] leading-[1.2] font-bold tracking-[1.5px] text-footer uppercase">{footer.contact.title}</p>
          {footer.contact.links.map((l, i) => (
            <FooterLink key={l.label} href={l.href} label={l.label} className={i === 0 ? "pt-[18px]" : "pt-[14px]"} />
          ))}
          <div className="flex items-center justify-center gap-[10px] pt-[14px]">
            {footer.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.name}
                className="font-inter flex size-9 items-center justify-center rounded-full border border-solid border-white/15 text-[13px] text-white"
              >
                {s.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      <Reveal preset="rise56" transition={tweenBase} className="flex w-full flex-col items-center">
        <img src="/img/footer-wordmark.png" alt="" aria-hidden className="aspect-[8.885] w-full object-cover" />
      </Reveal>
    </Reveal>
  );
}
