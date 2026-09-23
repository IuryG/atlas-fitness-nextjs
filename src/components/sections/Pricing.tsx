import { pricing, type Plan } from "@/lib/content";
import { springSoft, tweenBase } from "@/lib/motion";
import { Reveal } from "@/components/motion/Reveal";
import { WordReveal } from "@/components/motion/WordReveal";
import { Button } from "@/components/ui/Button";
import { CheckBadge, Divider, StarFour, UserIcon } from "@/components/ui/icons";
import { Section, leadClass } from "@/components/ui/Section";

const cardShadow =
  "shadow-[0px_1px_1px_0px_rgba(0,0,0,0.15),0px_5px_8px_0px_rgba(0,0,0,0.05),0px_25px_40px_0px_rgba(0,0,0,0.25)]";

/* deslocamento do ícone 3D (88px) dentro da moldura de 60px, medido por plano */
const iconOffset: Record<string, string> = {
  "Starter Transformation": "left-[-12px] top-[-14px]",
  "Pro Transformation": "left-[-10px] top-[-15px]",
  "Elite Performance": "left-[-16px] top-[-14px]",
};

function PlanBody({ plan }: { plan: Plan }) {
  return (
    <>
      <div className="flex w-full flex-col items-start gap-10">
        <Reveal preset="rise150" transition={tweenBase} className="relative size-[60px] overflow-clip">
          <img src={plan.icon} alt="" aria-hidden className={`absolute size-[88px] max-w-none ${iconOffset[plan.name] ?? ""}`} />
        </Reveal>
        <div className="flex w-full flex-col items-start gap-[30px]">
          <h3 className="font-ui text-[22px] leading-[1.15] font-semibold tracking-[-0.02em] text-white">{plan.name}</h3>
          <div className="flex flex-col items-start justify-center gap-4">
            <p className="font-ui text-[48px] leading-[1.15] font-semibold tracking-[-0.02em] whitespace-nowrap text-white">
              {plan.price}
            </p>
            <span className="flex items-center gap-[5px] rounded-[7px] bg-white px-[5px] py-1 text-black shadow-[0px_4px_8px_0px_rgba(0,0,0,0.05),0px_4px_4px_0px_rgba(0,0,0,0.02),0px_4px_4px_0px_rgba(0,0,0,0.12)]">
              <UserIcon />
              <span className="font-tight text-[13px] leading-[1.5] font-medium">{pricing.perUser}</span>
            </span>
          </div>
        </div>
      </div>

      <Divider className="w-full xl:w-[381px] xl:max-w-none" />

      <ul className="flex w-full flex-col items-start gap-3">
        {plan.features.map((f, i) => {
          const lead = i === 0;
          const strong = lead && plan.inherits;
          return (
            <li key={f} className="flex items-center gap-2">
              <CheckBadge className="shrink-0" />
              <span
                className={`font-ui text-[17px] leading-[1.5] ${lead ? "font-semibold" : "font-medium"} ${
                  strong ? "text-white" : "text-list"
                }`}
              >
                {f}
              </span>
            </li>
          );
        })}
      </ul>

      <div className={`flex w-full flex-col gap-[10px] ${plan.featured ? "items-center" : "items-start"}`}>
        {plan.featured ? (
          <Button variant="primary-lg" href="#contact">
            {pricing.cta}
          </Button>
        ) : (
          <Button variant="secondary" href="#contact" className="w-full">
            {pricing.cta}
          </Button>
        )}
        <p className="font-ui w-full text-center text-[15px] leading-[1.5] font-medium text-muted">{pricing.note}</p>
      </div>
    </>
  );
}

/**
 * Planos. Os cartões sobem 150px com fade; no xl ficam lado a lado alinhados
 * pela base (o destaque é mais alto), abaixo disso empilham.
 */
export function Pricing() {
  return (
    <Section id="pricing" tight className="flex flex-col items-start gap-16 overflow-clip">
      {/* textura pontilhada + duas manchas de luz vermelha na base */}
      <img
        src="/img/price-texture.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute top-[-12px] left-[-778px] z-0 aspect-[1.6] w-[calc(100%+1558px)] max-w-none opacity-20 md:left-[-1709px] md:w-[calc(100%+3418px)] lg:left-[-4px] lg:w-[calc(100%+8px)]"
      />
      <img
        src="/img/light-red-left.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-[-205px] z-0 aspect-[1.1889] w-[calc(100%+410px)] max-w-none md:left-0 md:w-[800px]"
      />
      <img
        src="/img/light-red-right.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-0 z-0 aspect-[1.1889] w-[800px] max-w-none"
      />

      <div className="relative z-10 flex w-full flex-col items-center gap-16">
        <div className="flex w-full flex-col items-center gap-5">
          <WordReveal
            as="h2"
            lines={[pricing.title]}
            className="font-fallback-sans w-full text-center text-[28px] leading-[1.34] text-white md:font-fallback-serif md:text-[44px] xl:w-[1320px] xl:max-w-none"
          />
          <Reveal
            as="p"
            preset="fadeUp10"
            transition={springSoft}
            className="font-geist w-full text-center text-[14px] leading-[1.2] font-medium text-copy md:text-[24px] xl:w-[1320px] xl:max-w-none"
          >
            {pricing.lead}
          </Reveal>
        </div>

        <Reveal
          preset="rise150"
          transition={tweenBase}
          className="flex w-full flex-col items-end gap-5 xl:flex-row"
        >
          {pricing.plans.map((plan) =>
            plan.featured ? (
              <Reveal
                key={plan.name}
                preset="rise150"
                transition={tweenBase}
                className="relative flex w-full flex-col items-start overflow-clip rounded-[24px_24px_30px_30px] bg-red-card xl:w-[355px] xl:shrink-0 2xl:w-[395px]"
              >
                <div className="relative flex h-[37px] w-full items-center justify-center gap-[6px] overflow-clip rounded-[24px_24px_0_0] bg-red pt-[6px] pb-2">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute top-[-120px] left-[20%] h-[300px] w-[60px] rotate-[25deg] bg-white opacity-15"
                  />
                  <span className="font-tight relative text-[15px] leading-[1.5] font-medium text-white">{pricing.badge}</span>
                  <StarFour className="relative text-white" />
                </div>
                <div className="relative flex w-full flex-col items-start justify-end gap-[30px] rounded-[24px] bg-card p-6 shadow-[0px_1px_1px_0px_rgba(0,0,0,0.15),0px_5px_8px_0px_rgba(0,0,0,0.05)]">
                  {/* contorno vermelho de 2px (a borda ::after da Framer) */}
                  <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] border-2 border-solid border-red-card" />
                  <PlanBody plan={plan} />
                </div>
              </Reveal>
            ) : (
              <Reveal
                key={plan.name}
                preset="rise150"
                transition={tweenBase}
                className={`flex w-full flex-col items-start rounded-[24px_24px_30px_30px] bg-card p-6 backdrop-blur-[6px] xl:flex-1 ${cardShadow} ${
                  plan.name.startsWith("Starter") ? "h-[661px] justify-between" : "justify-start gap-[30px]"
                }`}
              >
                <PlanBody plan={plan} />
              </Reveal>
            ),
          )}
        </Reveal>
      </div>
    </Section>
  );
}
