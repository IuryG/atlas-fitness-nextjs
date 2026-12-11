# Atlas Fitness — peça de portfólio em Next.js

Academia fictícia **Atlas Fitness**, construída em **Next.js 16 (App Router)**,
**TypeScript**, **Tailwind CSS v4**, **Framer Motion** e **Lenis**. É peça de
portfólio: planos, preços, números e contatos são de demonstração, e uma faixa no
topo da página avisa isso ao visitante (`SiteNotice`), no mesmo formato dos outros
sites do portfólio — sem citar a origem do layout, que fica só neste README.

**No ar:** https://atlas-fitness-psi.vercel.app

![Atlas Fitness](docs/captura.jpg)

A composição e as animações recriam com alta fidelidade o site
`https://considerate-years-311614.framer.app`. Mudanças em relação a ele:

- **Português do Brasil** (`<html lang="pt-BR">`), todo o texto em
  [`src/lib/content.ts`](src/lib/content.ts).
- **Marca Atlas Fitness**, com logo redesenhado (`Logo`): o "FITNESS" itálico com
  o traço vermelho curvo continua, e "ATLAS" entra em cima, pequeno e espaçado.
- **Preços em reais** (R$ 149 / 299 / 499 por mês) e endereço em São Paulo. O
  e-mail usa o domínio reservado `.example` e o telefone não disca: os domínios
  óbvios (`atlasfitness.com.br`, `.com`) existem e têm dono.
- **Sem o botão "Watch Video"** sobre a foto do hero (e sem o modal que ele abria).
- **Zoom de 80% no desktop** (seção abaixo).

```bash
npm install
npm run dev      # http://localhost:3222
npm run build && npm start
```

## Como as animações foram reproduzidas

Nada foi estimado a olho quando dava para ler a fonte: as curvas saíram do bundle
da Framer (`shared-lib.*.mjs`, constantes do componente da página e dos componentes
internos) e do JSON `__framer__appearAnimationsContent`. O vídeo de referência
serviu para confirmar o ritmo da entrada do hero, e o site ao vivo foi medido via
Chrome DevTools Protocol para o que só se vê rodando (scroll horizontal, letreiro,
hovers, gatilhos de entrada).

Tudo está centralizado em [`src/lib/motion.ts`](src/lib/motion.ts):

| Elemento | Original | Valores |
| --- | --- | --- |
| Feixes de luz do hero | `Ql` | opacity 0.001→1, tween 2s `[.44,0,.56,1]`, no carregamento |
| Títulos (palavra a palavra) | `nu` | opacity 0.001→1, y 10→0, mola 0.4s sem rebote, 0.075s entre palavras |
| Menu, parágrafos, botões do hero | `eu` + `tu` | opacity 0, y 10 → mola 0.7s · bounce 0.2 · atraso 0.4s |
| Cartão de números | `du` + `fu` | x 150 → mola 0.4s · bounce 0.2 |
| Grade de serviços | `pu` + `mu` | y 97 (sem fade), tween 0.4s `[.8,0,.3,.94]` |
| Foto / cartão vermelho do trainer | `gu` / `du` + `_u` | x −150 / +150, tween 0.4s |
| Planos | `vu` + `_u` | opacity 0, y 150, tween 0.4s |
| CTA: bloco / foto / texto | `yu` / `bu` / `xu` | fade · x −80 · x +194, tween 0.4s |
| Rodapé | `Su` | opacity 0, y 56, tween 0.4s |
| Todos os hovers | — | mola 0.4s · bounce 0.2 |
| Carrossel "Trusted By Hundreds" | scroll transform | x 512 → −1126px entre "topo da seção no centro da tela" e "base no centro", mola stiffness 500 · damping 60 |
| Letreiro vermelho | medido | ~55 px/s para a esquerda; desacelera para ~35% no hover, sem parar |
| Scroll suave | "Smooth Scroll" | Lenis com `duration: 2` (intensity 20 / 10) |

Primitivos reutilizáveis em `src/components/motion/`:

- `Reveal` — entrada por rolagem com os presets acima.
- `WordReveal` — efeito de texto por palavra (aceita trechos em destaque e várias linhas).
- `useInViewThreshold` — o gatilho de "entrou na tela".
- `SmoothScroll` — Lenis + âncoras internas.
- `MotionProvider` — `MotionConfig reducedMotion="user"`.

### Duas medições que contrariam a leitura do código

1. **Limiar de entrada.** A Framer declara `threshold: 0.5`, mas um bloco mais alto
   que a janela nunca ficaria 50% visível. Medindo no original, o limiar é escalado:
   `0.5 × min(1, altura da janela / altura do bloco)`. O contêiner de serviços do
   celular (1710px numa janela de 844px) dispara com ~25% visível.
2. **`animateOnce: false` não repete.** Vários blocos têm a flag, mas no site
   publicado a entrada não reinicia ao rolar de volta. As seções usam entrada única
   para ficar iguais ao que se vê.

O gatilho **não usa IntersectionObserver**: ele mede a caixa já transformada e já
cortada pelos ancestrais com `overflow: clip`. O texto do CTA (x +194px) e o
"FITNESS" do rodapé (y +56px) começam cortados pelo próprio contêiner e nunca
chegariam ao limiar — no celular simplesmente não apareciam. `useInViewThreshold`
lê o rect descontando o próprio translate e compara só a fração vertical com a
janela, como a Framer.

### Interações

