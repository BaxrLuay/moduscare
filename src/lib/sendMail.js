// Sends website emails through Modus Care's own Google Workspace account, so
// form details don't pass through another company. Server only.
// Settings live in .env.local on this computer and in the host's environment
// variables once deployed. See .env.example.
import nodemailer from 'nodemailer'

export const mailReady = () => Boolean(process.env.SMTP_USER && process.env.SMTP_APP_PASSWORD)

export async function sendMail(message) {
  const port = Number(process.env.SMTP_PORT || 465)
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port,
    secure: port === 465,
    requireTLS: port === 587,
    // Google shows app passwords in groups of four; the spaces aren't part of it.
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_APP_PASSWORD.replace(/\s/g, '') },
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
