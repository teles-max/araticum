# AGENTS.md — ARATICUM (site institucional)

## Idioma e comunicação
- Responda sempre em **português do Brasil**, de forma direta e objetiva.

## Contexto do site
- **Site do Pontão de Cultura Digital Araticum** — articulação e comunicação Cultura Viva, parte da **rede AGETACO**.
- Jekyll + **tema próprio** (base: `../agetaco`, somente leitura), com **paleta do Cerrado**.
- Baseurl: `/araticum`. Publicação no GitHub Pages (a definir).
- Tema próprio: **não** depende do tema gem; a paleta fica em `assets/css/main.css` (variáveis CSS).

## Paleta do Cerrado (não reverter para a vermelha do agetaco)
- terra `#A8472B` · dourado `#D9A441` · pequi `#E8C547` · buriti `#5F7A3A`
- folha `#2F4A2A` (cabeçalho e rodapé) · fundo `#F4EBD8` · texto `#4A3A2C` · céu `#6FA3B8`

## Regras de conteúdo (não inventar)
- Contatos, endereço, datas e equipe ficam **"A preencher"**.
- **Não usar logos da Cultura Viva nem imagens oficiais** sem confirmação explícita. A marca é em texto (selo CSS + nome).
- **Doação "em definição"**: não expor chave PIX nem e-mail de doação. Nenhum `_data/doacao.yml` aqui.
- **Comunica Cultura Viva**: link `https://teles-max.github.io/comunica-cultura-viva` está **marcado como TODO** (404 em 29/12/2026). Confirmar o endereço atual antes de publicar.
- Rodapé: crédito **"Pontão de Cultura Digital Araticum, parte da rede AGETACO"**.

## Tecnologias sociais (página `/_pages/tecnologias-sociais.md`)
- **Ticum** — laboratórios de tecnologia, comunicação e mídia livre.
- **Oficinas de cultura digital** e uso de **software livre**.
- **Comunica Cultura Viva** — comunicação e mídia livre.

## Convenções do site (Jekyll)
- **Páginas fixas** em `_pages/` com `layout: page`, `permalink` e `include` do `hero.html`.
- Navegação em `_data/navigation.yml`. Redes em `site.social` (`_config.yml`), atualmente vazio.
- Sem seção de notícias (`_posts`/RSS não usados por enquanto).

## Git e segurança
- **Não** rodar `git init`, `commit` nem `push` sem solicitação explícita do usuário.
- Ao concluir, resumir os arquivos criados/modificados.

## Comandos
- Servir local: `bundle install` e `bundle exec jekyll serve`.
- Build: `bundle exec jekyll build` (o CI roda com `JEKYLL_ENV=production`).
