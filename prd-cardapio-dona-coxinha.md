# PRD — Cardápio Digital · Dona Coxinha
> Versão 1.0 · Projeto Escolar de Empreendedorismo  
> Desenvolvido por: Emillyne & Maria Clara  
> Documento para uso no Antigravity IDE

---

## 1. Visão Geral

O **Cardápio Digital da Dona Coxinha** é uma página web estática, mobile-first, acessada via QR Code presente em um banner físico na escola ou enviada automaticamente via WhatsApp. O objetivo é apresentar os produtos, sabores e kits disponíveis, e converter o visitante em um pedido via WhatsApp com um único toque.

---

## 2. Objetivo do Produto

- Exibir o cardápio de mini coxinhas de forma clara, visual e apetitosa
- Apresentar os kits disponíveis com preços e benefícios de cada opção
- Converter visitantes em pedidos via WhatsApp com CTA direto
- Reforçar a identidade visual da marca Dona Coxinha

---

## 3. Público-Alvo

**Primário:** Alunos do ensino fundamental (10–14 anos), acessando via smartphone durante o intervalo escolar.  
**Secundário:** Professores e funcionários da escola.

**Contexto de acesso:** Dispositivo mobile, conexão via Wi-Fi escolar ou dados móveis, em sessão curta de 30–60 segundos. O usuário decide rápido — o cardápio precisa ser imediato.

---

## 4. Stack Técnica

| Item | Definição |
|---|---|
| Framework | Next.js 15 (App Router) |
| Linguagem | TypeScript |
| Estilização | Tailwind CSS v4 |
| Deploy | Vercel |
| Hospedagem de assets | Vercel / pasta `/public` |
| Sem backend | Aplicação 100% estática (SSG) |
| Sem banco de dados | Conteúdo hardcoded na v1 |

---

## 5. Escopo da v1

### Incluído
- Página única (single page) com scroll vertical
- Header com logo e nome da marca
- Seção de apresentação do negócio (hero)
- Seção de sabores disponíveis
- Seção de kits com preços e CTA
- Footer com contato via WhatsApp
- Botão flutuante de pedido (WhatsApp)
- Totalmente responsivo (mobile-first)
- Meta tags para compartilhamento (OG tags)

### Não incluído na v1
- Sistema de pedidos próprio
- Pagamento online
- Área administrativa
- Autenticação
- Múltiplas páginas
- Carrinho de compras
- Histórico de pedidos

---

## 6. Design System

### 6.1 Paleta de Cores

```
--color-primary:     #F5C842   /* Amarelo Dona Coxinha — principal */
--color-primary-dark:#D4A820   /* Amarelo escuro — hover, bordas */
--color-secondary:   #2C7A4B   /* Verde — elementos de suporte */
--color-secondary-dark: #1E5A35 /* Verde escuro — hover */
--color-bg:          #FFFBF0   /* Off-white quente — fundo geral */
--color-bg-card:     #FFFFFF   /* Branco — cards */
--color-text-primary:#1A1A1A   /* Quase preto — títulos */
--color-text-muted:  #6B6B6B   /* Cinza médio — subtextos */
--color-border:      #F0E8D0   /* Bege claro — bordas suaves */
--color-whatsapp:    #25D366   /* Verde WhatsApp oficial */
```

### 6.2 Tipografia

```
Font Display (títulos):  'Fredoka One', cursive         → Google Fonts
Font Body (textos):      'Nunito', sans-serif           → Google Fonts
```

Escala tipográfica (mobile):
```
h1: 2rem / font-display / font-bold
h2: 1.5rem / font-display / font-bold
h3: 1.125rem / font-body / font-semibold
body: 1rem / font-body / font-normal
small: 0.875rem / font-body / font-normal
```

### 6.3 Espaçamento

Seguir escala padrão do Tailwind. Preferir múltiplos de 4px.  
Padding horizontal de seções: `px-4` (mobile) → `px-6` (sm) → `px-8` (md).

### 6.4 Bordas e Sombras

```
border-radius padrão: rounded-2xl (cards)
border-radius botões: rounded-full
sombra cards: shadow-md com cor levemente amarelada
```

### 6.5 Tokens de Componentes

```
/* Botão primário */
bg: #F5C842 | text: #1A1A1A | hover: #D4A820
padding: py-3 px-6 | radius: rounded-full | font: font-semibold

/* Botão WhatsApp */
bg: #25D366 | text: #FFFFFF | hover: #1DA851
padding: py-4 px-8 | radius: rounded-full | font: font-bold | shadow: shadow-lg

/* Card de kit */
bg: #FFFFFF | border: 1px solid #F0E8D0 | radius: rounded-2xl | shadow: shadow-md
*/
```

---

## 7. Arquitetura de Telas

### Estrutura da Página (scroll único)

