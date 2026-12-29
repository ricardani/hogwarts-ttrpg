# Hogwarts: A Role-Playing Game — Digital Companion

> **EN / PT-PT** — Bilingual digital companion for *Hogwarts: A Role-Playing Game (v1.2)* by David Brunell-Brutman (*Powered by the Apocalypse*, CC BY-NC-SA 4.0).

---

## English

### Features
- **Interactive Character Sheet (`/`)**: Default landing page with instant `localStorage` auto-save, multi-character slots, JSON export/import, and a built-in `2d6 + Trait` dice roller.
- **Create Your Witch/Wizard (`/create`)**: Complete 12-step guided character creation with d6/2d6 randomizers.
- **Spells & Potions (`/spells`)**: Full Years 1–7 spell & potion list + Unforgivable Curses, filterable by year and category.
- **Basic & Magic Moves (`/moves`)**: Complete move triggers and `10+` / `7–9` / `6-` outcomes.
- **Quidditch (`/quidditch`)**: Rules, Quidditch moves, and an interactive Season & Match scoreboard.
- **Setting Quick-Reference (`/reference`)**: Magical Objects, Locations, Yearly Events, Creatures, Names, Classes, and Group Agenda.
- **Hidden Narrator Hub (`/narrator`)**: Unlinked DM route with auto-saved Narrator Notes, Narrator Reference, and the full How to Play guide.

### Getting Started
```bash
npm install
npm start
```

### Deployment (GitHub Pages)
The app is deployed automatically to GitHub Pages by `.github/workflows/deploy.yml` on every push to `master` (or manually via **Actions → Run workflow**). The workflow runs the tests, builds the app and publishes `dist/`.

1. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Push to `master`.
3. The site is available at `https://ricardani.github.io/hogwarts-ttrpg/`.

The Vite `base` is set to `/hogwarts-ttrpg/` in `vite.config.ts`; change it if the repository is renamed. Routing uses `HashRouter`, so no extra server configuration is needed.

### Documentation
- English PDF Reference: `docs/en/`
- European Portuguese (`pt-PT`) PDF Reference: `docs/pt-pt/`

---

## Português (Portugal — `pt-PT`)

### Funcionalidades
- **Ficha de Personagem Interativa (`/`)**: Página inicial predefinida com gravação automática em `localStorage`, múltiplas fichas, exportação/importação JSON e lançador de dados `2d6 + Atributo`.
- **Criar Feiticeiro/Feiticeira (`/create`)**: Assistente completo de 12 passos com tabelas e lançadores d6/2d6.
- **Feitiços e Poções (`/spells`)**: Lista completa dos Anos 1–7 + Maldições Imperdoáveis, com filtros por ano e categoria.
- **Ações Básicas e Mágicas (`/moves`)**: Todas as ações e resultados (`10+` / `7–9` / `6-`).
- **Quidditch (`/quidditch`)**: Regras, ações de Quidditch e marcador interativo de jogo e época.
- **Referência Rápida do Cenário (`/reference`)**: Objetos Mágicos, Locais, Eventos Anuais, Criaturas, Nomes, Disciplinas e Agenda do Grupo.
- **Área do Narrador (`/narrator`)**: Rota privada não ligada nas páginas dos jogadores, com Notas do Narrador (guardadas em `localStorage`), Referência do Narrador e guia Como Jogar.

### Como Executar
```bash
npm install
npm start
```

### Publicação (GitHub Pages)
A aplicação é publicada automaticamente no GitHub Pages através de `.github/workflows/deploy.yml` a cada *push* para `master` (ou manualmente em **Actions → Run workflow**). O fluxo executa os testes, compila a aplicação e publica `dist/`.

1. No repositório, aceda a **Settings → Pages** e defina **Source** como **GitHub Actions**.
2. Faça *push* para `master`.
3. O site fica disponível em `https://ricardani.github.io/hogwarts-ttrpg/`.

O `base` do Vite está definido como `/hogwarts-ttrpg/` em `vite.config.ts`; altere-o se o repositório for renomeado. O encaminhamento usa `HashRouter`, pelo que não é necessária configuração adicional no servidor.
