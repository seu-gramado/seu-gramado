# Como publicar no blog da Seu Gramado

O site usa o Jekyll, que o próprio GitHub Pages monta sozinho. A página inicial continua sendo o `index.html`. O blog fica em `/blog/`.

## Publicar um artigo novo

1. Abra `_drafts/modelo-de-artigo.md`, copie o conteúdo.
2. No GitHub, entre na pasta `_posts` e clique em **Add file → Create new file**.
3. Dê o nome `AAAA-MM-DD-slug.md`, por exemplo `2026-12-15-grama-para-sombra.md`.
4. Cole o modelo, preencha os campos e escreva o texto.
   Atenção ao campo `date`. Use a data e um horário que já passaram. Artigo com data ou horário no futuro não aparece no site até o próximo envio de arquivos depois desse horário.
5. Suba as imagens em `midia/blog/` (1200 × 675 px, até ~250 KB, nome com a palavra-chave).
6. Clique em **Commit changes**. Em 1 a 3 minutos o artigo aparece no blog, na página do tema, na página inicial e no sitemap.

## O que já acontece sozinho

- Índice do artigo, tempo de leitura e artigos relacionados
- Dados estruturados para Google e IAs (artigo, trilha, perguntas frequentes, empresa)
- Sitemap em `/seu-gramado/sitemap.xml` e feed em `/seu-gramado/blog/feed.xml`
- Botão de orçamento que manda para o WhatsApp e para o e-mail, com o nome do artigo de origem

## Pastas

| Pasta | O que tem |
|---|---|
| `_posts/` | Os artigos (um arquivo .md por artigo) |
| `_drafts/` | Rascunhos e o modelo. Não aparecem no site |
| `_data/temas.yml` | Os temas (clusters) do blog |
| `_data/autores.yml` | Quem assina os artigos |
| `_layouts/`, `_includes/` | Desenho das páginas e blocos (vídeo, calculadora, CTA, imagem) |
| `blog/` | Página do blog e páginas de cada tema |
| `assets/blog/` | Estilo e funcionamento do blog |
| `midia/blog/` | Imagens dos artigos |

## Checklist antes de publicar

- Palavra-chave no título, no slug, na descrição, na primeira frase e em pelo menos um subtítulo
- Resposta rápida respondendo o título em 2 a 4 frases
- Subtítulos em forma de pergunta, do jeito que o cliente pergunta
- Pelo menos 1 imagem com texto alternativo e, quando fizer sentido, 1 vídeo
- 2 a 3 links para outros artigos do blog e 1 link para a página inicial
- Fontes para todo número citado
- Nada de dois-pontos nem travessão no texto
- Data de atualizado sempre que revisar
