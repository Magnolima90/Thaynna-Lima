# Thaynna Lima | Lash Design — site

Site estático (HTML, CSS e JavaScript puro, sem build e sem dependências), publicado no Netlify a partir desta pasta.

## Estrutura

```
index.html          Estrutura da página e SEO (title, Open Graph, dados estruturados)
css/estilo.css      Identidade visual e layout responsivo
js/dados.js         ← CONTEÚDO: preços, serviços, cursos, galeria, depoimentos
js/main.js          Comportamentos (filtros, galeria ampliada, menu, links do WhatsApp)
fotos/web/          Imagens otimizadas (WebP) usadas pelo site
fotos/              Fotos originais (mantidas como acervo)
robots.txt, sitemap.xml
```

## Como atualizar

Quase toda manutenção acontece em **`js/dados.js`**:

- **Preço**: altere o número em `preco` (ex.: `preco: 125`). O site formata o valor e atualiza o card, a mensagem do WhatsApp e os dados para o Google.
- **Novo procedimento**: copie uma linha de `servicos`, mude `categoria`, `nome`, `preco` e `descricao`. A `foto` é opcional.
- **Foto nova**: salve a imagem em `fotos/web/` (de preferência em WebP, com cerca de 500 px de largura) e adicione um item em `galeria`. Use somente trabalhos reais.
- **Depoimentos**: adicione itens em `depoimentos` apenas com avaliações reais enviadas por clientes. A seção e o link no menu só aparecem quando a lista tiver pelo menos um depoimento.

## Tema claro e escuro

O botão de lua/sol no cabeçalho alterna o tema. Na primeira visita o site segue o tema do celular ou computador; depois, lembra a escolha da pessoa. As cores de cada tema ficam no início de `css/estilo.css` (`:root` para o claro e `html[data-theme="escuro"]` para o escuro).

Para publicar, envie a pasta ao Netlify como antes. Não há etapa de build.
