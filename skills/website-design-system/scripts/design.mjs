#!/usr/bin/env node
// Get the design system of a public web page as files an agent can build with.
//
//   node design.mjs https://example.com [--out DIR] [--again]
//
// Sends the address, and nothing else, to StyleGrab (https://stylegrab.dev). It opens the page in a
// real browser, on a computer and a phone, light and dark, and measures what is visible. Node.js 18
// or newer, no packages, no account. With STYLEGRAB_API_KEY the page counts on that account.

import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const FREE = 'https://stylegrab.dev/api/public/style'
const ACCOUNT = 'https://api.stylegrab.dev/api/style'
const LIBRARY = 'https://raw.githubusercontent.com/masapasa/design-md-library/main/sites/'
const FILES = { design_md: 'DESIGN.md', css: 'variables.css', tailwind: 'tailwind.css', shadcn: 'shadcn.css', tokens: 'tokens.json' }

function stop(text) {
  console.error(text)
  process.exit(1)
}

function options(args) {
  const o = { url: '', out: '', again: false }
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--out' && args[i + 1]) o.out = args[++i]
    else if (args[i] === '--again') o.again = true
    else if (!args[i].startsWith('-') && !o.url) o.url = args[i]
    else stop(`I don't know "${args[i]}". Use: node design.mjs <address> [--out DIR] [--again]`)
  }
  if (!o.url) stop('Which page? Use: node design.mjs <address> [--out DIR] [--again]')
  return o
}

function address(text) {
  let u
  try {
    u = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(text) ? text : 'https://' + text)
  } catch {
    stop(`"${text}" isn't a web address.`)
  }
  if (!/^https?:$/.test(u.protocol)) stop('Only http and https addresses can be read.')
  if (/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[)|\.(local|internal|test)$/i.test(u.hostname))
    stop(`${u.hostname} is only reachable from this computer, so StyleGrab can't open it. Measure it with your own browser tool (see "Pages StyleGrab can't open" in SKILL.md).`)
  if (u.username || u.password) stop('The address contains a password. Take it out; only public pages can be read.')
  return u
}

const pause = ms => new Promise(r => setTimeout(r, ms))

async function measure(url, again) {
  const key = process.env.STYLEGRAB_API_KEY
  const headers = { 'content-type': 'application/json', 'user-agent': 'website-design-system-skill/1.0' }
  if (key) headers['x-api-key'] = key
  for (let attempt = 1; ; attempt++) {
    let answer, body
    try {
      answer = await fetch(key ? ACCOUNT : FREE, {
        method: 'POST', headers, body: JSON.stringify({ url, again }), signal: AbortSignal.timeout(100_000),
      })
      body = await answer.json()
    } catch (e) {
      return { error: { code: 'offline', message: `StyleGrab didn't answer (${e.name === 'TimeoutError' ? 'no answer in 100 seconds' : e.cause?.code || e.message}).` } }
    }
    if (answer.ok && body.files) return body
    const error = body.error || { code: String(answer.status), message: `StyleGrab answered ${answer.status}.` }
    if (error.code !== 'busy' || attempt === 3) return { error }
    await pause(20_000)
  }
}

// 123 well-known sites lie measured on GitHub. They help when today's free pages are used up.
async function fromLibrary(host) {
  const folder = LIBRARY + host.replace(/^www\./, '').replaceAll('.', '-') + '/'
  const files = {}
  for (const [id, name] of Object.entries(FILES)) {
    try {
      const r = await fetch(folder + name, { signal: AbortSignal.timeout(20_000) })
      if (!r.ok) return null
      files[id] = await r.text()
    } catch {
      return null
    }
  }
  return files
}

const o = options(process.argv.slice(2))
const page = address(o.url)
const host = page.hostname.replace(/^www\./, '')
const out = o.out || join('design', host.replaceAll('.', '-'))
if (existsSync(join(out, FILES.design_md)) && !o.again)
  stop(`${join(out, FILES.design_md)} is there already. Read it, or measure the page again with --again (replaces the files).`)

let got = await measure(page.href, o.again)
let note = ''
if (got.error) {
  const files = ['limit', 'day_limit', 'busy', 'offline', 'quota_exceeded', 'unavailable'].includes(got.error.code) ? await fromLibrary(host) : null
  if (!files) {
    const more = got.error.code === 'limit' || got.error.code === 'day_limit'
      ? '\nA free account at https://stylegrab.dev/ has 50 pages a month: make a key there and set STYLEGRAB_API_KEY.' : ''
    stop(`${got.error.message}${more}`)
  }
  note = `${got.error.message}\nThese files are from the public library instead; DESIGN.md says when the home page was measured.`
  got = { files }
}

mkdirSync(out, { recursive: true })
for (const [id, name] of Object.entries(FILES)) if (got.files[id]) writeFileSync(join(out, name), got.files[id])

if (note) console.log(note)
console.log(`${Object.values(FILES).map(n => join(out, n)).join('\n')}`)
const d = got.design
if (d) {
  const color = c => (c ? c.hex + (c.var ? ` (${c.var})` : '') : 'not found')
  console.log(`\n${d.name || host}, ${d.scheme} theme${d.other ? `, also ${d.other.scheme}` : ''}, measured on ${d.read_at.slice(0, 10)}`)
  for (const role of ['background', 'surface', 'text', 'muted', 'border', 'primary', 'link']) console.log(`  ${role.padEnd(11)}${color(d.colors[role])}`)
  for (const f of d.fonts.slice(0, 3)) console.log(`  font       ${f.family}${f.license ? `: ${f.license}` : ''}`)
  const weak = (d.contrast || []).filter(c => c.ok === false)
  if (weak.length) console.log(`  ${weak.length} color ${weak.length === 1 ? 'pair is' : 'pairs are'} too weak to read well; DESIGN.md names the fix`)
  if (got.reads_left !== undefined) console.log(`  ${got.reads_left} more new pages today without an account`)
}
console.log(`\nNow read ${join(out, FILES.design_md)} completely before you write any code.`)
