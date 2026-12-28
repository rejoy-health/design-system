# @rejoy/design-system

Shared Tamagui v3 design system for Re:Joy web (`backoffice-app`) and React Native (`patient-app`).

## Role & Scope

- **Design System (this repo) → Components & Foundations:** Source of truth for tokens, themes, motion presets, icons, and reusable cross-platform UI components. No app routing, business logic, or full-page screens belong here.
- **Magic Patterns → Pages & Flows:** Used to design and iterate on full screens and page layouts (seeded with `generated/tokens.css`). Apps compose pages using components from this package; reusable primitives introduced in Magic Patterns are translated here via [docs/magic-patterns-mapping.md](./docs/magic-patterns-mapping.md).

## Installation

```bash
npm install @rejoy/design-system tamagui react
```

On React Native, also ensure `react-native` (>=0.80) and `react-native-svg` (>=12) are installed.

## Usage

Wrap your app with `DesignSystemProvider` and import universal components from the root entry:

```tsx
import { DesignSystemProvider, Button, Card } from '@rejoy/design-system'

export function App() {
  return (
    <DesignSystemProvider theme="light">
      <Card padding="md">
        <Button onPress={() => {}}>Continue</Button>
      </Card>
    </DesignSystemProvider>
  )
}
```

### Package Entry Points

| Import | Contents |
| --- | --- |
| `@rejoy/design-system` | Universal components, provider, `tamaguiConfig`, tokens, themes, and motion presets |
| `@rejoy/design-system/tokens` | Design tokens only |
| `@rejoy/design-system/web` | Web-only components (e.g., `Sidebar`) |
| `@rejoy/design-system/native` | React Native-only components |

## Development

```bash
npm install
npm run storybook   # Local Storybook on http://localhost:6060 (MCP at /mcp)
npm run dev         # Watch-mode build (tsup)
npm run check       # Full CI gate: structure, generate, lint, typecheck, test, build
```

### Key Scripts

- `npm run generate` — Regenerates `generated/tokens.json`, `generated/tokens.css`, `registry.json`, `llms.txt`, and `llms-full.txt`.
- `npm run test` — Runs Vitest unit and a11y tests.
- `npm run build-storybook` — Builds static Storybook with generated token and registry files.
- `npm run changeset` / `npm run release` — Versions and publishes via Changesets.

## Architecture

One-way dependency layers:

```text
src/tokens → src/themes → src/motion & src/config → src/components → src/web | src/native
```

Every universal component in `src/components/<Name>/` requires 5 files (`<Name>.tsx`, `<Name>.meta.ts`, `<Name>.stories.tsx`, `<Name>.test.tsx`, `index.ts`) and an export in `src/index.ts`. See [AGENTS.md](./AGENTS.md) for full authoring and guardrail rules.

## Agent Instructions & File Reference

AI agents working in or consuming this package should follow [AGENTS.md](./AGENTS.md) and always run `npm run check` before finishing.

| File / Endpoint | Purpose |
| --- | --- |
| [AGENTS.md](./AGENTS.md) | Authoring rules, 5-file component contract, Tamagui v3 & ESLint guardrails, verification gate |
| [docs/magic-patterns-mapping.md](./docs/magic-patterns-mapping.md) | Deterministic HTML/Tailwind → Tamagui translation guide for Magic Patterns frames |
| [llms.txt](./llms.txt) | Compact index of semantic tokens, allowed icon names, components, and Story IDs (read first) |
| [llms-full.txt](./llms-full.txt) | Full Markdown reference for all components and foundations |
| [registry.json](./registry.json) | Machine-readable manifest of component metadata, props, platforms, and Story IDs |
| [generated/tokens.json](./generated/tokens.json) / [generated/tokens.css](./generated/tokens.css) | W3C DTCG and CSS/Tailwind token exports (also used to seed Magic Patterns) |
| `http://localhost:6060/mcp` | Live Storybook MCP server when `npm run storybook` is running |
