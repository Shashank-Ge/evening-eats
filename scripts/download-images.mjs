#!/usr/bin/env node
/**
 * Downloads every photo listed in src/data/images.ts from the Unsplash CDN
 * and saves responsive WebP copies to public/images/<key>-<width>.webp.
 *
 *   npm run images:download
 *
 * Then set VITE_IMAGE_SOURCE=local in .env and rebuild.
 * Unsplash's CDN does the resizing and WebP encoding (fm=webp), so no image
 * tooling is needed locally. Existing files are skipped.
 */
import { readFile, mkdir, writeFile, access } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'public', 'images')
const WIDTHS = [480, 800, 1200, 1800]

const source = await readFile(path.join(root, 'src', 'data', 'images.ts'), 'utf8')
const entries = [...source.matchAll(/photo\('([\w-]+)',\s*'(photo-[\w-]+)'/g)].map((m) => ({ key: m[1], id: m[2] }))
if (!entries.length) throw new Error('No photos found in src/data/images.ts')

await mkdir(outDir, { recursive: true })
const exists = (f) => access(f).then(() => true, () => false)

let saved = 0, skipped = 0, failed = 0
for (const { key, id } of entries) {
  for (const w of WIDTHS) {
    const file = path.join(outDir, `${key}-${w}.webp`)
    if (await exists(file)) { skipped++; continue }
    const url = `https://images.unsplash.com/${id}?fm=webp&fit=crop&w=${w}&q=72`
    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      await writeFile(file, Buffer.from(await res.arrayBuffer()))
      saved++
    } catch (err) {
      failed++
      console.error(`  failed ${key} @${w}: ${err.message}`)
    }
  }
  process.stdout.write(`  ${key}\n`)
}
console.log(`\nDone. ${saved} saved, ${skipped} already present, ${failed} failed. Output: public/images`)
if (failed) process.exitCode = 1