- **Botões** (`Button`): três variantes do componente "Primary Button". O pequeno
  sobe e concentra os dois brilhos no hover; o grande escurece e ganha sombra
  vermelha; o branco fica rosado com borda cinza. Todos têm estado pressionado.
- **Menu**: a pílula de aba ativa troca no clique e rola até a seção; no celular o
  próprio cabeçalho cresce (empurra o hero) e o hambúrguer vira X.
- **Cards de serviço**: fundo vermelho, texto branco e ícone branco no hover.
- **Rodapé**: sublinhado vermelho cresce sob os links.

### `prefers-reduced-motion`

Três camadas: `MotionConfig reducedMotion="user"`; `Reveal` e `WordReveal` nascem
no estado final; o Lenis não liga e o carrossel horizontal fica parado com
rolagem horizontal nativa. Verificado emulando a preferência: nenhum elemento fica
oculto ou deslocado.

## Zoom global de 80%

Pedido do cliente: a página a 100% deve parecer o navegador a 80% (o original
parece grande demais com a escala de 125% do Windows). A raiz recebe
`zoom: var(--zoom)`, com `--zoom: 0.8` a partir de 1024px de janela; celular e
tablet ficam em 100% para não encolher texto e alvos de toque.

Com zoom na raiz, media query continua lendo a janela real. Por isso os
breakpoints do `@theme` estão em **pixels de janela**, escolhidos para cair nos
mesmos layouts que o navegador a 80% mostraria (layout = janela ÷ 0.8):

| Janela | Layout | Variante da Framer |
| --- | --- | --- |
| < 810 | = janela | Phone |
| 810 (`md`) | = janela | Tablet |
| 1024 (`lg`) | 1280 | "Tab 2" — o zoom começa aqui |
| 1152 (`xl`) | 1440 | Laptop |
| 1536 (`2xl`) | 1920 | Desktop |

Três pontos do código mediam a tela e foram adaptados, porque com zoom
`getBoundingClientRect`/`innerHeight`/`scrollY` estão em pixel pintado e
`offsetWidth`/transforms em pixel de layout:

- `useInViewThreshold` compara rect com `innerHeight` e converte o translate
  (pixel de layout) pela escala rect/offsetHeight.
- O carrossel usa `useCenterProgress` no lugar de `useScroll({ target })`, que
  começaria tarde e nunca completaria.
- O brilho dos botões anima `left/width/bottom` numéricos a partir da largura
  medida, em vez de animação de `layout`.

Conferido numa janela de 1464px (a do vídeo de referência) contra o original
renderizado a 80%: altura total 5942 × 5945px, carrossel percorrendo 512 → −1126px,
sem rolagem horizontal nas bordas de todos os breakpoints.

Para mudar a escala: troque `--zoom` no `globals.css` e recalcule `xl`/`2xl`
como 1440 × zoom e 1920 × zoom.

## Layout e breakpoints

Os cinco breakpoints são os da Framer (em pixels de layout: 810, 1024, 1440 e 1920;
em pixels de janela, veja a tabela acima). Gutters: 16 → 40 → 64 → 120 → 300px. As alturas fixas do
hero (1283 / 1258 / 1615 / 1376px) vêm do original — a foto com o casal e a
moldura branca faz parte da imagem de fundo (no original, o "Watch Video" era um PNG posicionado
sobre ela; aqui foi removido).

Antes do zoom, conferido contra o original em 1440, 1200, 900 e 390px: altura
total da página a até 5px de diferença em todas as larguras.

A 1ª linha de serviços tem 260px fixos sempre; a 2ª, só no "Tab 2" e no Desktop —
no Laptop ela segue o conteúdo (regra lida do CSS da Framer; em 1440 não aparece
porque o conteúdo já passa de 260px).

## Decisões de fidelidade que não são óbvias

- **Fonte dos títulos "Everything…", "More Than A Trainer…" e "Choose The Plan…".**
  No original eles pedem a família "Brigends Expanded" (sem "Regular"), que a Framer
  nunca carrega; o navegador cai no genérico — `serif` ou `sans-serif`, dependendo
  do título e do breakpoint. Reproduzi o que o original de fato mostra, com os
  mesmos genéricos (então bate em qualquer sistema). Para usar a fonte de exibição
  nesses títulos, troque `--font-fallback-serif` e `--font-fallback-sans` por
  `var(--font-display)` no `globals.css`.
- **Selos "Use For Free" / "Made in Framer"** e o botão "Edit Content" são da
  plataforma, não do site — ficaram de fora.
- **Duplicação do 4º card** na grade de serviços: o original repete o card entre as
  linhas para reagrupar 3 → 2 colunas; aqui também.
- O **vídeo de referência** cobre só o hero no desktop (carregamento, rolagem e o
  botão Watch Video). O restante — inclusive todo o celular — foi medido no site ao vivo.

## Estrutura

```
src/
  app/            layout (fontes via next/font), página, globals.css (tokens)
  lib/            content.ts (todo o texto), motion.ts (curvas e presets)
  components/
    motion/       Reveal, WordReveal, useInViewThreshold, SmoothScroll, MotionProvider
    ui/           Button, FeatureCard, Marquee, Section, icons
    sections/     Navbar, Hero, Stats, Features, Trainer, Pricing, Results, Newsletter, Footer
public/
  img/            imagens baixadas do template
  fonts/          Brigends Expanded (woff2 servido pelo template)
```

## Direitos dos assets

Fotos, ícones, o texto e a fonte **Brigends Expanded** vêm do template original.
É uma peça de estudo/portfólio: antes de uso comercial, troque as imagens e
confirme a licença da fonte.
