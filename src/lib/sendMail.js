// Sends website emails. Server only. By default through Modus Care's own Google
// Workspace account. VentraIP blocks that, so there SMTP_HOST=localhost sends
// through the hosting's own mail server instead.
// Settings live in .env.local on this computer and in the host's environment
// variables once deployed. See .env.example.
import nodemailer from 'nodemailer'

export const mailReady = () => Boolean(process.env.SMTP_USER && process.env.SMTP_APP_PASSWORD)

const LOCAL = /^(localhost|127\.0\.0\.1|::1)$/

export async function sendMail(message) {
  const host = process.env.SMTP_HOST || 'smtp.gmail.com'
  const port = Number(process.env.SMTP_PORT || 465)
  const transport = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port === 587,
    // The host's certificate carries its public name, never "localhost". Skipping the
    // check is safe only here, because the connection never leaves the server.
    tls: LOCAL.test(host) ? { rejectUnauthorized: false } : undefined,
    auth: {
      user: process.env.SMTP_USER,
      // Google shows app passwords in groups of four; the spaces aren't part of it.
      pass: host === 'smtp.gmail.com' ? process.env.SMTP_APP_PASSWORD.replace(/\s/g, '') : process.env.SMTP_APP_PASSWORD,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
    // Message text comes from the public: never let it read files or fetch URLs.
    disableFileAccess: true,
    disableUrlAccess: true,
  })
  try {
    return await transport.sendMail({
      from: { name: 'Modus Care website', address: process.env.SMTP_USER },
      ...message,
    })
  } finally {
    transport.close()
  }
}
