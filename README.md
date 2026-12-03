# Geomar Alfaiataria — Site Institucional & Catálogo Digital

Site institucional e catálogo digital editorial desenvolvido para a **Geomar Alfaiataria**, reinterpretando o catálogo original em PDF como uma experiência interativa de 8 capítulos conectada por uma linha de costura animada sincronizada com a rolagem da página.

O [relatório de auditoria](AUDITORIA.md) registra as medições de rolagem, os testes por dispositivo e os ajustes de acessibilidade.

---

## Conceito Criativo: *Uma Experiência Costurada*

- **Linha de Costura Contínua (`SewingSpine`)**: Um fio SVG contínuo percorre toda a altura da página (tecido em curva assimétrica no desktop e costura reta discreta na margem esquerda no mobile), desenhando pontos conforme a rolagem e conduzido por uma agulha vetorial alinhada à tangente do traçado.
- **8 Capítulos Editoriais**:
  1. **Capítulo 01 — Abertura (`#capitulo-01`)**: Hero cinematográfico em tela cheia com fotografia principal, entrada tipográfica em `Cinzel`, linhas horizontais expansivas e chamada para navegação.
  2. **Capítulo 02 — Quem Somos? (`#capitulo-02`)**: História familiar de Geraldo e Marli com entrada direcional entre o monograma `GM` e a narrativa editorial.
  3. **Capítulo 03 — Modelos Masculinos (`#capitulo-03`)**: Faixa arquitetônica em grafite-taupe (`#54504E`) apresentando os cortes **Slim** e **Tradicional** com entradas alternadas e botões individuais para WhatsApp.
  4. **Capítulo 04 — Modelos Femininos (`#capitulo-04`)**: Passarela horizontal sincronizada ao scroll vertical no desktop (`>= 1024px`) e composição editorial vertical no mobile, com **Tradicional**, **Vestido** e **Slim**.
  5. **Capítulo 05 — Modelo Infantil (`#capitulo-05`)**: Tríptico fotográfico em parallax multi-velocidade destacando o modelo **Tradicional** infantil sobre faixa azul-pó suave.
  6. **Capítulo 06 — Matérias-Primas Geomar (`#capitulo-06`)**: Coluna esquerda fixa no desktop com seletor interativo por ocasião de uso (*Corporativo*, *Dias frios*, *Dias quentes*) combinada à revelação das amostras **Sarja**, **Flanela**, **Linho** e **Tricoline**.
  7. **Capítulo 07 — Processo de Confecção (`#capitulo-07`)**: Prancha interativa em SVG (`TailoringBlueprint`) que desenha medidas, moldes, linha de corte com tesoura animada, pespontos com agulha, 6 botões costurados em cruz e a silhueta final da camisa sob medida, seguida pelas 3 fotografias reais da oficina e condições comerciais (*atendimento presencial*, *prazo de até 20 dias úteis*, *a partir de R$ 110,00*).
  8. **Capítulo 08 — Contato (`#capitulo-08`)**: Fechamento da costura sobre a marca Geomar, chamada para agendamento de prova com a Rafaela via WhatsApp e links oficiais.

---

## Stack Tecnológica

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **GSAP + ScrollTrigger** (com `gsap.context()`, `gsap.matchMedia()` e suporte completo a `prefers-reduced-motion`)
- **SVG + CSS** para costuras, moldes, microinterações e textura sutil de linho
- **Sharp** (utilizado apenas em script de build/extração para converter e otimizar as imagens originais do PDF em WebP)

Projeto **100% frontend**, sem backend, banco de dados, autenticação ou serviços externos pagos. Toda a conversão comercial acontece por redirecionamento para o WhatsApp oficial (`https://wa.me/5547996861195`).

---

## Arquitetura de Pastas

