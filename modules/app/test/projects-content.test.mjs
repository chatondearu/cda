import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
// The repository runs `node --test`; it has no vitest.
// eslint-disable-next-line test/no-import-node-test
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { checkProjects } from '../scripts/projects-content.mjs'

const CONTENT_DIR = fileURLToPath(new URL('../content/projects', import.meta.url))

function contentFiles() {
  return readdirSync(CONTENT_DIR, { recursive: true })
    .map(name => join(CONTENT_DIR, name))
    .filter(path => statSync(path).isFile())
    .map(path => ({
      path: relative(CONTENT_DIR, path).split(sep).join('/'),
      source: readFileSync(path, 'utf8'),
    }))
}

const BODY = ['One', 'Two', 'Three', 'Four'].map(part => `### ${part}\n\nText.`).join('\n\n')

function entry(fields, body = '') {
  const frontmatter = Object.entries(fields).map(([key, value]) => `${key}: ${value}`).join('\n')
  return `---\n${frontmatter}\n---\n\n${body}\n`
}

function publicFields(locale) {
  return {
    slug: 'sample',
    locale,
    order: 1,
    ref: 'PRJ-01',
    title: 'Sample',
    visibility: 'public',
    lead: true,
    tagline: 'A sample sentence.',
    status: 'active',
    stack: '[Rust]',
  }
}

function teaserFields(locale) {
  return {
    slug: 'neomind',
    locale,
    order: 4,
    ref: 'PRJ-04',
    title: 'Neomind',
    visibility: 'teaser',
  }
}

/** A valid set, with some files replaced or (when `null`) removed. */
function sample(overrides = {}) {
  const files = {
    'fr/sample.md': entry(publicFields('fr'), BODY),
    'en/sample.md': entry(publicFields('en'), BODY),
    'fr/neomind.md': entry(teaserFields('fr')),
    'en/neomind.md': entry(teaserFields('en')),
    ...overrides,
  }
  return Object.entries(files)
    .filter(([, source]) => source !== null)
    .map(([path, source]) => ({ path, source }))
}

test('every entry in content/projects follows the rules', () => {
  const files = contentFiles()
  assert.ok(files.length > 0, 'no project entry found')
  assert.deepEqual(checkProjects(files), [])
})

test('the reference sample is valid', () => {
  assert.deepEqual(checkProjects(sample()), [])
})

const invalid = [
  {
    name: 'a teaser with a tagline',
    files: { 'fr/neomind.md': entry({ ...teaserFields('fr'), tagline: 'SAMPLE' }) },
    error: 'fr/neomind.md: a teaser cannot hold the field `tagline`',
  },
  {
    name: 'a teaser with an unknown field',
    files: { 'fr/neomind.md': entry({ ...teaserFields('fr'), sampleField: 'SAMPLE' }) },
    error: 'fr/neomind.md: a teaser cannot hold the field `sampleField`',
  },
  {
    name: 'a teaser with a body',
    files: { 'fr/neomind.md': entry(teaserFields('fr'), 'SAMPLE') },
    error: 'fr/neomind.md: a teaser cannot have a body',
  },
  {
    name: 'a teaser with a frontmatter comment',
    files: { 'fr/neomind.md': entry(teaserFields('fr')).replace('\nref:', '\n# SAMPLE\nref:') },
    error: 'fr/neomind.md: unsupported frontmatter line `# SAMPLE`',
    // The unreadable file also loses its pair.
    also: ['en/neomind.md: no `fr` entry for this slug'],
  },
  {
    name: 'a public entry whose related names a teaser',
    files: { 'fr/sample.md': entry({ ...publicFields('fr'), related: '[neomind]' }, BODY) },
    error: 'fr/sample.md: `related` must name other public projects, not `neomind`',
  },
  {
    name: 'a slug without its en entry',
    files: { 'en/neomind.md': null },
    error: 'fr/neomind.md: no `en` entry for this slug',
  },
  {
    name: 'a pair with different visibility',
    files: { 'en/neomind.md': entry({ ...publicFields('en'), slug: 'neomind', order: 4, lead: false }, BODY) },
    error: 'fr/neomind.md: `visibility` differs from the `en` entry',
  },
  {
    name: 'two leads in one locale',
    files: {
      'fr/second.md': entry({ ...publicFields('fr'), slug: 'second', order: 2 }, BODY),
      'en/second.md': entry({ ...publicFields('en'), slug: 'second', order: 2, lead: false }, BODY),
    },
    error: 'fr: exactly one public entry must be the lead, found 2',
  },
  {
    name: 'an order used twice',
    files: { 'fr/neomind.md': entry({ ...teaserFields('fr'), order: 1 }) },
    error: 'fr: `order` 1 is used twice',
  },
  {
    name: 'a slug used twice in one locale',
    files: { 'fr/copy.md': entry({ ...publicFields('fr'), order: 2, lead: false }, BODY) },
    error: 'fr/copy.md: `slug` must match the file name',
    also: ['fr/copy.md: no `en` entry for this slug'],
  },
  {
    name: 'a public entry with a missing part',
    files: { 'fr/sample.md': entry(publicFields('fr'), '### One\n\nText.') },
    error: 'fr/sample.md: the body must be 4 parts, each under a `###` heading',
  },
  {
    name: 'an image from a third party',
    files: { 'fr/sample.md': entry({ ...publicFields('fr'), image: '//example.org/a.png' }, BODY) },
    error: 'fr/sample.md: `image` must be a path inside the site',
  },
  {
    name: 'a file outside the two locales',
    files: { 'zh/sample.md': entry(publicFields('zh'), BODY) },
    error: 'zh/sample.md: only fr/<slug>.md and en/<slug>.md are allowed',
  },
]

for (const { name, files, error, also = [] } of invalid) {
  test(`rejects ${name}`, () => {
    assert.deepEqual(checkProjects(sample(files)), [error, ...also])
  })
}
