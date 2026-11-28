# Barber — template de barbearia

Modelo de site em Next.js App Router, React e TypeScript, com identidade azul e conteúdo fictício para demonstração.

## Executar localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Publicação no GitHub Pages

O repositório [`devMathV/site-templates`](https://github.com/devMathV/site-templates) publica este template em:

`https://devMathV.github.io/site-templates/`

O build está configurado como exportação estática do Next.js. O workflow em `../.github/workflows/deploy-barbearia.yml` compila o site nesta pasta e publica `out/` automaticamente quando há push para `main`.

No GitHub, abra **Settings → Pages** e selecione **GitHub Actions** como fonte de publicação. Depois de enviar o workflow e os arquivos para a branch `main`, acompanhe o deploy em **Actions**.

## Personalizar antes de publicar

- Atualize o telefone e o link `wa.me` em `app/page.tsx` (o número atual é fictício).
- Atualize o Instagram, horários, depoimentos e informações do negócio.
- Se mudar o repositório, atualize `NEXT_PUBLIC_BASE_PATH` e `NEXT_PUBLIC_SITE_URL` no workflow.
- Substitua depoimentos demonstrativos por avaliações autorizadas e verificáveis.
- Confirme a agenda semanal: este modelo exibe atendimento de segunda a sábado, das 8h às 20h.

O site não exibe endereço e não inclui integração com agendamento.