```
<Page>
  <FloatingWhatsAppButton />     ← fixo na tela, canto inferior direito
  <Header />                     ← logo + nome da marca
  <HeroSection />                ← tagline + chamada para ação
  <FlavorsSection />             ← os 4 sabores em cards
  <KitsSection />                ← 3 kits com preços e CTA
  <HowToOrderSection />          ← fluxo de pedido (3 passos)
  <Footer />                     ← contato + créditos
</Page>
```

---

## 8. Especificação de Componentes

### 8.1 `<Header />`

- Fundo: `#F5C842`
- Conteúdo: Logo SVG/PNG à esquerda + nome "Dona Coxinha" à direita (ou centralizado)
- Altura: `h-16`
- Sticky no topo: `position: sticky; top: 0; z-index: 50`
- Sombra leve ao rolar: adicionar via `useScrollEffect` (shadow-sm após 10px de scroll)

**Props:** nenhuma (estático)

---

### 8.2 `<HeroSection />`

- Fundo: gradiente suave de `#FFFBF0` para `#FFF8E1`
- Padding: `py-12 px-4`
- Layout: centralizado, coluna única

**Conteúdo:**
```
[Ícone/ilustração de coxinha] ← imagem PNG em /public/images/coxinha-hero.png
                                 Tamanho: 160x160px, centralizada

Título (h1):
"Mini Coxinhas
quentinhas e irresistíveis! 🔥"

Subtítulo (p):
"Feitas com muito carinho, disponíveis em 4 sabores.
Peça agora pelo WhatsApp e retire no intervalo!"

[Botão CTA]:
"Quero pedir agora 🛒" → abre WhatsApp (ver seção 11)
```

---

### 8.3 `<FlavorsSection />`

- Fundo: `#FFFFFF`
- Padding: `py-10 px-4`
- Título da seção (h2): `"Nossos Sabores"`
- Subtítulo (p muted): `"Escolha o seu favorito — ou leve todos! 😋"`
- Layout: grid `grid-cols-2 gap-3` (mobile) → `grid-cols-4 gap-4` (md)

**Dados dos Sabores (array hardcoded):**

```typescript
const flavors = [
  {
    id: 1,
    name: "Frango",
    emoji: "🍗",
    description: "Recheio cremoso de frango temperado",
    color: "#FFF8E1",   // fundo do card
    badge: null
  },
  {
    id: 2,
    name: "Carne",
    emoji: "🥩",
    description: "Carne moída suculenta e bem temperada",
    color: "#FFF0F0",
    badge: null
  },
  {
    id: 3,
    name: "Frango com Catupiry",
    emoji: "🧀",
    description: "Frango + catupiry original cremoso",
    color: "#F0FFF4",
    badge: "⭐ Mais pedido"
  },
  {
    id: 4,
    name: "Carne com Catupiry",
    emoji: "🤤",
    description: "Carne moída + catupiry original",
    color: "#FFF0F8",
    badge: null
  }
]
```

**`<FlavorCard />`** — estrutura visual:
```
┌────────────────┐
│   [emoji 2rem] │
│                │
│  Nome Sabor    │  ← font-semibold
│  Descrição     │  ← text-sm text-muted
│                │
│ [badge se tiver] │ ← pill verde pequeno
└────────────────┘
```

---

### 8.4 `<KitsSection />`

- Fundo: `#FFFBF0`
- Padding: `py-10 px-4`
- Título da seção (h2): `"Escolha seu Kit"`
- Subtítulo (p muted): `"Quanto mais, mais em conta fica!"`
- Layout: coluna única (mobile), cards empilhados

**Dados dos Kits (array hardcoded):**

```typescript
const kits = [
  {
    id: "basico",
    name: "Kit Básico",
    emoji: "🟡",
    units: 10,
    price: 15.00,
    pricePerUnit: 1.50,
    highlight: false,
    tag: null,
    description: "Ideal para experimentar"
  },
  {
    id: "medio",
    name: "Kit Médio",
    emoji: "🟡🟡",
    units: 20,
    price: 28.00,
    pricePerUnit: 1.40,
    highlight: true,           // card destacado visualmente
    tag: "Mais popular ⭐",
    description: "Perfeito para dividir com a galera"
  },
  {
    id: "familia",
    name: "Kit Família",
    emoji: "🟡🟡🟡",
    units: 30,
    price: 40.00,
    pricePerUnit: 1.33,
    highlight: false,
    tag: null,
    description: "Máxima economia por unidade"
  }
]
```

