// Builds the site and puts everything cPanel needs in ./cpanel-package.
// Run on Linux (GitHub Actions does this): the image tools are built per system.
import { execSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const out = 'cpanel-package'
const site = path.join(out, 'site')
const copy = (from, to) => fs.cpSync(from, to, { recursive: true, dereference: true })

execSync('npx next build', { stdio: 'inherit', env: { ...process.env, CPANEL_BUILD: '1' } })

fs.rmSync(out, { recursive: true, force: true })
copy('.next/standalone', site)
copy('.next/static', path.join(site, '.next/static'))
copy('public', path.join(site, 'public'))
copy('hosting/app.js', path.join(out, 'app.js'))
copy('hosting/package.json', path.join(out, 'package.json'))
copy('hosting/cpanel.yml', path.join(out, '.cpanel.yml'))
copy('hosting/gitignore', path.join(out, '.gitignore'))

// The live branch is public, so settings files must never end up in it.
const secrets = fs.readdirSync(out, { recursive: true })
  .filter(f => path.basename(f).startsWith('.env') && !f.includes('node_modules'))
if (secrets.length) {
  fs.rmSync(out, { recursive: true, force: true })
  throw new Error(`Stopped: settings files in the package: ${secrets.join(', ')}`)
}
console.log(`Ready: ${out}`)
