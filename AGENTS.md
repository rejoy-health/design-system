# @rejoy/design-system — Agent & Vibe-Coding Rules

This repository is the shared Tamagui v3 design system for `backoffice-app` (Vite + React 19) and `patient-app` (Expo + React Native). Every component must work cleanly on both platforms unless explicitly scoped to `src/web/` or `src/native/`.

## 0. Architecture, Ownership & Workflow
- **Role**: Primary dev ↔ designer communication surface and visual source of truth for `backoffice-app` and `patient-app`. Reusable domain blocks are welcome as long as they stay purely presentational.
- **Target Workflow**:
  1. Designer defines/reviews components in `design-system` (connected to Magic Patterns).
  2. Designer assembles pages and flows in **Magic Patterns** using those components.
  3. Frontend engineers implement pages in `backoffice-app` / `patient-app`.
- **Ownership Boundary**:
  - **`design-system` owns**: Tokens, layout primitives, UI primitives, and reusable domain blocks — strictly presentational (props-only; no data fetching, routing, or app state) with comprehensive, predictable prop APIs for Magic Patterns.
  - **Frontends (`backoffice-app`, `patient-app`) own**: Page-level composition, conditional flows, routing, state, and data wiring — composed strictly from `@rejoy/design-system` with no ad-hoc styling or local component rewrites.
- **Grey-Zone Rule**: Default to adding missing variants, states, or reusable sub-patterns in `design-system` rather than patching locally in an app. Keep one-off page layouts out of `design-system` so the Magic Patterns catalog stays focused.
- **DS-First Loop**: When implementing a new page, extract any missing variant or reusable sub-pattern into `design-system` before wiring the page in the frontend.

## 1. Read First
Before creating or editing components, inspect:
- `llms.txt` (compact index of tokens, icons, and components)
- `registry.json` (props, platforms, and Story IDs)
- Live Storybook MCP when running locally: `http://localhost:6060/mcp`

## 2. Layer Architecture (One-Way Dependencies Only)
`src/tokens/` → `src/themes/` → `src/motion/` & `src/config/` → `src/components/` → `src/web/` | `src/native/`

- Universal components live in `src/components/<PascalCaseName>/`.
- Same concept with different platform UX (e.g., `Dialog` on web vs bottom `Sheet` on native, or platform motion): keep **one universal component** in `src/components/` using Tamagui `<Adapt>`, `isWeb`, or `.native.tsx` override.
- Genuinely platform-only components (e.g., `DataTable`, `SafeScreen`): place in `src/web/` or `src/native/` subpath exports only.

## 3. Mandatory Per-Component Contract
Every folder in `src/components/<Name>/` MUST include all 5 files and be exported from `src/index.ts`:
1. `<Name>.tsx` — Tamagui v3 implementation
2. `<Name>.meta.ts` — `ComponentMeta` export (`description`, `platforms`, `storyId`, `whenToUse`, `whenNotToUse`, `a11y`, optional `magicPatternsRef`)
3. `<Name>.stories.tsx` — `Playground` (with Controls) + `AllVariants` (or `Gallery`) matching `storyId`
4. `<Name>.test.tsx` — Vitest + Testing Library render/interaction/a11y tests
5. `index.ts` — explicit public exports

## 4. Strict Guardrails (Enforced by ESLint & CI)
- **No raw colors:** Never use `#hex`, `rgb()`, `rgba()`, or `hsl()` outside `src/tokens/` and `src/themes/`. Always use semantic theme keys (`coral`, `juniper`, `background`, `borderColor`, `colorMuted`, etc.).
- **Tamagui v3 grammar:** Use flat modifier strings (`coral hover:coralHover press:coralPress`) without legacy `$` prefixes inside modifier strings. Never use `hoverStyle` / `pressStyle` objects or `true` / CSS-keyword (`none`) token keys.
- **No platform or app leaks in `src/components/`:** Never import `react-dom`, raw `react-native`, `lucide-react`, `react-router-dom`, `expo-router`, `firebase`, `src/web`, or `src/native`.
- **Icons:** Use `<Icon name="..." />` from `src/components/Icon`. Add new Lucide icons to `ICON_NAMES` + both `Icon.tsx` and `Icon.native.tsx` rather than importing icon packages ad hoc.
- **Motion:** Use presets from `src/motion/` (`quick`, `press`, `smooth`).

## 5. Designer ↔ LLM Validation Loop
- Communicate using exact **Story IDs** (e.g., `components-button--all-variants`) and **token names** from `Foundations/Tokens` rather than screenshots.
- When translating from Magic Patterns, follow `docs/magic-patterns-mapping.md` and record `magicPatternsRef` in `<Name>.meta.ts`.

## 6. Verification Gate (Required Before Finishing)
Run:
```bash
npm run check
```
This enforces `verify:structure`, `generate` (`tokens.json`, `tokens.css`, `registry.json`, `llms.txt`, `llms-full.txt`), `lint`, `typecheck`, `test`, and `build` (web + native).

## Testing Methodology
- Keep component tests lightweight and contract-focused (render under `RejoyThemeProvider`, key interaction callbacks, zero `console.warn`/`console.error` enforced by `src/test/setup.ts`) rather than brittle style/markup snapshots.
- Structural and Tamagui v3 invariants (exports, required files, no numeric `lineHeight`, no `fontFamily="$heading"`) are enforced automatically by `npm run verify:structure` and `.githooks/pre-commit`.
