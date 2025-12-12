#!/usr/bin/env node

import { ConventionalChangelog } from 'conventional-changelog'
import { readFile, writeFile } from 'node:fs/promises'
import { cwd } from 'node:process'
import mri from 'mri'

import createPreset, {
  DEFAULT_COMMIT_TYPES
} from 'conventional-changelog-conventionalcommits'

const args = mri(process.argv.slice(2), {
  string: ['i', 'infile', 'o', 'outfile', 'r', 'release-count'],
  alias: {
    i: 'infile',
    o: 'outfile',
    r: 'release-count'
  },
  default: {
    infile: 'CHANGELOG.md',
    'release-count': 1
  }
})

const infile = args.infile
const outfile = args.outfile || args.infile
const releaseCount = Number(args['release-count'] ?? args.r ?? 1)

const presetConfig = {
  types: DEFAULT_COMMIT_TYPES.map(entry => ({ ...entry, hidden: false }))
}
const preset = await createPreset(presetConfig)

const generator = new ConventionalChangelog(cwd())
  .options({ releaseCount })
  .config(preset)
  .readPackage()

const changelog = await streamToString(generator.writeStream())

if (releaseCount === 0) {
  await writeFile(outfile, changelog)
  process.exit(0)
}

const existing = await readFile(infile, 'utf8').catch(() => '')
await writeFile(outfile, changelog + existing)

async function streamToString (readable) {
  let result = ''
  for await (const chunk of readable) result += chunk
  return result
}
