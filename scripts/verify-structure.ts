import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const COMPONENTS_DIR = path.join(ROOT, 'src', 'components')
const BARREL_FILE = path.join(ROOT, 'src', 'index.ts')
const WEB_DIR = path.join(ROOT, 'src', 'web')
const WEB_BARREL_FILE = path.join(ROOT, 'src', 'web', 'index.ts')

const REQUIRE_STORIES = true
const PASCAL_CASE = /^[A-Z][A-Za-z0-9]*$/

const NUMERIC_LINE_HEIGHT = /\blineHeight\s*(?:=\s*\{\s*\d+(?:\.\d+)?\s*\}|:\s*\d+(?:\.\d+)?\b)/
const LEGACY_HEADING_FONT = /\bfontFamily\s*(?:=\s*["']\$heading["']|:\s*["']\$heading["'])/

const errors: string[] = []

function checkSourceInvariants(dirPath: string, relPrefix: string) {
  for (const file of fs.readdirSync(dirPath)) {
    if (!file.endsWith('.tsx') || file.endsWith('.test.tsx') || file.endsWith('.stories.tsx')) {
      continue
    }
    const content = fs.readFileSync(path.join(dirPath, file), 'utf8')
    const relPath = `${relPrefix}/${file}`
    if (NUMERIC_LINE_HEIGHT.test(content)) {
      errors.push(`${relPath}: numeric lineHeight is forbidden in Tamagui v3 (use a font token like "$sm"–"$xl").`)
    }
    if (LEGACY_HEADING_FONT.test(content)) {
      errors.push(`${relPath}: use fontFamily="heading" instead of "$heading" in Tamagui v3.`)
    }
  }
}

if (!fs.existsSync(COMPONENTS_DIR)) {
  console.error('Missing src/components directory.')
  process.exit(1)
}

const barrelContent = fs.readFileSync(BARREL_FILE, 'utf8')
const entries = fs.readdirSync(COMPONENTS_DIR, { withFileTypes: true })

for (const entry of entries) {
  if (!entry.isDirectory()) {
    errors.push(`Unexpected file in src/components/: "${entry.name}". Every component must live in its own PascalCase directory.`)
    continue
  }

  const name = entry.name
  if (!PASCAL_CASE.test(name)) {
    errors.push(`Component directory "${name}" must be PascalCase.`)
  }

  const dirPath = path.join(COMPONENTS_DIR, name)
  const requiredFiles = [
    `${name}.tsx`,
    `${name}.meta.ts`,
    `${name}.test.tsx`,
    'index.ts',
    ...(REQUIRE_STORIES ? [`${name}.stories.tsx`] : []),
  ]

  for (const file of requiredFiles) {
    if (!fs.existsSync(path.join(dirPath, file))) {
      errors.push(`src/components/${name}/ is missing required file "${file}".`)
    }
  }

  if (!barrelContent.includes(`./components/${name}`)) {
    errors.push(`Component "${name}" is not exported from src/index.ts.`)
  }

  checkSourceInvariants(dirPath, `src/components/${name}`)
}

let webCount = 0
if (fs.existsSync(WEB_DIR)) {
  const webBarrelContent = fs.readFileSync(WEB_BARREL_FILE, 'utf8')
  for (const entry of fs.readdirSync(WEB_DIR, { withFileTypes: true })) {
    if (entry.name === 'index.ts') continue
    if (!entry.isDirectory()) {
      errors.push(`Unexpected file in src/web/: "${entry.name}". Every web component must live in its own PascalCase directory.`)
      continue
    }

    webCount += 1
    const name = entry.name
    if (!PASCAL_CASE.test(name)) {
      errors.push(`Web component directory "${name}" must be PascalCase.`)
    }

    const dirPath = path.join(WEB_DIR, name)
    for (const file of [`${name}.tsx`, `${name}.test.tsx`, 'index.ts']) {
      if (!fs.existsSync(path.join(dirPath, file))) {
        errors.push(`src/web/${name}/ is missing required file "${file}".`)
      }
    }

    if (!webBarrelContent.includes(`./${name}`)) {
      errors.push(`Web component "${name}" is not exported from src/web/index.ts.`)
    }

    checkSourceInvariants(dirPath, `src/web/${name}`)
  }
}

if (errors.length > 0) {
  console.error('Design system structure check failed:\n')
  for (const err of errors) {
    console.error(`  - ${err}`)
  }
  process.exit(1)
}

console.log(`Structure verified: ${entries.length} universal + ${webCount} web component(s) match contract.`)
