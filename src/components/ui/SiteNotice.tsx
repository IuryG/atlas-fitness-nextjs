import { notice } from "@/lib/content";

/**
 * Aviso de peça de portfólio.
 *
 * A Atlas Fitness não existe: planos, preços, números e contatos servem à
 * demonstração. Isso estava só no README, que não acompanha o link — então o
 * aviso chega aqui, antes da primeira dobra. Mesmo formato dos outros sites do
 * portfólio: rótulo em caixa-alta na cor de destaque + uma frase curta.
 *
 * Fica no fluxo, acima do hero (o menu daqui não é fixo), e sai de cena com a
 * rolagem. Fundo preto puro para o vermelho do rótulo passar de 4.5:1.
 * No desktop a página tem zoom de 80%, por isso os tamanhos crescem no `lg`:
 * pintados, ficam ~10px no rótulo e ~13px na frase.
 */
export function SiteNotice() {
  return (
    <div
      role="note"
      className="relative z-20 flex w-full flex-wrap items-center justify-center gap-x-[14px] gap-y-[4px] border-b border-white/10 bg-black px-4 py-[9px] text-center md:px-10 lg:py-[11px]"
    >
      <strong className="font-geist text-[11px] leading-none font-semibold tracking-[0.18em] text-red uppercase lg:text-[13px]">
        {notice.label}
      </strong>
      <span className="font-geist text-[13px] leading-[1.5] text-copy lg:text-[16px]">{notice.text}</span>
    </div>
  );
}
