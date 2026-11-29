# Tech Computer — template de assistência técnica

Template de site institucional para assistência de computadores, redes e software. Desenvolvido com Next.js App Router, React e TypeScript, com exportação estática para GitHub Pages.

## Executar localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Publicação no GitHub Pages

Este template faz parte do monorepo [`devMathV/site-templates`](https://github.com/devMathV/site-templates) e é publicado automaticamente em:

`https://devMathV.github.io/site-templates/template-tech-computer/`

O build é configurado como exportação estática do Next.js. O workflow `.github/workflows/deploy.yml` (na raiz do repo) compila todos os templates e publica em subdiretórios.

## Verificações

```bash
npm run lint
npm run typecheck
npm run build
```

O build estático é exportado para `out/`.

## Personalizar antes de publicar

- Substitua dados fictícios: endereço, telefone, WhatsApp, horários, depoimentos, Instagram
- Atualize o domínio canônico em `app/layout.tsx` (`metadataBase`)
- Atualize `sitemap.ts` e `robots.ts` com a URL real do site
- Substitua depoimentos ilustrativos por avaliações reais
- Substitua `opengraph-image.svg` por imagem real do estabelecimento

## Stack

Next.js 15 · React 19 · TypeScript · Export estático · ESLint · SEO completo · Acessível · Responsivo