import { features, type Feature } from "@/lib/content";
import { springSoft, tweenSnap } from "@/lib/motion";
import { Reveal } from "@/components/motion/Reveal";
import { WordReveal } from "@/components/motion/WordReveal";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { Section, leadClass } from "@/components/ui/Section";

/*
 * Todo card vai embrulhado: com flex-basis 0 e border-box, um card com padding
 * direto no item flex cresce 60px a mais que um card embrulhado.
 */
function Cell({ feature, className = "", tall = false }: { feature: Feature; className?: string; tall?: boolean }) {
  // CSS da Framer: 1ª linha com 260px sempre; 2ª linha com 260px só no "Tab 2" (lg) e
  // no Desktop (2xl) — no Laptop (xl) ela segue o conteúdo
  return (
    <div className={`w-full min-w-0 ${className}`}>
      <FeatureCard
        feature={feature}
        className={`size-full ${tall ? "min-h-[260px]" : "lg:min-h-[260px] xl:min-h-0 2xl:min-h-[260px]"}`}
      />
    </div>
  );
}

/**
 * Grade de serviços. No xl são duas linhas de 3; no tablet e no "Tab 2" viram
 * pares. O original resolve isso duplicando o 4º card entre as linhas — aqui
 * também. O contêiner inteiro sobe 97px ao entrar (tween com arrancada forte);
 * os cards da 1ª linha têm 260px de altura mínima, como lá.
 */
export function Features() {
  const [a, b, c, d, e, f] = features.items;

  return (
    <Section id="services" className="flex flex-col items-center gap-16">
      <div className="flex w-full flex-col items-center gap-5">
        <WordReveal
          as="h2"
          lines={[features.title]}
          className="font-fallback-sans w-full text-center text-[28px] leading-[1.34] text-white md:text-[40px] lg:font-fallback-serif lg:text-[44px] xl:w-[1320px] xl:max-w-none"
        />
        <Reveal
          as="p"
          preset="fadeUp10"
          transition={springSoft}
          className={`${leadClass} w-full text-center xl:w-[1320px] xl:max-w-none`}
        >
          {features.lead}
        </Reveal>
      </div>

      {/* no celular o contêiner tem altura fixa de 1710px (como no original) e as linhas centralizam */}
      <Reveal
        preset="rise97"
        transition={tweenSnap}
        className="flex h-[1710px] w-full flex-col items-center justify-center gap-[30px] md:h-auto"
      >
        <div className="flex w-full flex-col gap-[30px] md:grid md:grid-cols-2 md:gap-x-5 md:gap-y-[10px] lg:gap-[30px] xl:flex xl:flex-row xl:items-stretch">
          {[a, b, c].map((item) => (
            <Cell key={item.title} feature={item} tall className="xl:flex-1" />
          ))}
          <Cell feature={d} tall className="hidden md:block xl:hidden" />
        </div>

        <div className="flex w-full flex-col gap-[30px] md:flex-row md:items-stretch md:gap-5 lg:gap-[30px]">
          <Cell feature={d} className="md:hidden xl:block xl:flex-1" />
          {[e, f].map((item) => (
            <Cell key={item.title} feature={item} className="md:flex-1" />
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
