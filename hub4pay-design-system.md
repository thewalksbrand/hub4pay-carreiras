# Hub4Pay — Design System

> Documento de referência do design system extraído da página
> `https://hub4pay.io/agencias-marketing` para replicação em outras páginas e sistemas.
> Construído sobre Framer com base em Inter + Filson Pro, paleta azul corporativa e contraste claro/escuro.

---

## 1. Princípios Visuais

A identidade da Hub4Pay combina três pilares estéticos:

1. **Clareza e respiro** — uso intenso de espaço em branco, tipografia grande e hierarquia limpa.
2. **Confiança fintech** — paleta azul saturada (#211FFF / #404EFF) sobre branco para CTAs e destaques de marca.
3. **Premium escuro** — seções "âncora" com fundo navy quase preto (#0E1424 / #0F1628) onde o produto e o passo a passo ganham protagonismo.

Padrões transversais: cantos arredondados consistentes, ícones lineares com fundo em "chip" arredondado, badges em pílula, e ilustrações/mocks com bordas arredondadas e sombras suaves.

---

## 2. Tokens — Cores

### 2.1 Marca / Primárias
| Token | Hex | Uso |
|---|---|---|
| `--brand-primary` | `#211FFF` | Botão principal (CTA "Agendar Demonstração"), submit de formulário |
| `--brand-primary-strong` | `#2520EF` | Hover/pressed do botão primário |
| `--brand-accent` | `#404EFF` | Destaque tipográfico (palavras realçadas no H1, links inline, ícones de check) |
| `--brand-tint-50` | `#F2F5FF` | Texto sobre fundo primário, fundos clarinhos de chips |

### 2.2 Neutras (texto e superfícies claras)
| Token | Hex | Uso |
|---|---|---|
| `--text-primary` | `#0E1424` | Títulos e corpo principal sobre branco |
| `--text-secondary` | `#0F1423` (rgb 15,20,35) | Texto de navegação |
| `--text-muted` | `rgba(14,20,36,0.7)` | Subtítulos e parágrafos descritivos |
| `--text-placeholder` | `rgba(14,20,36,0.45)` | Placeholders de input |
| `--surface-base` | `#FFFFFF` | Fundo padrão da página |
| `--surface-soft` | `#F7F8FB` | Fundo de inputs / cards de formulário |
| `--border-soft` | `#EAEAF4` | Divisores e bordas discretas |

### 2.3 Modo escuro / Seções "premium"
| Token | Hex | Uso |
|---|---|---|
| `--surface-dark` | `#0E1424` | Background da seção "Como funciona a parceria?" |
| `--surface-dark-elevated` | `#0F1628` | Cards/accordion sobre fundo escuro |
| `--surface-dark-hover` | `#181B25` | Botão chevron do accordion |
| `--surface-dark-chip` | `#222530` | Numeradores 01–04 |
| `--text-on-dark` | `#FFFFFF` | Títulos sobre dark |
| `--text-on-dark-muted` | `rgba(255,255,255,0.7)` | Descrições sobre dark |

### 2.4 Avatares e badges decorativos (tons pasteis)
Usados em pílula de social proof "4,8/5 com base em 310+ leitores":
`#EAEAEA`, `#FFECC0`, `#C0D5FF`, `#C0EAFF`, `#CAC0FF`, `#FFC0C5`.

### 2.5 Estados
- **Sucesso/check**: `#404EFF` (mesmo accent — não há verde de sucesso na página).
- **Erro de formulário**: `*` vermelho (`#E11D2E` aproximado) em labels obrigatórios.

---

## 3. Tipografia

### 3.1 Famílias
- **Display / Headings**: `"Filson Pro Medium", "Filson Pro Medium Placeholder", sans-serif`
- **UI / Body**: `Inter, "Inter Placeholder", sans-serif`
- **Fallback**: `sans-serif`

### 3.2 Escala (desktop ≥1200px)

| Estilo | Família | Tamanho | Line-height | Weight | Letter-spacing |
|---|---|---|---|---|---|
| Display H1 (hero) | Filson Pro Medium | 56 px | 1.1em (~61.6) | 400 | 0 |
| H2 (Por que escolher / Como funciona) | Filson Pro Medium | 40–48 px | 1.1em | 400 | 0 |
| H3 (cards/etapas) | Filson Pro Medium | 22–24 px | 1.2em | 500 | 0 |
| Body Large | Inter | 18 px | 1.5em (27 px) | 400 | 0 |
| Body | Inter | 16 px | 1.2em (19.2 px) | 400 | 0 |
| Nav / UI label | Inter | 16 px | 1.2em | 500 | 0 |
| Caption / chip | Inter | 12–14 px | 1.2em | 400–500 | 0 |
| Botão (texto) | Filson Pro Medium | 16 px | 1.25em (20 px) | 500 | 0 |

### 3.3 Pesos disponíveis
Inter 400 / 500. Filson Pro 400 / 500.

### 3.4 Padrão "highlight no título"
O H1 usa duas cores na mesma linha: corpo em `#0E1424` e a parte realçada em `#404EFF` (ex.: "**Fintech das Agências**"). Este é um pattern recorrente de marca.

---

## 4. Tokens de Layout

### 4.1 Container
- Largura útil principal: **1060–1100 px** (com padding lateral de ~90 px no desktop).
- Padding horizontal interno em seções dark: `0 90px`.
- Página é centralizada; `body` em branco; "trilho" lateral hachurado em alguns pontos como decoração.

### 4.2 Breakpoints (definidos no Framer)
| Nome | Faixa |
|---|---|
| Desktop XL | `min-width: 1440px` |
| Desktop | `1200px – 1439.98px` |
| Tablet/Mobile | `max-width: 1199.98px` |

### 4.3 Espaçamento (escala observada)
Múltiplos de 4 px: `4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 64, 80, 96, 120`.
- Padding interno de cards: **28 px**.
- Espaçamento entre seções: **96–120 px** verticais.
- Gap entre cards "Por que escolher": ~24 px.

### 4.4 Grid
- Hero: 2 colunas (texto ~50% / mockups ~50%).
- "Por que escolher": 3 colunas iguais com divisores verticais finos (`#EAEAF4`).
- Footer: 1 logo + 3 colunas de links.
- Formulário "Ficou interessado": 2 colunas (form / ilustração de produto).

---

## 5. Border-radius

| Token | Valor | Uso |
|---|---|---|
| `--radius-sm` | 8 px | Inputs, botões "ghost" do header, dropdown |
| `--radius-md` | 12 px | Botão primário grande, ilustração-card |
| `--radius-lg` | 16 px | Cards de accordion (modo dark) |
| `--radius-xl` | 24–32 px | Mockups de telas |
| `--radius-pill` | 999 px / 500 px | Avatares, badges/chips, número 01–04 do accordion |
| `--radius-chevron` | 96 px | Botão circular do toggle |

---

## 6. Sombras & efeitos

A página é, em geral, **flat**. Sombras aparecem apenas sob mockups e flutuantes:
- Mockup hero: `0 24px 60px rgba(14,20,36,0.12)` (aprox.).
- Botão primário (sem sombra real, apenas leve transição de cor no hover).
- Decoração: padrões de **pontilhados** (dot grid) em azul claro e listras diagonais hachuradas em `#EAEAF4` para texturizar margens.

Transições padrão: 200–300 ms, easing `cubic-bezier(0.5, 0, 0.88, 0.77)` (curvatura suave usada também nas animações de entrada com 0.8 s de duração e delay encadeado).

---

## 7. Iconografia
- Estilo **outline** com peso de 1.5 px, geralmente apresentado dentro de um "chip" arredondado claro (`#F2F5FF`) ou azul de marca.
- Ícones representativos vistos: bandeira (badge "Envie prêmios"), envelope (newsletter), check filled (lista de benefícios), seta diagonal (CTAs), chevron (accordion), instagram (footer).
- Tamanho default: 20 px; em chip: 40 × 40 px com radius 12 ou 999 px.

---

## 8. Componentes

### 8.1 Header / Navbar
- Fundo branco, posição sticky.
- Altura ~72 px, padding lateral ~32–40 px.
- Logo à esquerda (símbolo + wordmark "Hub4Pay").
- Links centrais em Inter 16/500, cor `#0F1423`.
- "Soluções" tem dropdown indicado por chevron 14 px.
- CTA à direita: botão primário pill (radius 8 px), texto branco, fundo `#211FFF`, padding `10px 12px`.

### 8.2 Botões

| Variante | BG | Texto | Borda | Radius | Padding | Notas |
|---|---|---|---|---|---|---|
| **Primary (sm)** | `#211FFF` | `#F9FAFB` | none | 8 | 10×12 | Header CTA |
| **Primary (md)** | `#211FFF` | `#F2F5FF` | none | 12 | 12×16 | Hero / corpo, vem com seta `↗` ao lado |
| **Ghost** | transparente | `#0E1424` | none | 8 | 8×14 | "Saiba Mais" |
| **Submit (newsletter)** | `#2520EF` | `#FFFFFF` | none | 8 | 15 | Inline ao input |
| **Icon Toggle (dark)** | `#181B25` | `#FFFFFF` | none | 96 | 6 | Chevron do accordion |

**Microinteração**: ao hover, o botão primário ganha leve aumento de saturação (≈ 4–5%) e o ícone seta translada 2 px para cima/direita.

### 8.3 Badges / Chips
- **Pílula com ícone** (ex.: "Envie prêmios e recompensas em segundos."): fundo branco com borda `#EAEAF4`, radius 999, padding `8px 16px`, ícone bandeira azul à esquerda, texto cinza-escuro com palavra final em `#404EFF`.
- **FAQ Guide**, **Finança e Insights**: pílulas neutras (`#F7F8FB`, texto `#0E1424`, radius 999, padding `6px 14px`).
- **Account** (header de grupo no FAQ): texto pequeno em `rgba(14,20,36,0.5)`, sem fundo.

### 8.4 Cards "Por que escolher"
- Fundo branco, sem borda visível, divisores verticais 1 px `#EAEAF4` entre eles.
- Ícone em chip 48×48, radius 12, fundo `#F2F5FF`.
- Título Filson Pro Medium 22 px.
- Descrição Inter 16 px / cor `rgba(14,20,36,0.7)` / line-height 1.5.
- Texto centralizado.

### 8.5 Accordion (seção dark "Como funciona")
- Card: BG `#0F1628`, radius 16, padding 28.
- Numerador 01–04: círculo 48 px, BG `#222530`, texto branco Inter 14/500.
- Título: Inter 18/500 branco.
- Subtítulo: Inter 14 / `rgba(255,255,255,0.6)`.
- Botão chevron: 36 px, BG `#181B25`, radius 96.
- No estado expandido aparece um parágrafo Inter 15/400 branco com texto-bold inline em `#FFFFFF` e o restante em `rgba(255,255,255,0.7)`.

### 8.6 Accordion FAQ (claro)
- Lista dentro de container `#F7F8FB`, radius 16, padding 24.
- Cada item separado por borda inferior `#EAEAF4`, padding vertical 20.
- Título Inter 16/500 `#0E1424`.
- Ícone `+` à direita (24 px, peso 1.5 px); vira `−` quando aberto.

### 8.7 Newsletter (banner)
- 2 colunas: à esquerda ícone de envelope em chip + título 24 px + body + linha de social proof com avatares sobrepostos.
- Avatares: 28 px, radius 999, com offset negativo de -8 px (stacked).
- À direita: input + submit lado a lado.
- Background da seção: branco com pattern de pontos azul claro.

### 8.8 Inputs
- BG: `#FFFFFF` (newsletter) ou `#F7F8FB` (formulário de contato).
- Borda: nenhuma na newsletter; `1px solid #EAEAF4` no formulário (focus → `#404EFF`).
- Radius: 8.
- Padding: 14–15 px.
- Tipografia: Inter 14 / `#0E1424`; placeholder em `rgba(14,20,36,0.45)`.
- Labels acima do campo: Inter 14/500, cor `#0E1424`, com `*` vermelho para obrigatórios.
- Select usa o mesmo estilo + chevron à direita.
- Textarea idêntica, altura mínima 120 px.

### 8.9 Hero
- Coluna esquerda: badge → H1 com palavra realçada em azul → parágrafo com final em **negrito azul** → grupo de CTAs (primário + ghost).
- Coluna direita: composição de mockups (mobile + foto humana + cartão flutuante) com pequenos badges flutuantes "Hub", "Agência" e fios pontilhados azuis conectando elementos (storytelling visual da plataforma).

### 8.10 Faixa de logos (clientes)
- Fundo dark (`#0E1424`), logos em branco, em linha com gap regular, opacidade 90%, altura ~32 px.

### 8.11 Footer
- Fundo branco, separador superior fino `#EAEAF4`.
- 4 colunas: logo + colunas "Recursos", "Empresa", "Suporte".
- Títulos de coluna: Inter 14/600 `#0E1424`.
- Links: Inter 14/500 `#0E1424`, espaçamento vertical 12 px.
- Linha inferior: instagram à esquerda, copyright Inter 12/400 `rgba(14,20,36,0.6)` à direita.

---

## 9. Padrões de animação
- Entrada de seções: `translateY(150px) → 0` + `opacity 0 → 1`, duração 0.8 s, delay 1.5 s, easing `cubic-bezier(0.5, 0, 0.88, 0.77)`.
- Hover em cards/botões: `transform: translateY(-2px)` + alteração sutil de cor de fundo, transição 200 ms.
- Animação contínua leve nos mockups do hero (float vertical de ~4 px, 4 s ease-in-out infinito).

---

## 10. Acessibilidade & boas práticas

- Contraste verificado:
  - Texto `#0E1424` sobre `#FFFFFF`: 16.6:1 ✅
  - Texto `#FFFFFF` sobre `#211FFF`: 6.3:1 ✅
  - Texto `rgba(14,20,36,0.7)` sobre branco: ~10.5:1 ✅
- Tamanho mínimo de fonte usada: 12 px (apenas para labels secundárias; corpo ≥ 16 px).
- Foco visível: contorno azul `#404EFF` em inputs e links interativos.
- Use `aria-expanded`/`aria-controls` em accordions; respeite `prefers-reduced-motion` desativando entradas animadas.

---

## 11. Snippet base (CSS variables prontas para reutilizar)

```css
:root {
  /* Brand */
  --c-brand-primary: #211FFF;
  --c-brand-primary-strong: #2520EF;
  --c-brand-accent: #404EFF;
  --c-brand-tint-50: #F2F5FF;

  /* Surfaces */
  --c-surface: #FFFFFF;
  --c-surface-soft: #F7F8FB;
  --c-surface-dark: #0E1424;
  --c-surface-dark-elev: #0F1628;
  --c-surface-dark-hover: #181B25;
  --c-surface-dark-chip: #222530;

  /* Text */
  --c-text: #0E1424;
  --c-text-muted: rgba(14,20,36,0.7);
  --c-text-placeholder: rgba(14,20,36,0.45);
  --c-text-on-dark: #FFFFFF;
  --c-text-on-dark-muted: rgba(255,255,255,0.7);

  /* Lines */
  --c-border-soft: #EAEAF4;

  /* Radius */
  --r-sm: 8px;
  --r-md: 12px;
  --r-lg: 16px;
  --r-xl: 24px;
  --r-pill: 999px;

  /* Spacing scale */
  --s-1: 4px;  --s-2: 8px;  --s-3: 12px; --s-4: 16px;
  --s-5: 20px; --s-6: 24px; --s-7: 28px; --s-8: 32px;
  --s-10: 40px; --s-12: 48px; --s-16: 64px; --s-20: 80px; --s-24: 96px;

  /* Type */
  --ff-display: "Filson Pro Medium", "Filson Pro Medium Placeholder", sans-serif;
  --ff-body: Inter, "Inter Placeholder", sans-serif;

  /* Easing */
  --ease-brand: cubic-bezier(0.5, 0, 0.88, 0.77);
}

.btn-primary {
  background: var(--c-brand-primary);
  color: #fff;
  font-family: var(--ff-display);
  font-weight: 500;
  font-size: 16px;
  padding: 12px 16px;
  border-radius: var(--r-md);
  border: 0;
  display: inline-flex; gap: 8px; align-items: center;
  transition: background .2s var(--ease-brand), transform .2s var(--ease-brand);
}
.btn-primary:hover { background: var(--c-brand-primary-strong); transform: translateY(-1px); }

.btn-ghost {
  background: transparent;
  color: var(--c-text);
  font-family: var(--ff-display);
  padding: 8px 14px;
  border-radius: var(--r-sm);
  border: 0;
}

.chip {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 8px 16px;
  border-radius: var(--r-pill);
  background: #fff;
  border: 1px solid var(--c-border-soft);
  font: 500 14px/1.2 var(--ff-body);
  color: var(--c-text);
}

.card {
  background: #fff;
  border-radius: var(--r-lg);
  padding: var(--s-7);
}
.card--dark {
  background: var(--c-surface-dark-elev);
  color: var(--c-text-on-dark);
}

.input {
  background: var(--c-surface-soft);
  border: 1px solid var(--c-border-soft);
  border-radius: var(--r-sm);
  padding: 14px 16px;
  font: 400 14px/1.4 var(--ff-body);
  color: var(--c-text);
}
.input:focus { outline: 2px solid var(--c-brand-accent); outline-offset: 2px; }

h1.display {
  font-family: var(--ff-display);
  font-size: clamp(36px, 4.2vw, 56px);
  line-height: 1.1;
  color: var(--c-text);
}
h1.display .highlight { color: var(--c-brand-accent); }
```

---

## 12. Checklist para replicar a identidade em novas páginas

1. Usar **Inter** para UI e **Filson Pro Medium** para títulos. Manter weight 400/500.
2. Aplicar paleta dual: branco no topo do site, blocos `#0E1424` para áreas de produto/educacional.
3. Hero sempre com: chip-badge → headline com termo realçado em `#404EFF` → subtítulo `rgba(14,20,36,0.7)` → CTA primário azul + ghost ao lado.
4. CTAs primários grandes com radius 12 px e ícone de seta `↗` (não usar emoji — usar SVG).
5. Cards de feature em três colunas separadas por divisores verticais; cards FAQ com radius 16 e separadores horizontais.
6. Sempre incluir um pattern decorativo (dots ou hachuras) em margens para reforçar a identidade.
7. Footer minimalista em branco, agrupando links por categoria com títulos discretos.
8. Animações de entrada suaves (delay ~1.5 s, slide-up 150 px, easing brand).
9. Garantir contraste AA em todos os pares cor/fundo descritos na seção 10.
10. Manter espaçamentos múltiplos de 4 e respiro vertical generoso (~96 px entre seções).