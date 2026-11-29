# Barbearia — template de barbearia

Modelo de site em Next.js App Router, React e TypeScript, com identidade visual própria e conteúdo fictício para demonstração.

## Executar localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Publicação no GitHub Pages

Este template faz parte do monorepo [`devMathV/site-templates`](https://github.com/devMathV/site-templates) e é publicado automaticamente em:

`https://devMathV.github.io/site-templates/template-barbearia/`

O build é configurado como exportação estática do Next.js. O workflow `.github/workflows/deploy.yml` (na raiz do repo) compila todos os templates e publica em subdiretórios.

## Personalizar antes de publicar

- Atualize o telefone e o link `wa.me` em `app/page.tsx` (o número atual é fictício)
- Atualize Instagram, horários, depoimentos e informações do negócio
- Substitua depoimentos demonstrativos por avaliações autorizadas e verificáveis
- Confirme a agenda semanal: este modelo exibe atendimento de segunda a sábado, das 8h às 20h
- Atualize o domínio canônico em `app/layout.tsx` (`metadataBase`)
- Substitua `opengraph-image.svg` por imagem real do estabelecimento

## Stack

Next.js 15 · React 19 · TypeScript · Export estático · ESLint · SEO completo · Acessível · Responsivo