**`<KitCard />`** — estrutura visual:
```
┌──────────────────────────────────┐
│ [tag badge se tiver]             │
│                                  │
│ Kit Médio              🟡🟡      │
│ "Perfeito para dividir"          │
│                                  │
│ ──────────────────────────────   │
│                                  │
│   20 mini coxinhas               │ ← font-bold, grande
│   R$ 1,40 por unidade            │ ← text-sm text-muted
│                                  │
│         R$ 28,00                 │ ← preço destaque, cor primary
│                                  │
│   [Pedir este kit →]             │ ← botão WhatsApp com kit pré-selecionado
└──────────────────────────────────┘
```

Kit destacado (`highlight: true`):
- Borda: `2px solid #F5C842`
- Sombra: `shadow-lg`
- Badge no topo: pill `#F5C842` com texto "Mais popular ⭐"

---

### 8.5 `<HowToOrderSection />`

- Fundo: `#2C7A4B` (verde — seção de destaque)
- Texto: branco
- Padding: `py-10 px-4`
- Título (h2, branco): `"Como pedir? Fácil assim! 👇"`
- Layout: 3 steps em coluna (mobile) → row (md)

**Passos:**
```typescript
const steps = [
  {
    step: "01",
    icon: "📱",
    title: "Escaneia o QR Code",
    description: "Ou clica no botão abaixo"
  },
  {
    step: "02",
    icon: "🛒",
    title: "Escolhe seu kit",
    description: "Básico, Médio ou Família"
  },
  {
    step: "03",
    icon: "⏰",
    title: "Retira no intervalo",
    description: "Combinamos o horário pelo WhatsApp"
  }
]
```

---

### 8.6 `<Footer />`

- Fundo: `#1A1A1A`
- Texto: branco / cinza claro
- Padding: `py-8 px-4`
- Conteúdo:
  ```
  Logo pequena + "Dona Coxinha"
  
  "Feito com 💛 por Emillyne & Maria Clara"
  
  "Projeto de Empreendedorismo · 6º Ano"
  
  [Ícone WhatsApp] Contato via WhatsApp
  ```

---

### 8.7 `<FloatingWhatsAppButton />` (componente global)

- Posição: `fixed bottom-6 right-4 z-50`
- Visual: círculo verde (`#25D366`), ícone WhatsApp SVG branco, sombra `shadow-xl`
- Tamanho: `w-14 h-14`
- Animação: `animate-bounce` suave (pulse a cada 3s via CSS)
- Tooltip ao hover: "Fazer pedido"
- Comportamento: abre link de WhatsApp (ver seção 11)

---

## 9. Navegação e UX

- Página única com scroll vertical — sem roteamento
- Âncoras suaves (`scroll-behavior: smooth`) nos botões CTA do header
- Botão flutuante de WhatsApp visível em toda a página
- Todos os botões de kit abrem WhatsApp com mensagem pré-preenchida (ver seção 11)
- Sem modal, sem popup — experiência limpa e direta

---

## 10. Conteúdo — Copy Completa

### Meta tags (SEO e compartilhamento)
```html
<title>Dona Coxinha — Mini Coxinhas Deliciosas 🔥</title>
<meta name="description" content="Mini coxinhas quentinhas em 4 sabores. Kits a partir de R$ 15,00. Peça pelo WhatsApp e retire no intervalo!" />
<meta property="og:title" content="Dona Coxinha 🟡" />
<meta property="og:description" content="Mini coxinhas irresistíveis! Peça agora." />
<meta property="og:image" content="/images/og-image.png" />
```

### Textos por seção

| Seção | Título | Subtítulo / Descrição |
|---|---|---|
| Hero | "Mini Coxinhas quentinhas e irresistíveis! 🔥" | "Feitas com muito carinho, em 4 sabores. Peça pelo WhatsApp e retire no intervalo!" |
| Sabores | "Nossos Sabores" | "Escolha o seu favorito — ou leve todos! 😋" |
| Kits | "Escolha seu Kit" | "Quanto mais, mais em conta fica!" |
| Como pedir | "Como pedir? Fácil assim! 👇" | — |
| Footer | — | "Feito com 💛 por Emillyne & Maria Clara · Projeto de Empreendedorismo · 6º Ano" |

---

## 11. Integração WhatsApp

### Número de contato
```
Número fictício para o projeto: (84) 99999-0000
Formato para URL: 5584999990000
```
> ⚠️ Substituir pelo número real do WhatsApp Business da Dona Coxinha antes do deploy.

### Links por contexto

**Botão genérico (Hero / Flutuante):**
```
https://wa.me/5584999990000?text=Olá!%20Vi%20o%20cardápio%20da%20Dona%20Coxinha%20e%20quero%20fazer%20um%20pedido%20🟡
```

**Botão por Kit — mensagem pré-preenchida:**

Kit Básico:
```
https://wa.me/5584999990000?text=Olá!%20Quero%20pedir%20o%20*Kit%20Básico*%20(10%20mini%20coxinhas%20-%20R%24%2015%2C00)%20🟡
```

