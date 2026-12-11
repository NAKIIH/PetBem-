# Petbem — integração do Tradutor

Copie o conteúdo da pasta `public/` deste pacote para a pasta `public/` do projeto React + Vite, preservando os arquivos existentes. Este pacote contém dados e imagens, não substitui código do site.

## Contrato de dados

- `public/tradutor/index.json`: lista de espécies, caminhos dos JSONs, quantidade e aviso educativo.
- `public/tradutor/dados/<especie>.json`: objeto com `id`, `titulo`, `fontes` (URLs gerais de leitura complementar) e array `comportamentos`.
- Cada comportamento contém `id`, `titulo`, `imagem`, `resumo`, `significado` (inclui situações e causas), `comoIdentificar`, `oQueFazer`, `oQueEvitar`, `quandoProcurarVeterinario`. Todos esses campos são strings. Gatos também têm `grupo`.
- `imagem` aponta para um WebP individual servido pelo Vite em `/tradutor/imagens/...`. Para hospedagem em subdiretório, adapte os caminhos com `import.meta.env.BASE_URL`.
- Carregue o índice e somente o JSON da espécie selecionada via `fetch`; não é preciso interpretar todos os arquivos na conversa com a IA. Trate erros, carregamento e estados vazios.
- Use o aviso permanente do índice e as fontes gerais de cada espécie. Não apresente fontes gerais como validação individual.
- Títulos caninos “Barriga para cima” e “Pouca disposição” substituem os rótulos originais “Submisso” e “Triste”, conforme o documento editorial.
- Conteúdo convertido do Markdown existente sem nova validação veterinária. Revisão profissional recomendada antes da publicação. Recortes preservam o desenho e fundo; algumas marcas marginais das pranchas podem precisar de ajustes visuais.

## Prompt único para Claude

Implemente somente o Tradutor no código atual do Petbem. Os recursos estão em `public/tradutor/`. Leia `INTEGRACAO.md`, o índice e apenas o JSON de cachorros para conhecer o esquema. Não leia ou reprocesse as 83 imagens nem reescreva os textos. Crie um card reutilizável (título, imagem, resumo e Saiba mais) e um painel reutilizável (significado, como identificar, o que fazer, o que evitar, quando procurar veterinário e fontes). Desktop: painel lateral; celular: painel inferior com rolagem, fechamento e foco acessível. Inclua seleção de espécie pelo índice, filtros de grupo nos gatos, carregamento sob demanda e tratamento de erro. Preserve paleta, navegação e demais funcionalidades existentes. Primeiro teste cachorros; as outras espécies devem funcionar pelo mesmo esquema sem código específico. Não use banco ou API externa. Entregue apenas arquivos de código novos/alterados e atualização breve da documentação. Não duplique os recursos já copiados.

## Testes manuais

1. Abra cachorros, confira os 10 cards e o painel.
2. Alterne as espécies; confira 13 gatos e 12 em cada uma das outras cinco.
3. Verifique imagens, correspondência dos títulos, fontes, fechamento por teclado e celular.
4. Confirme que Meu Pet e Diário continuam funcionando.
