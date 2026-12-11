# Conteúdo do Tradutor — guia para o grupo

Textos e imagens ficam em `public/tradutor/` (`index.json`, `dados/<espécie>.json`, `imagens/`). O código só lê esses arquivos; não escreve nem altera os textos.

## Como publicar uma espécie
1. Peça a revisão do conteúdo da espécie a um médico-veterinário (os textos foram convertidos sem nova validação).
2. Ajustes de texto: edite o JSON da espécie em `public/tradutor/dados/` (campos todos em texto; gatos também têm `grupo`).
3. Registre a revisão em `src/content/tradutor/<espécie>.js`: `validadoPor` (nome e registro), `validadoEm` (AAAA-MM-DD) e `validado: true`. Só faça isso depois da revisão real.
4. Enquanto `MODO_PROTOTIPO = true` (`config.js`), o conteúdo aparece no build com aviso de revisão pendente. Para publicação definitiva, registre a revisão e mude para `false`: sem registro, a espécie volta a "em preparação".

Arquivos: `cao.js`, `gato.js`, `ave.js` (calopsitas), `hamster.js`, `coelho.js`, `porquinho.js`, `miniporco.js`.

## Esquema de cada comportamento
`id`, `titulo`, `imagem`, `resumo`, `significado`, `comoIdentificar`, `oQueFazer`, `oQueEvitar`, `quandoProcurarVeterinario` (e `grupo` nos gatos). Item com campo ausente é descartado (o console de `npm run dev` lista o motivo).

## Regras de redação
- Escrever como possibilidade ("pode indicar"), nunca como diagnóstico.
- Não generalizar entre espécies.
- As fontes do JSON são gerais; não apresentá-las como validação individual.
