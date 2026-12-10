# Evaristo Mário Esteira

Site pessoal e mini blog em Astro. A página inicial apresenta o Evaristo e o seu trabalho. A navegação dá acesso à experiência profissional, aos certificados e às ideias.

## Publicar uma ideia

1. Duplica `src/content/ideias/modelo.md` e dá ao ficheiro um nome como `trabalho-em-equipa.md`. O nome define o endereço `/ideias/trabalho-em-equipa/`.
2. Preenche o título, o resumo, a data no formato `AAAA-MM-DD` e o texto em Markdown.
3. Muda `draft: true` para `draft: false` quando o texto estiver pronto. O Astro inclui-o na próxima compilação. Actualiza o alojamento com essa compilação para publicar.

## Desenvolvimento

- `npm.cmd install` instala as dependências.
- `npm.cmd run dev` abre a pré-visualização local.
- `npm.cmd run check` verifica os tipos.
- `npm.cmd run build` gera o site estático em `dist/`.
