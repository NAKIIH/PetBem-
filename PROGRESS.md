# PROGRESS.md — PetBem

## Etapas
- [x] 1. Base, navegação, tokens e componentes compartilhados
- [x] 2. Página inicial (testada)
- [x] 3. Meu Pet e persistência local (testada)
- [x] 4. Diário (código criado; falta testar no VS Code)
- [ ] 5. Tradutor
- [ ] 6. Integração, backup, estados vazios/erro
- [ ] 7. Revisão final e publicação

## Decisões
- HashRouter para funcionar em GitHub Pages sem configuração.
- Caramelo escuro derivado para manter contraste em botões.
- Ilustrações em SVG inline (React), sem imagens externas, para manter o site leve e usar os tokens de cor.
- Texto da Início sobre dados locais passou para o presente ("ficam salvos") na Etapa 3.
- Selecionar um animal no Meu Pet o torna o animal ativo; um animal recém-cadastrado também vira o ativo.
- Fotos em IndexedDB (reduzidas a 480px); animais e vacinas em LocalStorage.
- Raça é texto livre opcional (para aves vira "Tipo de ave"); características e sensibilidades são texto livre, sem listas prontas (conteúdo ainda não validado pelo grupo).
- Vacinação é registro livre do tutor, sem sugestão de vacinas ou calendário.
- Idade: data de nascimento ou idade aproximada.
- Diário: um registro por animal por dia, todas as categorias opcionais (ao menos uma). Comportamentos são etiquetas livres; as sugestões vêm só dos registros anteriores do próprio tutor. Alimentação, sono, atividades, estresse e observações são texto livre.
- Diário sem interpretação: não há "humor", pontuação nem alertas automáticos.
- O animal do Diário é o animal ativo; dá para trocá-lo ali mesmo (atualiza o ativo global).
- Calendário com teclado (setas, Home/End, PageUp/PageDown); dias com registro têm marcador e texto para leitor de tela.

## Problemas conhecidos
- Fontes carregam do Google Fonts (precisam de internet; há fontes de reserva).
- As Etapas 3 e 4 foram verificadas com bundle esbuild e teste automatizado no Chromium (React 19 e roteador simulado); falta rodar com as dependências reais do projeto (React 18, react-router-dom).
- Não há sincronização entre dispositivos nem backup ainda (Etapa 6). Limpar dados do navegador apaga animais e fotos.
- Em PCs com Application Control, o Rollup nativo é bloqueado: usar `overrides` com `@rollup/wasm-node` no package.json (e `esbuild-wasm` se necessário).

## Próxima tarefa
Testar o Diário no VS Code, salvar no GitHub e iniciar a Etapa 5 (Tradutor). Antes, o grupo precisa validar o conteúdo comportamental por espécie e enviar o mockup do Tradutor.
