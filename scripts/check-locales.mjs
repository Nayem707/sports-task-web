import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = join(process.cwd(), 'src/i18n/locales')
const namespaces = readdirSync(join(root, 'en')).filter((name) => name.endsWith('.json'))

function flatten(value, prefix = '') {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return Object.entries(value).flatMap(([key, child]) => flatten(child, prefix ? `${prefix}.${key}` : key))
  }
  return [prefix]
}

let failed = false
for (const file of namespaces) {
  const en = JSON.parse(readFileSync(join(root, 'en', file), 'utf8'))
  const bn = JSON.parse(readFileSync(join(root, 'bn', file), 'utf8'))
  const enKeys = new Set(flatten(en))
  const bnKeys = new Set(flatten(bn))
  for (const key of enKeys) {
    if (!bnKeys.has(key)) {
      console.error(`bn/${file} missing ${key}`)
      failed = true
    }
  }
  for (const key of bnKeys) {
    if (!enKeys.has(key)) {
      console.error(`en/${file} missing ${key}`)
      failed = true
    }
  }
}

if (failed) process.exit(1)
console.log(`Locale key check passed for ${namespaces.length} namespaces`)
