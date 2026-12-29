# Araticum — Pontão de Cultura Digital

Site institucional do **Pontão de Cultura Digital Araticum** — <em>articulação e comunicação Cultura Viva</em>, parte da **rede AGETACO**.

Feito em **Jekyll** com tema próprio (base: `../agetaco`, somente leitura) e **paleta do Cerrado**. Publicação no **GitHub Pages** (a definir).

## Estrutura

- `index.html` — página inicial (Início)
- `_pages/` — páginas fixas: `sobre.md`, `tecnologias-sociais.md`, `oficinas.md`, `comunica-cultura-viva.md`, `contato.md`
- `_includes/` — `header`, `footer`, `hero` e `botao-doacao.html`
- `_data/` — `navigation.yml` (navegação)
- `assets/css/main.css` — o tema (paleta do Cerrado em variáveis CSS)
- `assets/js/` — `nav.js` (menu mobile) e `doacao.js` (modal de doação "em definição")

## Paleta do Cerrado

Definida em `assets/css/main.css` (variáveis CSS) e espelhada em `_config.yml` (`brand`):

| Cor      | Hex      | Uso                                   |
|----------|----------|---------------------------------------|
| terra    | `#A8472B`| acento principal (botões, links)      |
| dourado  | `#D9A441`| acento secundário                     |
| pequi    | `#E8C547`| destaque / claro                      |
| buriti   | `#5F7A3A`| verde médio                           |
| folha    | `#2F4A2A`| cabeçalho e rodapé                    |
| fundo    | `#F4EBD8`| fundo do corpo                        |
| texto    | `#4A3A2C`| texto                                 |
| céu      | `#6FA3B8`| azul do céu / informação              |

## O que ainda está "A preencher"

- Contatos, endereço, datas e equipe (não foram inventados).
- **Logos oficiais / Cultura Viva**: não foram usados. A marca é em texto; o slot de imagem fica para arte própria do Araticum.
- **Doação**: "em definição". Sem `_data/doacao.yml`, sem chave PIX e sem e-mail de doação. Preencher depois em `_data/doacao.yml` quando houver.
- **Comunica Cultura Viva**: o link `https://teles-max.github.io/comunica-cultura-viva` está **marcado como TODO** (deu 404 em 29/12/2026). Verificar o endereço definitivo.

## Desenvolvimento local

```bash
bundle install
bundle exec jekyll serve
```

O workflow em `.github/workflows/jekyll.yml` faz build automático no GitHub Pages a cada `push` no `main` — é opcional e inerte enquanto não houver repositório Git.
