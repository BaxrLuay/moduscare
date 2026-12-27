import { randomBytes } from 'node:crypto'
import { FORMS } from '@/lib/forms'
import { mailReady, sendMail } from '@/lib/sendMail'
import { MAX_FILES, MAX_UPLOAD_BYTES, MAX_UPLOAD_MB, TRAP_FIELD } from '@/lib/formLimits'

export const maxDuration = 30

const MAX_TEXT = 6000
const EMAIL = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+$/
const fail = (status, message) => Response.json({ ok: false, message }, { status })

// At most 10 sends per address every 10 minutes. Kept in memory, so each server
// instance counts on its own: enough to slow a simple bot, not a real attack.
const WINDOW = 10 * 60 * 1000
const LIMIT = 10
// Behind some hosts every visitor shows up as the server itself, so they share a bigger limit.
const SHARED_LIMIT = 60
const SHARED = /^(unknown|::1|(::ffff:)?127\..*)$/
const hits = new Map()
function tooMany(ip) {
  const now = Date.now()
  if (hits.size > 5000) hits.clear()
  const recent = (hits.get(ip) ?? []).filter(t => now - t < WINDOW)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > (SHARED.test(ip) ? SHARED_LIMIT : LIMIT)
}

// Check the first bytes, so a renamed program can't pass as a PDF.
const startsWith = (buf, hex) => buf.subarray(0, hex.length / 2).toString('hex') === hex
const LOOKS_LIKE = {
  pdf: b => b.subarray(0, 1024).includes('%PDF-'),
  doc: b => startsWith(b, 'd0cf11e0a1b11ae1'),
  docx: b => startsWith(b, '504b0304'),
  jpg: b => startsWith(b, 'ffd8ff'),
  jpeg: b => startsWith(b, 'ffd8ff'),
  png: b => startsWith(b, '89504e470d0a1a0a'),
}

async function readFiles(data, rule) {
  const files = data.getAll(rule.name).filter(f => typeof f !== 'string' && f.size > 0)
  if (files.length > MAX_FILES) return { error: `Please attach ${MAX_FILES} files or fewer.` }
  if (files.reduce((sum, f) => sum + f.size, 0) > MAX_UPLOAD_BYTES) {
    return { error: `Your files are too big to send. Please keep them under ${MAX_UPLOAD_MB} MB in total.` }
  }
  const attachments = []
  for (const file of files) {
    const ext = file.name.split('.').pop().toLowerCase()
    const content = Buffer.from(await file.arrayBuffer())
    if (!rule.types.includes(ext) || !LOOKS_LIKE[ext](content)) {
      return { error: `We can't open one of your files. Please use ${rule.types.filter(t => t !== 'jpeg').join(', ')}.` }
    }
    const base = file.name.slice(0, -ext.length - 1).replace(/[^\p{L}\p{N} _-]+/gu, '_').slice(0, 80) || 'file'
    attachments.push({ filename: `${base}.${ext}`, content })
  }
  return { attachments }
}

const oneLine = (s) => s.replace(/[\p{Cc}\p{Cf}]+/gu, ' ').trim().slice(0, 120)
const escapeHtml = (s) => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`)

function compose(sections, footer) {
  const text = sections.map(([heading, rows]) =>
    [heading && `== ${heading} ==`, ...rows.map(([label, value]) => `${label}: ${value}`)].filter(Boolean).join('\n')
  ).join('\n\n') + `\n\n--\n${footer}`

  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#0b262a;max-width:640px">${
    sections.map(([heading, rows]) =>
      `${heading ? `<h2 style="font-size:18px;margin:24px 0 8px">${escapeHtml(heading)}</h2>` : ''}<table style="border-collapse:collapse;width:100%">${
        rows.map(([label, value]) =>
          `<tr><th align="left" valign="top" style="width:180px;padding:7px 12px 7px 0;border-bottom:1px solid #d5e0df">${escapeHtml(label)}</th><td style="padding:7px 0;border-bottom:1px solid #d5e0df;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`
        ).join('')}</table>`
    ).join('')}<p style="color:#4a5f62;font-size:13px;margin-top:20px">${escapeHtml(footer)}</p></div>`

  return { text, html }
}

export async function POST(request, { params }) {
  const { form: name } = await params
  const form = Object.hasOwn(FORMS, name) ? FORMS[name] : null
  if (!form) return fail(404)

  // Only accept forms sent from this website.
  const origin = request.headers.get('origin')
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host) return fail(403)

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  if (tooMany(ip)) return fail(429, 'That was a lot of messages in a short time. Please wait 10 minutes and try again.')

  if (Number(request.headers.get('content-length')) > MAX_UPLOAD_BYTES + 256 * 1024) return fail(413)

  let data
  try { data = await request.formData() } catch { return fail(400) }
  if (data.get(TRAP_FIELD)) return fail(400)

  // Collect and check the answers.
  const fields = form.sections.flatMap(([, list]) => list)
  const values = {}
  for (const [field, label] of fields) {
    const value = data.getAll(field).filter(v => typeof v === 'string').map(v => v.trim()).filter(Boolean).join(', ')
    if (value.length > MAX_TEXT) return fail(400, `"${label}" is too long. Please shorten it.`)
    values[field] = value
  }
  for (const [field, label, required] of fields) {
    const needed = typeof required === 'function' ? required(values) : required
    if (needed && !values[field]) return fail(400, `Please fill in "${label}".`)
  }
  if (form.emails.some(f => values[f] && !EMAIL.test(values[f]))) {
    return fail(400, 'Please check the email address.')
  }

  const { attachments = [], error } = form.files ? await readFiles(data, form.files) : {}
  if (error) return fail(400, error)

  if (!mailReady()) {
    console.error('[forms] Not sent: SMTP_USER or SMTP_APP_PASSWORD is not set. See .env.example.')
    return fail(503)
  }

  const sections = form.sections
    .map(([heading, list]) => [heading, list.filter(([f]) => values[f]).map(([f, label, , format]) => [label, format ? format(values[f]) : values[f]])])
    .filter(([, rows]) => rows.length)
  const when = new Date().toLocaleString('en-AU', { timeZone: 'Australia/Melbourne', dateStyle: 'full', timeStyle: 'short' })
  const replyTo = form.replyTo(values)
  // The code keeps Gmail from folding separate messages into one conversation.
  const code = randomBytes(3).toString('hex').toUpperCase()

  try {
    await sendMail({
      to: form.to,
      replyTo: replyTo.address ? { name: oneLine(replyTo.name), address: replyTo.address } : undefined,
      subject: `${oneLine(form.subject(values))} [${code}]`,
      attachments,
      ...compose(sections, `Sent from the Modus Care website, ${when}.${replyTo.address ? ' Reply to this email to answer them.' : ''}`),
    })
  } catch (err) {
    // Never log the message itself: it can hold health information.
    console.error(`[forms] ${name} not sent:`, err.code ?? err.name, err.responseCode ?? '')
    return fail(502)
  }
  return Response.json({ ok: true })
}
