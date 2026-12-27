import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const COMPONENTS_DIR = path.join(ROOT, 'src', 'components')
const BARREL_FILE = path.join(ROOT, 'src', 'index.ts')

const REQUIRE_STORIES = true

const PASCAL_CASE = /^[A-Z][A-Za-z0-9]*$/

const errors: string[] = []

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
}

if (errors.length > 0) {
  console.error('Design system structure check failed:\n')
  for (const err of errors) {
    console.error(`  - ${err}`)
  }
  process.exit(1)
}

console.log(`Structure verified: ${entries.length} component(s) match contract.`)
