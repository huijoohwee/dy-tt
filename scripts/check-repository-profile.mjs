import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { validateRepositoryProfile } from '../node_modules/agentic-os/src/governance.mjs'

const readJson = async path => JSON.parse(await readFile(path, 'utf8'))
const profile = validateRepositoryProfile(await readJson('.agentic-os.json'))
const manifest = await readJson('package.json')
const lock = await readJson('package-lock.json')
const pin = manifest.devDependencies['agentic-os']
assert.equal(profile.repository, 'github.com/huijoohwee/dy-tt')
assert.deepEqual(profile.requiredChecks, ['Integration Gate'])
const url = new URL(pin)
assert.equal(url.origin, 'https://codeload.github.com')
const parts = url.pathname.split('/')
assert.deepEqual(parts.slice(1, 5), ['huijoohwee', 'agentic-os', 'tar.gz', parts[4]])
assert.equal(parts.length, 5)
assert.match(parts[4], /^[a-f0-9]{40}$/)
assert.equal(lock.packages[''].devDependencies['agentic-os'], pin)
assert.equal(lock.packages['node_modules/agentic-os'].resolved, pin)
assert.match(lock.packages['node_modules/agentic-os'].integrity, /^sha512-[A-Za-z0-9+/]{86}==$/)
