# AGENTS.md — Hogwarts TTRPG

> **Bilingual Document / Documento Bilingue:** English & Português de Portugal (`pt-PT`).

---

## 1. Goal & Objective / Objetivo do Projeto

### English
This project is the official digital companion and collection for a **Hogwarts Tabletop Role-Playing Game (TTRPG)** campaign set in the Harry Potter universe, built directly upon **Hogwarts: A Role-Playing Game (v1.2)** by David Brunell-Brutman (*Powered by the Apocalypse*, CC BY-NC-SA 4.0).

Its core objectives are:
- **Player-First Experience**: Open directly to the interactive **Character Sheet** (`/`) with instant access to character creation, spells, moves, Quidditch, and setting quick-references.
- **Unlinked Narrator (DM) Hub**: Provide a private `/narrator` route for the Narrator's notes, mysteries, threats, House points, and reference guides—kept unlinked from all player-facing pages.
- **Instant Local Persistence**: Automatically save every player and Narrator change to `localStorage` on every edit, with JSON export/import for backups.
- **Direct PDF Fidelity**: Preserve all original v1.2 rules, tables, moves, and spells faithfully without altering the base system.
- **Responsive & Thematic UI**: Deliver an atmospheric "Parchment, Ink & Wax" design system that works seamlessly on both desktop and mobile devices.
- **Bilingual (`en` & `pt-PT`)**: Support English and European Portuguese (`pt-PT`) across the entire app and documentation.

### Português (Portugal — `pt-PT`)
Este projeto é o companheiro digital e a coleção oficial para uma campanha de **Hogwarts TTRPG** no universo de Harry Potter, baseado diretamente em **Hogwarts: A Role-Playing Game (v1.2)** de David Brunell-Brutman (*Powered by the Apocalypse*, CC BY-NC-SA 4.0).

Os seus objetivos principais são:
- **Experiência Focada nos Jogadores**: Abrir diretamente na **Ficha de Personagem** (`/`) com acesso imediato à criação de personagem, feitiços, ações (*moves*), Quidditch e referência rápida do cenário.
- **Área do Narrador (DM) Não Ligada**: Disponibilizar uma rota privada `/narrator` com as notas do Narrador, mistérios, ameaças, pontos das Casas e guias de referência — nunca ligada nas páginas dos jogadores.
- **Persistência Local Imediata**: Guardar automaticamente em `localStorage` todas as alterações feitas pelos jogadores e pelo Narrador, com exportação/importação em JSON para cópias de segurança.
- **Fidelidade Direta aos PDFs**: Preservar fielmente todas as regras, tabelas, ações e feitiços originais da v1.2, sem alterações ao sistema base.
- **Interface Temática e Responsiva**: Oferecer um sistema de design "Pergaminho, Tinta e Lacragem" adaptado tanto a computador como a telemóvel.
- **Bilingue (`en` e `pt-PT`)**: Suportar inglês e português europeu (`pt-PT`) em toda a aplicação e documentação.

---

## 2. Non-Negotiable Rules / Regras Obrigatórias

1. **Strict `pt-PT` Only (Never `pt-BR`)**:
   - All Portuguese text in code, UI, and documentation MUST use European Portuguese (`pt-PT`, Acordo Ortográfico de 1990 em Portugal).
   - Use *telemóvel*, *ecrã*, *guardar*, *utilizador*, *equipa*, *ficha de personagem*, *a guardar / a carregar* (never *celular*, *tela*, *salvar*, *usuário*, *time*, or Brazilian gerunds like *salvando*).
   - **Original Names Preserved**: Keep Hogwarts Houses (*Gryffindor*, *Hufflepuff*, *Ravenclaw*, *Slytherin*), spell names/incantations, *Quidditch*, *Muggle*, *Patronus*, *Boggart*, *Dementor*, and canonical Harry Potter terms in their original form.
2. **Direct PDF Fidelity**:
   - Core rules, moves, spells (Years 1–7 + Unforgivable Curses), character creation tables, Quidditch rules, and Narrator guides must match the v1.2 PDFs without homebrew modifications.
3. **Unlinked `/narrator` Route**:
   - Never add links, buttons, or navigation entries pointing to `/narrator` inside any player-facing page, header, or footer.
4. **Immediate `localStorage` Auto-Save**:
   - Every change to character sheets, Quidditch scores, or Narrator notes must persist to `localStorage` immediately.

---

## 3. Architecture & Key Paths / Arquitetura e Caminhos Principais

- **Routes**:
  - `/` — Default Player Character Sheet (multi-character support, auto-save, dice roller)
  - `/create` — 12-step Witch/Wizard Creation Wizard & Reference Tables
  - `/spells` — Years 1–7 Spells, Potions & Unforgivable Curses
  - `/moves` — Basic Moves & Magic Moves
  - `/quidditch` — Quidditch Rules, Moves & Interactive Scoreboard
  - `/reference` — Setting Quick-Reference (Magical Objects, Locations, Yearly Events, Creatures, Names, Classes, Group Agenda)
  - `/narrator` — **Unlinked** DM Hub (Narrator Notes, Narrator Reference, How to Play)
- **Key Directories**:
  - `src/data/` — Canonical v1.2 PDF data
  - `src/i18n/` — `en` and `pt-PT` translations
  - `src/hooks/` — `localStorage` persistence hooks
  - `src/types/` — TypeScript domain models
  - `src/styles/` — Thematic design tokens and responsive styles
  - `docs/en/` & `docs/pt-pt/` — Direct PDF reference documentation in both languages

