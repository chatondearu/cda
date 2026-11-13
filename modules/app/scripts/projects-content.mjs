/**
 * Rules for `content/projects`, checked on the source files (PRD-85 F2, F3, F4, F12).
 *
 * The frontmatter reader accepts a small YAML subset and rejects everything else
 * (comments, block scalars, anchors...), so nothing can hide in a teaser entry
 * behind a construct this check does not understand.
 */

export const LOCALES = ['fr', 'en']

/** Closed list: a teaser may hold nothing else. */
export const TEASER_FIELDS = ['slug', 'locale', 'order', 'ref', 'title', 'visibility']

const PUBLIC_REQUIRED = [...TEASER_FIELDS, 'tagline', 'status', 'stack']
const PUBLIC_OPTIONAL = ['lead', 'role', 'started', 'license', 'image', 'links', 'related']
const LINK_KEYS = ['site', 'repo', 'docs']
const STATUSES = ['active', 'beta']
const BODY_PARTS = 4

function parseScalar(raw) {
  const value = raw.trim()
  if (/^"(?:[^"\\]|\\.)*"$/.test(value))
    return JSON.parse(value)
  if (/^'(?:[^']|'')*'$/.test(value))
    return value.slice(1, -1).replaceAll('\'\'', '\'')
  if (value === 'true' || value === 'false')
    return value === 'true'
  if (/^-?\d+$/.test(value))
    return Number(value)
  if (value === '' || value === 'null' || value === '~' || /^["'>|&*!{}[\]%@`#-]/.test(value) || /\s#|:\s|:$/.test(value))
    throw new Error(`unsupported value \`${value}\``)
  return value
}

function parseValue(raw) {
  const value = raw.trim()
  if (!value.startsWith('['))
    return parseScalar(value)
  if (!value.endsWith(']'))
    throw new Error(`unsupported value \`${value}\``)
  const inner = value.slice(1, -1).trim()
  return inner === '' ? [] : inner.split(',').map(parseScalar)
}

function setKey(target, key, value) {
  if (Object.hasOwn(target, key))
    throw new Error(`duplicate key \`${key}\``)
  target[key] = value
}

export function parseEntry(source) {
  const match = source.replaceAll('\r\n', '\n').match(/^---\n([\s\S]*?)\n---(?:\n([\s\S]*))?$/)
  if (!match)
    throw new Error('missing frontmatter block')

  const data = {}
  let parent = null
  for (const line of match[1].split('\n')) {
    if (line.trim() === '')
      continue

    const top = line.match(/^([a-z]+):(?=\s|$)(.*)$/i)
    if (top) {
      const [, key, rest] = top
      parent = rest.trim() === '' ? key : null
      setKey(data, key, parent ? null : parseValue(rest))
      continue
    }

    const item = parent && line.match(/^ {2}- (.*)$/)
    if (item && (data[parent] === null || Array.isArray(data[parent]))) {
      data[parent] ??= []
      data[parent].push(parseScalar(item[1]))
      continue
    }

    const nested = parent && line.match(/^ {2}([a-z]+):( .*)$/i)
    if (nested && !Array.isArray(data[parent])) {
      data[parent] ??= {}
      setKey(data[parent], nested[1], parseScalar(nested[2]))
      continue
    }

    throw new Error(`unsupported frontmatter line \`${line.trim()}\``)
  }

  return { data, body: (match[2] ?? '').trim() }
}

const isText = value => typeof value === 'string' && value.trim() !== ''
const isTextList = value => Array.isArray(value) && value.length > 0 && value.every(isText)

function checkBody(body) {
  const parts = []
  for (const line of body.split('\n')) {
    if (line.startsWith('### '))
      parts.push('')
    else if (/^#{1,6} /.test(line) || (parts.length === 0 && line.trim() !== ''))
      return `the body must be ${BODY_PARTS} parts, each under a \`###\` heading`
    else if (parts.length > 0)
      parts[parts.length - 1] += line.trim()
  }
  if (parts.length !== BODY_PARTS || parts.includes(''))
    return `the body must be ${BODY_PARTS} parts, each under a \`###\` heading`
  return null
}

function checkPublic({ data, body }) {
  const errors = []
  const allowed = [...PUBLIC_REQUIRED, ...PUBLIC_OPTIONAL]

  for (const key of Object.keys(data).filter(key => !allowed.includes(key)))
    errors.push(`unknown field \`${key}\``)
  for (const key of PUBLIC_REQUIRED.filter(key => data[key] === undefined))
    errors.push(`missing field \`${key}\``)

  for (const key of ['tagline', 'role', 'started', 'license'].filter(key => data[key] !== undefined)) {
    if (!isText(data[key]))
      errors.push(`\`${key}\` must be a text`)
  }
  if (data.status !== undefined && !STATUSES.includes(data.status))
    errors.push(`\`status\` must be one of ${STATUSES.join(', ')}`)
  if (data.stack !== undefined && !isTextList(data.stack))
    errors.push('`stack` must be a non-empty list of texts')
  if (data.related !== undefined && !isTextList(data.related))
    errors.push('`related` must be a non-empty list of slugs')
  if (data.lead !== undefined && typeof data.lead !== 'boolean')
    errors.push('`lead` must be true or false')
  // Images are stored in the repository, never loaded from a third party (N5).
  if (data.image !== undefined && !(isText(data.image) && /^\/(?!\/)/.test(data.image)))
    errors.push('`image` must be a path inside the site')
  if (data.links !== undefined) {
    const links = Object.entries(data.links ?? {})
    if (Array.isArray(data.links) || links.length === 0 || links.some(([key, url]) => !LINK_KEYS.includes(key) || !/^https:\/\/\S+$/.test(url)))
      errors.push(`\`links\` must map ${LINK_KEYS.join(', ')} to https URLs`)
  }

  const bodyError = checkBody(body)
  if (bodyError)
    errors.push(bodyError)
  return errors
}

function checkTeaser({ data, body }) {
  const errors = []
  for (const key of Object.keys(data).filter(key => !TEASER_FIELDS.includes(key)))
    errors.push(`a teaser cannot hold the field \`${key}\``)
  for (const key of TEASER_FIELDS.filter(key => data[key] === undefined))
    errors.push(`missing field \`${key}\``)
  if (body !== '')
    errors.push('a teaser cannot have a body')
  return errors
}

/**
 * @param {{ path: string, source: string }[]} files every file under `content/projects`, path relative to it
 * @returns {string[]} one message per broken rule
 */
export function checkProjects(files) {
  const errors = []
  const entries = []

  for (const { path, source } of files) {
    const fail = message => errors.push(`${path}: ${message}`)
    const location = path.match(/^([^/]+)\/([a-z0-9-]+)\.md$/)
    if (!location || !LOCALES.includes(location[1])) {
      fail(`only ${LOCALES.map(locale => `${locale}/<slug>.md`).join(' and ')} are allowed`)
      continue
    }

    let entry
    try {
      entry = parseEntry(source)
    }
    catch (error) {
      fail(error.message)
      continue
    }

    const [, locale, slug] = location
    const { data } = entry
    entries.push({ ...entry, path, locale, slug })

    if (data.slug !== slug)
      fail('`slug` must match the file name')
    if (data.locale !== locale)
      fail('`locale` must match the folder')
    if (!Number.isInteger(data.order))
      fail('`order` must be an integer')
    for (const key of ['ref', 'title']) {
      if (!isText(data[key]))
        fail(`\`${key}\` must be a text`)
    }

    if (data.visibility === 'public')
      checkPublic(entry).forEach(fail)
    else if (data.visibility === 'teaser')
      checkTeaser(entry).forEach(fail)
    else
      fail('`visibility` must be public or teaser')
  }

  for (const locale of LOCALES) {
    const own = entries.filter(entry => entry.locale === locale)

    const leads = own.filter(({ data }) => data.visibility === 'public' && data.lead === true)
    if (leads.length !== 1)
      errors.push(`${locale}: exactly one public entry must be the lead, found ${leads.length}`)

    const orders = own.map(({ data }) => data.order)
    for (const order of new Set(orders.filter((order, index) => orders.indexOf(order) !== index)))
      errors.push(`${locale}: \`order\` ${order} is used twice`)

    for (const { path, slug, data } of own) {
      for (const target of Array.isArray(data.related) ? data.related : []) {
        const found = own.find(entry => entry.slug === target)
        if (target === slug || found?.data.visibility !== 'public')
          errors.push(`${path}: \`related\` must name other public projects, not \`${target}\``)
      }

      for (const other of LOCALES.filter(other => other !== locale)) {
        const twin = entries.find(entry => entry.locale === other && entry.slug === slug)
        if (!twin)
          errors.push(`${path}: no \`${other}\` entry for this slug`)
        // Reported once per pair.
        else if (locale === LOCALES[0] && twin.data.visibility !== data.visibility)
          errors.push(`${path}: \`visibility\` differs from the \`${other}\` entry`)
      }
    }
  }

  return errors
}
