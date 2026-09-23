import { trainer } from "@/lib/content";
import { springSoft, tweenBase } from "@/lib/motion";
import { Reveal } from "@/components/motion/Reveal";
import { WordReveal } from "@/components/motion/WordReveal";
import { CheckBadge, CheckCircle } from "@/components/ui/icons";
import { Section, leadClass } from "@/components/ui/Section";

/**
 * "More Than A Trainer": foto com cartão branco (entra pela esquerda) e o
 * cartão vermelho de destaque (entra pela direita). Empilha abaixo do xl.
 */
export function Trainer() {
  return (
    <Section id="about" className="flex flex-col items-center gap-16">
      <div className="flex w-full flex-col items-center gap-5">
        <WordReveal
          as="h2"
          lines={[trainer.title]}
          className="font-fallback-sans w-full text-center text-[28px] leading-[1.34] text-white md:text-[40px] lg:text-[44px] xl:w-[1320px] xl:max-w-none"
        />
        <Reveal
          as="p"
          preset="fadeUp10"
          transition={springSoft}
          className={`${leadClass} w-full text-center xl:w-[1320px] xl:max-w-none`}
        >
          {trainer.lead}
        </Reveal>
      </div>

      <div className="flex w-full flex-col items-center gap-[30px] md:gap-5 lg:gap-[30px] xl:flex-row">
        {/* Foto + cartão "1:1 Personal Coaching" */}
        <Reveal
          preset="fromLeft150"
          transition={tweenBase}
          className="relative flex h-[688px] w-full flex-col items-start justify-end gap-2 rounded-[20px] p-[30px] shadow-[0px_1px_4px_0px_rgba(12,12,13,0.05)] xl:w-[762px] xl:shrink-0"
        >
          <img
            src="/img/trainer.png"
            alt="Coach orientando uma aluna no treino com cordas"
            className="absolute inset-0 size-full rounded-[20px] object-cover"
          />
          <div className="relative flex w-full max-w-[450px] flex-col items-start gap-2 rounded-[20px] bg-white p-[30px] shadow-[0px_1px_4px_0px_rgba(12,12,13,0.05)]">
            <h3 className="font-geist text-[26px] leading-[34px] font-bold tracking-[-0.02em] text-black">
              {trainer.coaching.title}
            </h3>
            <ul className="flex w-full flex-col gap-2">
              {trainer.coaching.points.map((p, i) => (
                <li key={p} className="flex items-center gap-2">
                  <CheckBadge className="shrink-0" />
                  <span className={`font-ui text-[17px] leading-[1.5] text-black ${i === 0 ? "font-semibold" : "font-medium"}`}>
                    {p}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Cartão vermelho de destaque */}
        <Reveal
          preset="fromRight150"
          transition={tweenBase}
          className="relative flex h-[688px] w-full flex-col items-center justify-center gap-7 overflow-clip rounded-[20px] p-[30px] shadow-[0px_1px_4px_0px_rgba(12,12,13,0.05)] md:items-start md:justify-start xl:flex-1"
        >
          <img src="/img/trainer-info-bg.png" alt="" aria-hidden className="absolute inset-0 size-full rounded-[20px] object-cover" />
          <div className="relative flex w-full flex-col items-center gap-5 md:items-start">
            {/* texto único que quebra pela largura: 100% no celular e no xl, 468px nos demais */}
            <WordReveal
              as="h3"
              lines={[trainer.highlight.title]}
              className="font-geist w-full text-center text-[36px] leading-[1.2] font-bold text-white md:w-[468px] md:max-w-full md:text-left md:text-[56px] xl:w-full xl:text-[40px] 2xl:w-[468px] 2xl:text-[56px]"
            />
            <WordReveal
              as="p"
              lines={[trainer.highlight.rating]}
              className="font-geist text-center text-[26px] leading-[1.2] font-bold text-white md:text-left"
            />
          </div>
          {trainer.highlight.tags.map((tag) => (
            <div key={tag} className="relative flex w-[293px] items-center gap-2 overflow-clip rounded-[40px] bg-pill p-[10px]">
              <CheckCircle className="shrink-0" />
              <span className="font-mono text-[16px] leading-[20px] font-medium tracking-[-0.02em] text-pill-text">{tag}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
