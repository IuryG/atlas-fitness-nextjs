import { stats } from "@/lib/content";
import { springQuick, springSoft } from "@/lib/motion";
import { Reveal } from "@/components/motion/Reveal";
import { WordReveal } from "@/components/motion/WordReveal";
import { Section, leadClass } from "@/components/ui/Section";

/** "KPI" do original: título + cartão vermelho de números que entra pela direita. */
export function Stats() {
  return (
    <Section className="flex flex-col items-center justify-center gap-5 overflow-clip lg:flex-row">
      <div className="flex w-full flex-col items-start gap-[10px] lg:flex-1">
        <WordReveal
          as="h2"
          lines={[stats.title.join(" ")]}
          className="font-display w-full text-center text-[28px] leading-[1.2] text-white md:text-[40px] lg:text-left lg:text-[44px]"
        />
        <Reveal as="p" preset="fadeUp10" transition={springSoft} className={`${leadClass} w-full text-center lg:text-left`}>
          {stats.lead}
        </Reveal>
      </div>

      <Reveal
        preset="fromRight150"
        transition={springQuick}
        className="relative flex h-[424px] w-full flex-col items-center justify-center gap-[10px] overflow-clip rounded-[20px] bg-red-kpi lg:flex-1"
      >
        {stats.numbers.map((n) => (
          <div key={n.label} className="relative flex flex-col items-center justify-center gap-[10px] p-4">
            <p className="font-bebas text-[64px] leading-none whitespace-pre text-white">{n.value}</p>
            <p className="font-geist text-[24px] leading-[1.2] font-medium whitespace-pre text-white">{n.label}</p>
          </div>
        ))}
        <img
          src="/img/texture-dots.png"
          alt=""
          aria-hidden
          className="pointer-events-none absolute top-[-23px] left-[-46px] aspect-[1.2119] w-[calc(100%+93px)] max-w-none opacity-50"
        />
      </Reveal>
    </Section>
  );
}
