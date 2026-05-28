# 🍗 Dona Coxinha — Cardápio Digital Gourmet

<div align="center">
  <img src="/images/logo.png" alt="Dona Coxinha Logo" width="220" />
  <p><em>Cardápio digital premium de mini coxinhas artesanais focado em alta conversão de vendas, responsividade extrema e design gourmet sofisticado.</em></p>

  [![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
  [![React](https://img.shields.io/badge/React-19-20232a?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
  [![Vercel](https://img.shields.io/badge/Vercel-Hosted-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)
</div>

---

## 📖 Sobre o Projeto

O **Dona Coxinha** é uma Landing Page e Cardápio Digital institucional premium desenvolvido para alavancar e profissionalizar as vendas de coxinhas artesanais de um projeto escolar de empreendedorismo do 6º Ano (capitaneado pelas alunas *Maria Clara, Emillayne e Laura Yasmin*). 

O layout foi refatorado a partir de um design anteriormente rudimentar para se tornar uma **interface de altíssima fidelidade estética (Gourmet UX)** inspirada nos principais players modernos de alimentação (como iFood e cardápios artesanais de alta culinária), aliando uma forte identidade de marca a gatilhos mentais e conversão direta via WhatsApp Business.

---

## ✨ Pilares e Diferenciais de UX/UI

### 🎨 1. Estética Premium e Design System Rígido
* **Paleta Gourmet Harmoniosa (60-30-10):**
  * **60% (Fundo):** Off-White suave (`#FAF9F6`) para o corpo da página e Branco Puro (`#FFFFFF`) para as superfícies flutuantes e cartões, transmitindo frescor e higiene.
  * **30% (Identidade):** Verde Institucional (`#0c953d`) nos títulos principais, tags e badges de confiança para excelente legibilidade e fixação de marca.
  * **10% (Ação):** Botão verde vibrante com sombras suaves de profundidade para focar os olhos do cliente nos pontos de conversão.
* **Tipografia Exclusiva:** Integração local e otimizada da prestigiada fonte **Codec Pro**, garantindo consistência visual de luxo independente do sistema operacional do visitante.

### ⚡ 2. Conversão e Prova Social Otimizadas (CRO)
* **Painel Hero de Vidro Lapidado (Glassmorphism):** Um painel translúcido central e profundo com cantos arredondados de `24px`, borda refletiva sutil e desfoque de fundo de alta definição que ressalta as coxinhas crocantes do banner.
* **Badges de Confiança Dinâmicas:** Status de atendimento *"Aberto"* integrado ao cabeçalho que pisca sutilmente em tempo real com efeito circular de pulsação (`glow pulse`), gerando urgência e sensação de operação ativa.
* **Mini-Cards de Destaque (Stats):** Destaque visual simétrico da variedade de sabores, kits disponíveis e preços competitivos de entrada.

### 🍤 3. Apresentação Simétrica de Sabores
* **Animação Flutuante 3D (Bobbing Effect):** A imagem recortada do bowl de coxinhas à esquerda flutua de forma contínua no eixo vertical. A sua sombra física projeta-se no chão em tempo real, encolhendo e expandindo em perfeita sincronia com o prato físico.
* **Grid Gourmet 2x2:** Sabores estruturados em colunas simétricas sem fotos poluídas, com foco absoluto na leitura limpa dos recheios (inclusive a famosa **Carne de Sol desfiada**).

### 📦 4. Kits, Preços sem Aperto e Etapas do Pedido
* **Respiro Nobre:** A seção de combos foi expandida para `1280px` de largura com cartões amplos. As informações de economia monetária e preços por coxinha foram isoladas em badges cinzas na base dos cards para evitar poluição visual.
* **Fluxo Didático em 3 Passos:** Cartões robustos e confortáveis que explicam ao usuário de forma transparente e direta o fluxo de compra, unificando a voz do texto sob os imperativos ideais de UX (*Acesse o cardápio, Escolha seu combo e Retire no intervalo*).

---

## 🛠️ Soluções de Engenharia e Performance

### 🚀 1. Aceleração de Hardware por GPU nas Animações
Para assegurar que o site funcione de forma fluida a **60fps estáveis** mesmo em smartphones antigos, as animações tridimensionais de flutuação da imagem foram codificadas utilizando exclusivamente propriedades de composição nativas:
```css
@keyframes floatBowl {
  0%, 100% {
    transform: translateY(0);
    filter: drop-shadow(0 15px 25px rgba(0,0,0,0.18));
  }
  50% {
    transform: translateY(-15px);
    filter: drop-shadow(0 35px 45px rgba(0,0,0,0.32));
  }
}
```
Isso ativa a **GPU (Graphics Processing Unit)** do dispositivo, reduzindo a carga do processador e prevenindo lag ou gargalos de renderização ao rolar a tela.

### 📱 2. Correção de Conflitos e Responsividade Extrema
* **Hot-Fix de Especificidade CSS:** Corrigido o clássico conflito onde estilos inline sobrepunham classes responsivas utilitárias.
* **Viewport Adaptativo:** A logo do cabeçalho encolhe inteligentemente para `105px` em telas móveis e os espaçamentos laterais se ajustam de forma dinâmica, garantindo que botões principais de ação nunca quebrem ou fiquem ocultos em telas pequenas como as do iPhone SE e iPhone 14 Pro.

---

## 📁 Estrutura de Pastas do Projeto

```text
├── app/
│   ├── globals.css      # Estilos globais, reset e design system (Tokens HSL/CSS)
│   ├── layout.tsx       # Estrutura base HTML5 e otimizações de SEO
│   └── page.tsx         # Página principal e ponto de montagem das seções
├── components/
│   ├── Header.tsx       # Barra de navegação responsiva com status ativo
│   ├── HeroSection.tsx  # Banner de impacto e cards de conversão
│   ├── FlavorsSection.tsx # Sabores em grid 2x2 com prato flutuante 3D
│   ├── KitsSection.tsx  # Grid amplo de combos comerciais
│   ├── KitCard.tsx      # Card individual de combo com precificação nítida
│   ├── HowToOrderSection.tsx # Passos explicativos do fluxo de compra
│   ├── Footer.tsx       # Rodapé institucional centralizado com créditos das alunas
│   ├── FloatingWhatsAppButton.tsx # CTA de contato fixo
│   └── FloatingAvatar.tsx # Mascote da marca animada e flutuante
├── data/
│   ├── flavors.ts       # Banco de dados de sabores e recheios
│   └── kits.ts          # Banco de dados de combos, quantidades e preços
├── lib/
│   └── whatsapp.ts      # Helper centralizado para geração e formatação de links wa.me
└── public/
    ├── fonts/           # Arquivos de fonte física Codec Pro
    └── images/          # Assets de imagem (Logotipo, combos e avatar da garota propaganda)
```

---

## ⚡ Como Rodar o Projeto Localmente

### Pré-requisitos
* Node.js (v18.x ou superior)
* Gerenciador de pacotes npm, yarn, pnpm ou bun

### Passos para Configuração:

1. **Clonar o Repositório:**
   ```bash
   git clone https://github.com/seu-usuario/dona-coxinha.git
   cd dona-coxinha
   ```

2. **Instalar Dependências:**
   ```bash
   npm install
   ```

3. **Rodar o Servidor de Desenvolvimento:**
   ```bash
   npm run dev
   ```

4. **Visualizar no Navegador:**
   Abra [http://localhost:3000](http://localhost:3000) e acompanhe em tempo real com suporte a Fast Refresh.

---

## 🔗 Deploy e Publicação

O projeto está otimizado para deploy instantâneo na **Vercel** ou em qualquer plataforma servidora de aplicações React/Next.js:

1. Conecte o repositório do Github à sua conta da Vercel.
2. Defina as configurações padrão (Next.js gerencia as configurações de build de forma automatizada).
3. Clique em **Deploy** e o projeto estará no ar em menos de 1 minuto!

---

## 👩‍💻 Créditos Acadêmicos e Empreendedores

* **Marca & Produção:** Maria Clara, Emillayne & Laura Yasmin (6º Ano do Ensino Fundamental).
* **Propósito:** Projeto escolar interdisciplinar focado em noções iniciais de administração, precificação e empreendedorismo prático.
