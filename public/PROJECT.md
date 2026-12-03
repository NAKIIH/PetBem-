# PROJECT.md — PetBem

## Arquitetura
React 18 + Vite 5, JavaScript, sem backend. Rotas com `react-router-dom` (HashRouter, funciona em hospedagem estática). Dados: LocalStorage (animais, versionado e validado) e IndexedDB (fotos). Backup JSON planejado para a Etapa 6.

## Rotas
`/` Início · `/meu-pet` Meu Pet · `/diario` Diário · `/tradutor` Tradutor

## Estrutura
```
public/            logomark-marrom.png, logomark-creme.png
src/
  main.jsx         entrada + HashRouter
  App.jsx          layout e rotas
  styles/          tokens.css, global.css
  styles/          tokens.css, global.css, forms.css (campos, avisos, diálogo, variações de botão)
  components/      SiteHeader, MainNav, BottomNav, Logo, ActivePetChip, PageLayout, ConfirmDialog, navItems.jsx, navigation.css
  components/pets/ PetSelector, PetForm, PetFicha, Vacinas, TextoEditavel, PetAvatar
  components/illustrations/  HeroPets.jsx, ToolIcons.jsx, MeuPetVazio.jsx
  context/         PetsContext.jsx (animais + animal ativo), usePetFoto.js
  storage/         petStore.js (LocalStorage), fotoStore.js (IndexedDB), ids.js
  data/            especies.js (configuração estrutural), idade.js (idade/peso/data)
  pages/           Inicio e MeuPet (completas, com .css); Diario, Tradutor (conteúdo temporário)
  assets/          logomark.png
```

## Dados (Etapa 3)
- LocalStorage `petbem:dados`: `{ schemaVersion: 1, pets: [...], activePetId }`.
- Animal: `id` (UUID), `nome`, `especie`, `raca`, `nascimento` ou `idadeAnos/idadeMeses` + `idadeInformadaEm`, `peso {valor, unidade}`, `sexo`, `fotoAtualizadaEm`, `vacinas [{id, nome, data, observacao}]`, `caracteristicas`, `sensibilidades`, `observacoes`, `criadoEm`.
- Foto: IndexedDB `petbem-fotos`, Blob JPEG (lado máx. 480px) com chave = ID do animal.
- Ao carregar, cada animal é validado/normalizado. Dado ilegível ou de versão futura vira cópia em `petbem:dados-corrompidos` e o usuário é avisado.
- Registros do Diário (Etapa 4) usarão chave própria e `petId`; a limpeza em cascata deve ser ligada em `excluirPet` (PetsContext).
- Idade aproximada avança sozinha com o tempo a partir de `idadeInformadaEm`.

## Escopo
MVP sem login, mapas, IA, notificações ou busca de veterinários. Conteúdo comportamental por espécie será validado antes da Etapa 5.

## Executar
`npm install` e `npm run dev`. Build: `npm run build`.
