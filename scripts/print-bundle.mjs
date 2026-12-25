import { readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const assetsDir = join(process.cwd(), 'dist', 'assets')
const files = readdirSync(assetsDir)
  .map((name) => {
    const size = statSync(join(assetsDir, name)).size
    return { name, kb: (size / 1024).toFixed(1) }
  })
  .sort((a, b) => Number(b.kb) - Number(a.kb))

console.log('Bundle assets (KB):')
for (const file of files) {
  console.log(`${file.kb.padStart(8)}  ${file.name}`)
}