```text
├── public/
│   ├── favicon.svg              # Monograma vetorial GM + agulha
│   └── og-image.jpg             # Imagem Open Graph (1200x630)
├── scripts/
│   └── extract-pdf-assets.mjs   # Extrator direto das imagens embutidas no PDF
├── src/
│   ├── assets/images/           # Imagens originais otimizadas em WebP
│   ├── components/
│   │   ├── animations/
│   │   │   ├── SewingSpine.tsx          # Linha de costura contínua + agulha
│   │   │   └── TailoringBlueprint.tsx   # Prancha interativa da camisa sob medida
│   │   ├── BrandMonogram.tsx
│   │   ├── ChapterDivider.tsx
│   │   ├── ChapterRail.tsx
│   │   ├── EditorialHeader.tsx
│   │   ├── FloatingWhatsApp.tsx
│   │   ├── ScrollProgressBar.tsx
│   │   ├── StitchButton.tsx
│   │   └── StitchFrame.tsx
│   ├── config/
│   │   └── brand.ts             # Dados oficiais da marca e manifesto dos 8 capítulos
│   ├── data/
│   │   └── catalog.ts           # Textos e ativos estáticos fiéis ao catálogo
│   ├── hooks/
│   │   ├── useActiveChapter.ts
│   │   └── useReducedMotion.ts
│   ├── sections/                # Capítulos 01 a 08
│   ├── styles/
│   │   └── index.css            # Tokens tipográficos, cores e utilitários
│   ├── utils/
│   │   └── whatsapp.ts          # Gerador centralizado de links com encodeURIComponent
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── vercel.json
└── package.json
```

---

## Imagens Extraídas do PDF Original

Todas as 19 imagens originais embutidas em `Catalogo_Geomar_Alfaiataria (1).pdf` foram extraídas diretamente dos fluxos `/DCTDecode` e `/FlateDecode` via `scripts/extract-pdf-assets.mjs` e convertidas em WebP local em `src/assets/images/`:

- **Abertura & Detalhe**: `hero-shirt.webp`, `atelier-white-cuff.webp`, `public/og-image.jpg`
- **Logotipo**: `logo-geomar-original.webp`, `logo-geomar-transparent.webp` (recorte alfa limpo sobre fundo transparente), `logo-geomar-light.webp`
- **Masculino**: `masculino-slim.webp`, `masculino-tradicional.webp`
- **Feminino**: `feminino-tradicional.webp`, `feminino-vestido.webp`, `feminino-slim.webp`
- **Infantil**: `infantil-bebe.webp`, `infantil-azul.webp`, `infantil-branco.webp`
- **Tecidos**: `tecido-sarja.webp`, `tecido-flanela.webp`, `tecido-linho.webp`, `tecido-tricoline.webp`
- **Oficina**: `processo-tecidos.webp`, `processo-moldes.webp`, `processo-costura.webp`

Observação: nas imagens embutidas no PDF que continham bordas de captura de tela, barras pretas ou selos de canto fora da área útil do catálogo (`hero-shirt`, `masculino-slim`, `masculino-tradicional`, `feminino-vestido`, `feminino-slim`, `infantil-azul` e `processo-moldes`), o recorte aplicado reproduz o enquadramento limpo exibido nas páginas do catálogo.

Para reexecutar a extração de ativos a partir do PDF:

```bash
npm run extract-assets
```

---

## Execução Local

### Pré-requisitos
- Node.js 20+ e npm 10+

### Comandos

```bash
# 1. Instalar dependências
npm install

# 2. Rodar servidor de desenvolvimento
npm run dev

# 3. Gerar build de produção (typecheck + bundle Vite)
npm run build

# 4. Visualizar a build de produção localmente
npm run preview
```

---

## Publicação na Vercel

O projeto já inclui `vercel.json` com cabeçalhos de cache imutável para `/assets/*` e fallback SPA para `index.html`:

1. Faça push do repositório para o GitHub, GitLab ou Bitbucket.
2. Importe o projeto na [Vercel](https://vercel.com/).
3. A Vercel detectará automaticamente o preset **Vite**:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Clique em **Deploy**.

A build usa o domínio de produção informado pela Vercel para gerar a URL canônica e as imagens sociais absolutas. Para escolher um domínio próprio, defina `VITE_SITE_URL` na build com a origem HTTPS oficial da marca.

Ou publique diretamente via Vercel CLI:

```bash
npx vercel --prod
```
