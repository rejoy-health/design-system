# Magic Patterns → Tamagui Translation Guide

Magic Patterns outputs web React + Tailwind CSS. Follow this deterministic mapping whenever translating a Magic Patterns frame into `@rejoy/design-system`.

## 1. Seeding Magic Patterns with Re:Joy Tokens
Always keep the Magic Patterns project seeded with `generated/tokens.css` (generated via `npm run generate:tokens`). If a Magic Patterns frame introduces a new brand color, radius, or spacing value, add it to `src/tokens/index.ts` and `src/themes/index.ts` first — never hardcode it in a component.

## 2. Element Mapping
| Magic Patterns (HTML/Web) | Tamagui v3 (`@rejoy/design-system`) |
| :--- | :--- |
| `<div>` / `<section>` | `View` (or `YStack` / `XStack` from `tamagui`) |
| `<span>` / `<p>` / `<label>` | `Text` (from `tamagui`) or `Label` |
| `<button>` | `Button` (or `styled(View, { role: 'button' })` for custom controls) |
| `<input>` / `<textarea>` | `Input` / `TextArea` (from `tamagui`) |
| `lucide-react` icon | `<Icon name="..." size="..." color="..." />` |
| Modal / Drawer | Tamagui `Dialog` with `<Adapt platform="touch">` → `Sheet` |

## 3. Tailwind → Re:Joy Token Mapping
| Tailwind Class | Semantic Theme / Token |
| :--- | :--- |
| `bg-rejoy-coral` / `hover:bg-coral-hover` | `backgroundColor: 'coral hover:coralHover press:coralPress'` |
| `bg-deep-juniper` / `text-deep-juniper` | `juniper` / `colorHeading` |
| `border-mist-sage` / `hover:bg-mist-sage/20` | `borderColor` / `backgroundSubtle` / `backgroundHover` |
| `bg-cloud` / `bg-white` | `backgroundApp` / `background` |
| `text-ink` / `text-plum-gray` / `text-error` | `color` / `colorMuted` / `colorDanger` |
| `rounded-[10px]` / `rounded-xl` / `rounded-2xl` / `rounded-full` | `borderRadius: '$sm' | '$md' | '$lg' | '$pill'` |
| `p-1..p-8` / `gap-1..gap-8` | `padding: '$1'..'$8'` / `gap: '$1'..'$8'` (4px scale) |
| `font-heading` / `font-body` | `fontFamily: '$heading'` (Literata) / `'$body'` (Inter) |
| `hover:...` / `active:...` / `focus-visible:...` | `hover:...` / `press:...` / `focus-visible:...` |
| `transition-colors duration-200` | `transition: isWeb ? 'quick' : 'press'` |

## 4. Translation Workflow
1. Read the target Magic Patterns frame via the `magic-patterns` MCP (`list_files` / `read_file`).
2. Identify whether the component is **universal** (`src/components/<Name>/`) or **platform-only** (`src/web/` or `src/native/`).
3. Strip app/routing logic (`react-router-dom`, mock data, API calls) — keep only reusable UI props and state.
4. Create all 5 required files (`<Name>.tsx`, `<Name>.meta.ts`, `<Name>.stories.tsx`, `<Name>.test.tsx`, `index.ts`) and set `magicPatternsRef` in `<Name>.meta.ts` to the MP project/frame ID.
5. Export the component from `src/index.ts`.
6. Run `npm run check` to regenerate `registry.json` / `llms.txt` / `llms-full.txt` and verify lint, types, tests, and dual web/native builds.
7. Share the Storybook Story ID (e.g. `components-<name>--all-variants`) with the designer for visual sign-off.
