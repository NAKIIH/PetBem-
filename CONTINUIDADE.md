# Continuidade — Tradutor integrado (modo protótipo)

## Estado
- Tradutor carrega `public/tradutor/` (83 comportamentos, 7 espécies) sob demanda. Build e checagem automática dos 83 itens/imagens OK. Testes manuais no navegador: informados como feitos pelo grupo.
- Revisão veterinária: PENDENTE. Nenhum revisor, CRMV ou validação foi registrado ou inventado (`validado: false` em todos os `<espécie>.js`).
- `src/content/tradutor/config.js` → `MODO_PROTOTIPO = true`: o build mostra o conteúdo com aviso discreto (educativo, sem revisão veterinária profissional, não substitui avaliação especializada). Só para desenvolvimento, testes e apresentação acadêmica.

## Antes da publicação definitiva
1. Obter revisão veterinária real; registrar `validado`, `validadoPor`, `validadoEm` em cada `<espécie>.js`.
2. Mudar `MODO_PROTOTIPO` para `false`.
3. Revisar marcas marginais das pranchas, se houver.

## Regras
- IDs do perfil → índice: cao=cachorros, gato=gatos, ave=calopsitas, hamster=hamsters, coelho=coelhos, porquinho=porquinhos-da-india, miniporco=mini-porcos.
- Não reprocessar imagens nem reescrever textos.
