# LinkHub

Página de links (link in bio) com avatar, lista de links e redes sociais, feita com Next.js, TypeScript, Tailwind CSS e Prismic. Tem tema escuro e claro.

## Rodando

```bash
npm install
cp .env.example .env.local
npm run dev
```

Sem `PRISMIC_REPOSITORY_NAME`, o site usa os dados de exemplo de [lib/mock.ts](lib/mock.ts).

## Configurando o Prismic

1. Crie um repositório em [prismic.io](https://prismic.io).
2. Em *Custom Types*, crie um tipo **Single** chamado `profile` e cole o JSON de [customtypes/profile/index.json](customtypes/profile/index.json) no editor JSON.
3. Preencha avatar, links e redes sociais e publique.
4. Defina `PRISMIC_REPOSITORY_NAME` (e `PRISMIC_ACCESS_TOKEN`, se o repositório for privado) no `.env.local`.
5. Opcional: crie um webhook apontando para `POST /api/revalidate` com `{ "secret": "<PRISMIC_WEBHOOK_SECRET>" }` para atualizar o site ao publicar.

## Stack

Next.js, TypeScript, Tailwind CSS, Prismic, next-themes, Phosphor Icons e Ionicons.