Kit Médio:
```
https://wa.me/5584999990000?text=Olá!%20Quero%20pedir%20o%20*Kit%20Médio*%20(20%20mini%20coxinhas%20-%20R%24%2028%2C00)%20🟡🟡
```

Kit Família:
```
https://wa.me/5584999990000?text=Olá!%20Quero%20pedir%20o%20*Kit%20Família*%20(30%20mini%20coxinhas%20-%20R%24%2040%2C00)%20🟡🟡🟡
```

### Implementação no código

```typescript
// lib/whatsapp.ts

const WHATSAPP_NUMBER = "5584999990000"

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const WHATSAPP_LINKS = {
  generic: buildWhatsAppLink(
    "Olá! Vi o cardápio da Dona Coxinha e quero fazer um pedido 🟡"
  ),
  kitBasico: buildWhatsAppLink(
    "Olá! Quero pedir o *Kit Básico* (10 mini coxinhas - R$ 15,00) 🟡"
  ),
  kitMedio: buildWhatsAppLink(
    "Olá! Quero pedir o *Kit Médio* (20 mini coxinhas - R$ 28,00) 🟡🟡"
  ),
  kitFamilia: buildWhatsAppLink(
    "Olá! Quero pedir o *Kit Família* (30 mini coxinhas - R$ 40,00) 🟡🟡🟡"
  ),
}
```

---

## 12. Estrutura de Arquivos

```
dona-coxinha/
├── app/
│   ├── layout.tsx          ← fonte Google, meta tags globais
│   ├── page.tsx            ← composição de todas as seções
│   └── globals.css         ← variáveis CSS + Tailwind
├── components/
│   ├── Header.tsx
│   ├── HeroSection.tsx
│   ├── FlavorsSection.tsx
│   │   └── FlavorCard.tsx
│   ├── KitsSection.tsx
│   │   └── KitCard.tsx
│   ├── HowToOrderSection.tsx
│   ├── Footer.tsx
│   └── FloatingWhatsAppButton.tsx
├── lib/
│   └── whatsapp.ts         ← links e número de contato
├── data/
│   ├── flavors.ts          ← array de sabores
│   └── kits.ts             ← array de kits
└── public/
    └── images/
        ├── logo.png
        ├── coxinha-hero.png
        └── og-image.png    ← 1200x630px para Open Graph
```

---

## 13. Requisitos Não-Funcionais

| Requisito | Critério |
|---|---|
| Performance | LCP < 2.5s em conexão 4G |
| Mobile-first | Design funcional a partir de 320px de largura |
| Acessibilidade | alt text em todas as imagens, contraste mínimo WCAG AA |
| Deploy | Vercel, domínio a definir |
| Sem dependências pesadas | Sem bibliotecas de UI (shadcn opcional), sem axios, sem redux |
| Fontes | Carregadas via `next/font/google` com `display: swap` |

---

## 14. Critérios de Aceitação (Definition of Done)

- [ ] Página renderiza corretamente em iPhone SE (375px) e Android padrão (390px)
- [ ] Todos os 4 sabores exibidos com nome, emoji e descrição
- [ ] Todos os 3 kits exibidos com unidades, preço total e preço por unidade
- [ ] Kit Médio destacado visualmente (borda + badge)
- [ ] Todos os botões de CTA abrem WhatsApp com mensagem pré-preenchida correta
- [ ] Botão flutuante de WhatsApp visível em toda a página
- [ ] Seção "Como pedir" exibe os 3 passos corretamente
- [ ] Footer exibe créditos das alunas
- [ ] Meta tags OG configuradas (título, descrição, imagem)
- [ ] Deploy funcional na Vercel com URL acessível via QR Code

---

## 15. Prompt de Inicialização para o Antigravity IDE

```
Crie uma aplicação Next.js 15 com App Router e Tailwind CSS v4, chamada "dona-coxinha".

É um cardápio digital mobile-first para um pequeno negócio de mini coxinhas chamado "Dona Coxinha". O produto é um projeto escolar de empreendedorismo.

Siga estritamente o PRD anexo. Prioridades:
1. Página única com scroll vertical
2. Design mobile-first com as cores: amarelo #F5C842, verde #2C7A4B, fundo off-white #FFFBF0
3. Fontes Google: Fredoka One (títulos) + Nunito (corpo)
4. Sem backend — todos os dados são hardcoded em /data/
5. Todos os CTAs abrem WhatsApp com mensagem pré-preenchida via lib/whatsapp.ts
6. Botão flutuante de WhatsApp fixo na tela

Comece pela estrutura de arquivos, depois implemente componente por componente, iniciando pelo layout.tsx e page.tsx.
```

---

*PRD v1.0 — Dona Coxinha Digital Menu · n8flow Studio*