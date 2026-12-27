import { MAX_FILES, MAX_UPLOAD_BYTES, MAX_UPLOAD_MB } from './formLimits'

// Every website form submits through here, to src/app/api/forms/[form]/route.js,
// which checks it and emails the team. Resolves only when the email was accepted.
// Otherwise it throws; `userMessage` is set when there is something the visitor
// can fix.
export async function submitForm(formName, data) {
  const files = [...data.values()].filter(v => v instanceof File && v.size > 0)
  if (files.length > MAX_FILES) throw problem(`Please attach ${MAX_FILES} files or fewer.`)
  if (files.reduce((sum, f) => sum + f.size, 0) > MAX_UPLOAD_BYTES) throw problem(TOO_BIG)

  const res = await fetch(`/api/forms/${formName}`, { method: 'POST', body: data })
  if (res.ok) return
  if (res.status === 413) throw problem(TOO_BIG)
  const body = await res.json().catch(() => ({}))
  throw problem(body.message)
}

const TOO_BIG = `Your files are too big to send. Please keep them under ${MAX_UPLOAD_MB} MB in total, or send the form without them.`

function problem(userMessage) {
  return Object.assign(new Error(userMessage || 'Form not sent'), { userMessage })
}
