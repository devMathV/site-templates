# Site Templates — Modelos institucionais para Next.js

Coleção de templates prontos para sites institucionais, vitrines digitais e comércios locais. Cada template é um projeto Next.js 15 independente com App Router, TypeScript, exportação estática e identidade visual própria.

## Templates disponíveis

| Template | Domínio | Preview | Código |
|----------|---------|---------|--------|
| **Barbearia** | Barbearia / Salão / Estética | [Preview](https://devMathV.github.io/site-templates/template-barbearia/) | [Código](./template-barbearia/) |
| **Tech Computer** | Assistência técnica / Informática | [Preview](https://devMathV.github.io/site-templates/template-tech-computer/) | [Código](./template-tech-computer/) |
| **Fresh Hair** | Salão de beleza / Cabelo / Estética | [Preview](https://devMathV.github.io/site-templates/template-fresh-hair/) | [Código](./template-fresh-hair/) |

## Estrutura do repositório

```
site-templates/
├── app/                      # Página índice (landing dos templates)
├── template-barbearia/       # Projeto Next.js Barbearia
├── template-tech-computer/   # Projeto Next.js Tech Computer
├── template-fresh-hair/      # Projeto Next.js Fresh Hair
└── .github/workflows/        # Deploy automático no GitHub Pages
```

## Desenvolvimento local

### Página índice (lista todos os templates)
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # Exporta para out/
```

### Template individual
```bash
cd template-barbearia
npm install
npm run dev        # http://localhost:3000
npm run build      # Exporta para out/
```

## Publicação no GitHub Pages

O workflow `.github/workflows/deploy.yml` faz build de **todos** os templates e publica em:

- `https://devMathV.github.io/site-templates/` — Página índice
- `https://devMathV.github.io/site-templates/template-barbearia/` — Template Barbearia
- `https://devMathV.github.io/site-templates/template-tech-computer/` — Template Tech Computer
- `https://devMathV.github.io/site-templates/template-fresh-hair/` — Template Fresh Hair

### Configuração necessária

1. No repositório GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**
2. Push na branch `main` dispara o deploy automático

### Para usar como site de projeto (subdiretório)

A página índice usa `NEXT_PUBLIC_BASE_PATH=/site-templates` no workflow para carregar os assets e montar os links de preview sob o caminho do repositório. Cada template configura seu próprio `basePath` e `assetPrefix` via `GITHUB_PAGES=true`. Para build manual dos templates:

```bash
# Template Barbearia
GITHUB_PAGES=true npm run build --prefix template-barbearia

# Template Tech Computer
GITHUB_PAGES=true npm run build --prefix template-tech-computer

# Template Fresh Hair
GITHUB_PAGES=true npm run build --prefix template-fresh-hair
```

## Stack compartilhada

- **Next.js 15** App Router (Server Components por padrão)
- **React 19** + **TypeScript strict**
- **Exportação estática** (`output: 'export'`) para GitHub Pages
- **ESLint** (`next/core-web-vitals` + `next/typescript`)
- **Typecheck** (`tsc --noEmit`)
- **Fonts** Google Fonts (DM Sans + Space Grotesk) com `display: swap`
- **SEO** metadata tipada, Open Graph, sitemap.xml, robots.txt, JSON-LD
- **Acessibilidade** HTML semântico, foco visível, contraste, `prefers-reduced-motion`
- **Responsivo** mobile-first, breakpoints em 940px, 680px, 380px

## Personalização

Cada template é independente. Para adaptar:

1. **Conteúdo**: Edite `app/page.tsx` (textos, serviços, depoimentos, contatos)
2. **Metadados SEO**: Edite `app/layout.tsx` (title, description, Open Graph, JSON-LD)
3. **Identidade visual**: Edite `app/globals.css` (cores em `:root`, tipografia, espaçamento)
4. **Logo/Ícones**: Substitua `app/icon.svg` e `public/opengraph-image.svg`
5. **Domínio canônico**: Atualize `metadataBase` em `app/layout.tsx` e URLs no sitemap/robots

## Checklist antes de publicar

- [ ] Substituir dados fictícios (endereço, telefone, WhatsApp, horários)
- [ ] Confirmar domínio canônico em `app/layout.tsx`
- [ ] Atualizar `sitemap.ts` e `robots.ts` com URL real
- [ ] Substituir depoimentos ilustrativos por avaliações reais
- [ ] Adicionar fotos reais da loja/equipe (substituir ilustrações)
- [ ] Testar build: `npm run build` (sem erros)
- [ ] Validar SEO: metadata, Open Graph, JSON-LD, sitemap, robots

## Licença

MIT — livre para usar, copiar, adaptar e publicar.