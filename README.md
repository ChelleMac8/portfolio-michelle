# Evaristo Mário Esteira

Site pessoal e mini blog em Astro. A página inicial apresenta o Evaristo e o seu trabalho. A navegação dá acesso à experiência profissional, aos certificados e às ideias.

## Publicar uma ideia

### Pelo painel editorial

O Evaristo pode escrever, inserir imagens e guardar rascunhos no **Sanity Studio**. Ao criar um artigo, preenche o título, gera o endereço do artigo a partir do título, preenche o resumo e escreve o texto. O botão **Publish** publica o artigo no Sanity. A próxima compilação do Astro coloca-o no site.

#### Activar o painel

1. Cria um projeto no [Sanity](https://www.sanity.io/manage) e um dataset público para os artigos. No serviço do portefólio no Render, abre **Environment** e adiciona `SANITY_PROJECT_ID` e `SANITY_DATASET`. Para testar localmente, usa uma cópia de `.env.example` chamada `.env`. [Variáveis de ambiente no Render](https://render.com/docs/configure-environment-variables)
2. Em `studio/`, copia `.env.example` para `.env` e indica o mesmo projeto e dataset nas variáveis `SANITY_STUDIO_*`. Executa `npm.cmd ci`, `npx.cmd sanity login` e `npm.cmd run deploy` nessa pasta. [Publicação do Studio](https://www.sanity.io/docs/studio/deployment)
3. Na gestão do projeto Sanity, convida o Evaristo por e-mail e partilha o endereço do Studio. No plano gratuito, a função **Administrator** permite publicar. A função **Editor**, com permissões mais limitadas, está disponível no plano Growth. [Funções por plano](https://www.sanity.io/pricing)
4. No Render, copia o URL em **Settings → Deploy → Deploy Hook**. No Sanity, cria um webhook com esse URL, método **POST**, o dataset do blog, os eventos **Create**, **Update** e **Delete** e o filtro `_type == "post"`. Mantém os eventos de rascunhos desactivados. O URL do Render é secreto e deve ser guardado directamente nas definições do webhook. [Deploy Hook do Render](https://render.com/docs/deploy-hooks) · [Webhook do Sanity](https://www.sanity.io/docs/content-lake/webhooks)
5. Com o código já publicado no ramo ligado ao Render, guarda um rascunho no Studio e confirma que fica fora do blog. Publica-o e verifica o novo deploy no Render e o artigo em `/ideias/`.

Os artigos locais continuam disponíveis. Para transferir um artigo existente para o Studio, usa o mesmo endereço que já tem em `/ideias/`. A versão publicada no Sanity tem prioridade quando os endereços coincidem.

### Pelo projeto

1. Duplica `src/content/ideias/modelo.md` e dá ao ficheiro um nome como `trabalho-em-equipa.md`. O nome define o endereço `/ideias/trabalho-em-equipa/`.
2. Preenche o título, o resumo, a data no formato `AAAA-MM-DD` e o texto em Markdown.
3. Muda `draft: true` para `draft: false` quando o texto estiver pronto. O Astro inclui-o na próxima compilação. Actualiza o alojamento com essa compilação para publicar.

## Desenvolvimento

- `npm.cmd install` instala as dependências.
- `npm.cmd run dev` abre a pré-visualização local.
- `npm.cmd run check` verifica os tipos.
- `npm.cmd run build` gera o site estático em `dist/`.
