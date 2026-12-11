# Continuidade — Tradutor integrado (pendente de teste local)

## Feito
- Tradutor adaptado para carregar `public/tradutor/index.json` e o JSON da espécie escolhida (83 comportamentos, 7 espécies), sem reconstruir a interface existente.
- Novos: `content/tradutor/carregador.js`, `components/tradutor/ComportamentoCard.jsx`, `ComportamentoPainel.jsx`. Alterados: `pages/Tradutor.jsx/.css`, `components/tradutor/Ilustracao.jsx`, `content/tradutor/index.js`, `validar.js`, os 7 `<espécie>.js` e a documentação.
- Verificado: `npm run build` OK; checagem automática dos 83 itens (esquema e arquivos de imagem existentes).

## Regras mantidas
- Revisão profissional só registrada por pessoas (`validado`, `validadoPor`, `validadoEm` em `src/content/tradutor/<espécie>.js`). Versão publicada bloqueia espécies sem registro; `npm run dev` mostra prévia com aviso.
- IDs do perfil → índice: cao=cachorros, gato=gatos, ave=calopsitas, hamster=hamsters, coelho=coelhos, porquinho=porquinhos-da-india, miniporco=mini-porcos.
- Não reprocessar imagens nem reescrever textos.

## Pendente (não testado)
- No VS Code: `npm install`, `npm run dev`; conferir 10 cachorros, 13 gatos (filtro de grupo) e 12 nas demais; imagens, painel lateral, painel inferior no celular (Esc, Fechar, foco), Meu Pet, Diário e backup.
- Revisão profissional do conteúdo e ajustes visuais de marcas marginais nas imagens.