---

## 4. Auto-Update Protocol / Protocolo de Atualização Automática

**Mandatory for every AI agent and contributor / Obrigatório para qualquer agente de IA ou contribuidor:**

Whenever you add, modify, or remove any of the following:
- Routes, pages, or UI features
- `localStorage` keys or data schemas
- Campaign lore, homebrew additions, or new documentation
- Build, test, or deployment scripts

You **MUST** update Section 5 (*Current Project State & Changelog*) of this `AGENTS.md` file in the same task before finishing.

---

## 5. Current Project State & Changelog / Estado Atual e Registo de Alterações

- **2026-12-27**: Initialized project structure, `AGENTS.md` with auto-update protocol, `.agent/rules/agents-auto-update.md`, `README.md`, Vite + React + TypeScript configuration, and implementation plan for *Hogwarts: A Role-Playing Game v1.2*.
- **2026-12-27**: Implemented full React + TypeScript application:
  - Thematic "Parchment, Ink & Wax" responsive design system (`src/styles/tokens.css`, `src/styles/global.css`).
  - Canonical v1.2 PDF data in `src/data/` (`traitsAndConditions.ts`, `moves.ts`, `spells.ts`, `creationTables.ts`, `quidditchAndSetting.ts`, `narratorData.ts`).
  - Strict `en` and `pt-PT` localization (`src/i18n/translations.ts`, `src/i18n/LanguageContext.tsx`).
  - `localStorage` auto-save store (`src/hooks/useTtrpgStore.ts`) using keys `hogwarts-ttrpg:v1:characters`, `hogwarts-ttrpg:v1:activeCharacterId`, `hogwarts-ttrpg:v1:quidditch`, `hogwarts-ttrpg:v1:narrator`, and `hogwarts-ttrpg:v1:language`.
  - Player pages: Character Sheet (`/`), Character Creator (`/create`), Spells (`/spells`), Moves (`/moves`), Quidditch (`/quidditch`), Setting Reference (`/reference`).
  - Unlinked Narrator Hub (`/#/narrator`) with Narrator Notes, Narrator Reference, and How to Play.
  - Bilingual reference docs in `docs/en/hogwarts-rpg-v1.2.md` and `docs/pt-pt/hogwarts-rpg-v1.2.md`.
- **2026-12-27**: Upgraded design system to **Tailwind CSS v4** (`@tailwindcss/vite`) with a modern Wizarding Editorial UI, **Lumos (Light) / Nox (Dark)** theme switcher (`hogwarts-ttrpg:v1:theme` in `src/i18n/ThemeContext.tsx`), frosted sticky header, mobile bottom navigation bar + slide-up drawer (`src/components/Layout.tsx`), and fully responsive mobile-first layouts across all Player and Narrator pages.
- **2026-12-28**: Visual QA pass (desktop + mobile): moved `.wiz-*` primitives into `@layer components` in `src/styles/global.css` so Tailwind utilities (`w-*`, `min-h-*`, `py-*`) override them correctly (fixes misaligned Advancement number inputs), unified header Theme/Language control heights, aligned Quidditch score inputs with their `+10`/`+150` buttons, matched Character Sheet top-bar button heights to inputs, and raised `.wiz-btn-sm` to a 40px touch target on mobile.
- **2026-12-28**: Added GitHub Pages deployment (`.github/workflows/deploy.yml`, runs tests + build on push to `master`, based on the Vite static deploy guide) and set Vite `base` to `/hogwarts-ttrpg/` in `vite.config.ts`. Site URL: `https://ricardani.github.io/hogwarts-ttrpg/` (requires Settings → Pages → Source: GitHub Actions). Documented in `README.md` (en + pt-PT).
- **2026-12-28**: Removed Quick Dice Roller (`DiceRoller.tsx`), all "Roll Random" controls, the Look and Wand & Ambition creator steps and sheet sections, Pronouns, and the Favourite Subjects inputs (fields removed from `CharacterSheet`, store defaults and translations). Replaced native `<select>` with a Radix UI Select wrapper (`src/components/Select.tsx`, `@radix-ui/react-select`) for larger mobile touch targets. Narrator tabs are now a sticky single-line bar. Per-page scroll position is remembered across navigation (`src/components/Layout.tsx`). `body` uses `overflow-x: clip` so sticky elements work. Localised previously hardcoded placeholders (`npcRole`, `npcFeature`, `storyYearExample`, `petKindExample`). Raised small text sizes on mobile. Removed the "Gain a second Favourite Subject" advancement. Narrator tabs renamed to "Notes" and "Reference".
- **2026-12-28**: Narrator "How to Play" lists ("You Will Need" and "Ask Some Questions") are now real bullet/numbered items instead of run-on text (`BilingualList` in `src/types/ttrpg.ts`, rendered in `NarratorHubPage.tsx`).
- **2026-12-28**: Added Markdown copies of every PDF in `references/` (`Hogwarts RPG Full Game.md`, `Hogwarts RPG Player Kit.md`, `Hogwarts RPG Fillable Character Sheet.md`). Each page starts with a screenshot and is followed by the page text. Screenshots, illustrations and spell-type icons are in `references/images/` (and `references/images/icons/`). The text mirrors the PDFs, including their original typos.
