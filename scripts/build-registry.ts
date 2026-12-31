import { pathToFileURL } from 'node:url'
import fs from 'node:fs'
import path from 'node:path'
import ts from 'typescript'
import { ICON_NAMES } from '../src/components/Icon/Icon.types'
import type { ComponentMeta } from '../src/meta/types'
import { lightTheme } from '../src/themes'
import {
  DESIGN_SYSTEM_VERSION,
  colorTokens,
  fontFaceTokens,
  fontTokens,
  radiusTokens,
  sizeTokens,
  spaceTokens,
} from '../src/tokens'

const ROOT = path.resolve(import.meta.dirname, '..')
const COMPONENTS_DIR = path.join(ROOT, 'src', 'components')

interface ExtractedProp {
  name: string
  type: string
  optional: boolean
}

interface RegistryComponent {
  name: string
  category: ComponentMeta['category']
  platforms: readonly string[]
  description: string
  storyId: string
  importPath: string
  sourceFile: string
  props: ExtractedProp[]
  whenToUse: readonly string[]
  whenNotToUse: readonly string[]
  a11y: readonly string[]
  magicPatternsRef?: string
}

function extractPropsFromFile(filePath: string, componentName: string): ExtractedProp[] {
  const sourceText = fs.readFileSync(filePath, 'utf8')
  const sourceFile = ts.createSourceFile(filePath, sourceText, ts.ScriptTarget.ES2022, true)
  const targetName = `${componentName}Props`
  const props: ExtractedProp[] = []

  function visit(node: ts.Node) {
    if (ts.isInterfaceDeclaration(node) && node.name.text === targetName) {
      for (const member of node.members) {
        if (ts.isPropertySignature(member) && member.name) {
          props.push({
            name: member.name.getText(sourceFile).replace(/['"]/g, ''),
            type: member.type ? member.type.getText(sourceFile) : 'unknown',
            optional: Boolean(member.questionToken),
          })
        }
      }
    }
    ts.forEachChild(node, visit)
  }

  visit(sourceFile)
  return props
}

async function loadMeta(metaPath: string): Promise<ComponentMeta> {
  const mod = (await import(pathToFileURL(metaPath).href)) as Record<string, unknown>
  const metaEntry = Object.values(mod).find(
    (v): v is ComponentMeta =>
      typeof v === 'object' && v !== null && 'name' in v && 'storyId' in v,
  )
  if (!metaEntry) {
    throw new Error(`No ComponentMeta export found in ${metaPath}`)
  }
  return metaEntry
}

async function main() {
  const dirs = fs
    .readdirSync(COMPONENTS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort()

  const components: RegistryComponent[] = []

  for (const name of dirs) {
    const compFile = path.join(COMPONENTS_DIR, name, `${name}.tsx`)
    const typesFile = path.join(COMPONENTS_DIR, name, `${name}.types.ts`)
    const metaFile = path.join(COMPONENTS_DIR, name, `${name}.meta.ts`)

    const meta = await loadMeta(metaFile)
    const props = [
      ...extractPropsFromFile(compFile, name),
      ...(fs.existsSync(typesFile) ? extractPropsFromFile(typesFile, name) : []),
    ]

    components.push({
      name: meta.name,
      category: meta.category,
      platforms: meta.platforms,
      description: meta.description,
      storyId: meta.storyId,
      importPath: '@rejoy/design-system',
      sourceFile: `src/components/${name}/${name}.tsx`,
      props,
      whenToUse: meta.whenToUse,
      whenNotToUse: meta.whenNotToUse,
      a11y: meta.a11y,
      ...(meta.magicPatternsRef ? { magicPatternsRef: meta.magicPatternsRef } : {}),
    })
  }

  const registry = {
    name: '@rejoy/design-system',
    version: DESIGN_SYSTEM_VERSION,
    engine: 'tamagui-v3',
    tokens: {
      colors: Object.keys(colorTokens),
      semanticColors: Object.keys(lightTheme),
      space: Object.keys(spaceTokens),
      size: Object.keys(sizeTokens),
      radius: Object.keys(radiusTokens),
      fonts: Object.keys(fontTokens),
      fontFaces: Object.keys(fontFaceTokens),
    },
    icons: [...ICON_NAMES],
    components,
  }

  fs.writeFileSync(path.join(ROOT, 'registry.json'), `${JSON.stringify(registry, null, 2)}\n`)

  const llmsTxt = [
    `# @rejoy/design-system (v${DESIGN_SYSTEM_VERSION})`,
    '',
    '> Shared Tamagui v3 design system for Re:Joy web (`backoffice-app`) and React Native (`patient-app`).',
    '',
    '## Rules',
    '- Import universal components from `@rejoy/design-system`.',
    '- Never hardcode hex/rgb colors or raw font families; use semantic theme tokens.',
    '- Use `<Icon name="..." />` with the curated `IconName` allow-list.',
    '- Reference components in review by their Storybook Story ID.',
    '',
    '## Semantic Color Tokens',
    Object.keys(lightTheme).join(', '),
    '',
    '## Allowed Icon Names',
    ICON_NAMES.join(', '),
    '',
    '## Components',
    ...components.map(
      (c) =>
        `- **${c.name}** (${c.platforms.join(', ')}) — ${c.description} [story: \`${c.storyId}\`]`,
    ),
    '',
    '## Full Reference',
    '- Machine-readable manifest: `registry.json`',
    '- Full Markdown reference: `llms-full.txt`',
    '- W3C DTCG tokens: `generated/tokens.json`',
    '- Tailwind/CSS tokens: `generated/tokens.css`',
    '',
  ].join('\n')

  fs.writeFileSync(path.join(ROOT, 'llms.txt'), llmsTxt)

  const llmsFullTxt = [
    `# @rejoy/design-system — Full Reference (v${DESIGN_SYSTEM_VERSION})`,
    '',
    '## Semantic Theme Tokens (Light)',
    ...Object.entries(lightTheme).map(([k, v]) => `- \`${k}\`: \`${v}\``),
    '',
    '## Allowed Icon Names',
    ICON_NAMES.map((n) => `\`${n}\``).join(', '),
    '',
    '## Components',
    ...components.flatMap((c) => [
      `### ${c.name}`,
      `- **Import:** \`import { ${c.name} } from '${c.importPath}'\``,
      `- **Category:** ${c.category} | **Platforms:** ${c.platforms.join(', ')}`,
      `- **Story ID:** \`${c.storyId}\``,
      `- **Source:** \`${c.sourceFile}\``,
      '',
      c.description,
      '',
      '**Props:**',
      ...(c.props.length > 0
        ? c.props.map((p) => `- \`${p.name}${p.optional ? '?' : ''}: ${p.type}\``)
        : ['- Inherits Tamagui styled primitive props (see source).']),
      '',
      '**When to use:**',
      ...c.whenToUse.map((item) => `- ${item}`),
      '',
      '**When NOT to use:**',
      ...c.whenNotToUse.map((item) => `- ${item}`),
      '',
      '**Accessibility:**',
      ...c.a11y.map((item) => `- ${item}`),
      '',
    ]),
  ].join('\n')

  fs.writeFileSync(path.join(ROOT, 'llms-full.txt'), llmsFullTxt)

  console.log(
    `Generated registry.json, llms.txt, and llms-full.txt (${components.length} components).`,
  )
}

void main()
