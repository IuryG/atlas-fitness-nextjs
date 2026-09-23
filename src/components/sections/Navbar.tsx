"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { brand, nav } from "@/lib/content";
import { springQuick } from "@/lib/motion";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

/*
 * Mesma caixa do logo original (184×58). 21px deixa o conjunto com 44px de
 * altura: centralizado, o traço termina em 51px — exatamente onde o cabeçalho
 * fechado do celular corta (height 51 + overflow clip).
 */
function HomeLogo() {
  return (
    <a href="#home" aria-label={`${brand.name} — início`} className="flex h-[58px] w-[184px] shrink-0 items-center">
      <Logo className="text-[21px]" />
    </a>
  );
}

/** Ícone de menu que vira X (componente "Menu" da Framer, traço 2px). */
function MenuIcon({ open }: { open: boolean }) {
  const line = "absolute left-[3px] h-[2px] w-[18px] rounded-full bg-white";
  return (
    <span className="relative block size-6" aria-hidden>
      <motion.span className={line} style={{ top: 5 }} animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }} transition={springQuick} />
      <motion.span className={line} style={{ top: 11 }} animate={open ? { opacity: 0, scaleX: 0.4 } : { opacity: 1, scaleX: 1 }} transition={springQuick} />
      <motion.span className={line} style={{ top: 17 }} animate={open ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }} transition={springQuick} />
    </span>
  );
}

/**
 * Navbar.
 *  ≥810px  logo · pílula com Início/Novidades/Sobre nós (aba ativa troca no clique) · Começar agora
 *  <810px  logo + hambúrguer; aberto, o próprio cabeçalho cresce (empurra o hero)
 *          com fundo rgba(0,0,0,.32) e raio 20.
 */
export function Navbar() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop / tablet */}
      <nav aria-label="Principal" className="hidden w-full items-center justify-between md:flex">
        <div className="py-2">
          <HomeLogo />
        </div>

        <div className="font-ui flex items-center justify-center gap-[2px] rounded-full bg-white/80 p-[10px]">
          {nav.links.map((link, i) => {
            const isActive = i === active;
            return (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setActive(i)}
                aria-current={isActive ? "page" : undefined}
                className="relative flex items-center justify-center rounded-full px-4 py-3 text-[16px] leading-[1.2] font-semibold whitespace-nowrap"
                // só a pílula troca de aba; a cor do texto é fixa por link, como no original
                style={{ color: i === 0 ? "rgb(0, 0, 0)" : "rgb(65, 57, 65)" }}
                animate={{ backgroundColor: isActive ? "rgb(243, 241, 243)" : "rgba(243, 241, 243, 0)" }}
                transition={springQuick}
              >
                <motion.span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[inherit] border border-solid"
                  animate={{ borderColor: isActive ? "rgb(222, 229, 237)" : "rgba(222, 229, 237, 0)" }}
                  transition={springQuick}
                />
                <span className="relative">{link.label}</span>
              </motion.a>
            );
          })}
        </div>

        <Button variant="primary-sm" href={nav.cta.href}>
          {nav.cta.label}
        </Button>
      </nav>

      {/* Celular */}
      <motion.nav
        aria-label="Principal"
        className="flex w-full flex-col items-center overflow-clip md:hidden"
        initial={false}
        animate={
          open
            ? { height: "auto", backgroundColor: "rgba(0, 0, 0, 0.32)", borderRadius: 20 }
            : { height: 51, backgroundColor: "rgba(0, 0, 0, 0)", borderRadius: 0 }
        }
        transition={springQuick}
      >
        <motion.div
          className="flex w-full items-center justify-between"
          animate={{ paddingLeft: open ? 24 : 0, paddingRight: open ? 24 : 0, paddingTop: open ? 8 : 0, paddingBottom: open ? 8 : 0 }}
          transition={springQuick}
        >
          <HomeLogo />
          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="mobile-drawer"
            onClick={() => setOpen((o) => !o)}
            className="flex size-11 cursor-pointer items-center justify-center p-[10px]"
          >
            <MenuIcon open={open} />
          </button>
        </motion.div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="mobile-drawer"
              key="drawer"
              className="flex w-full flex-col items-center gap-3 px-6 pt-4 pb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={springQuick}
            >
              {nav.mobileLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-inter flex min-h-[22px] items-center text-[18px] leading-[1.2] font-medium text-[rgb(255,240,240)]"
                >
                  {link.label}
                </a>
              ))}
              <Button variant="primary-sm" href={nav.cta.href} onClick={() => setOpen(false)}>
                {nav.cta.label}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
