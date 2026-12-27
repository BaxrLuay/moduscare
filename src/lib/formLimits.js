// Upload limits, shared by the browser and the server.
// Hosts such as Vercel reject requests over 4.5 MB, so files stop at 4 MB in total.
export const MAX_UPLOAD_MB = 4
export const MAX_UPLOAD_BYTES = MAX_UPLOAD_MB * 1024 * 1024
export const MAX_FILES = 5

// Hidden from people. Bots that fill in every box give themselves away.
export const TRAP_FIELD = 'leave-this-blank'
