import { execSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'

function gitHead() {
  try {
    return execSync('git rev-parse HEAD', {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
  } catch {
    return ''
  }
}

const hostSha = [
  process.env.SOURCE_COMMIT,
  process.env.VERCEL_GIT_COMMIT_SHA,
  process.env.CF_PAGES_COMMIT_SHA,
  process.env.GITHUB_SHA,
  process.env.COMMIT_SHA,
  process.env.RAILWAY_GIT_COMMIT_SHA,
  process.env.RENDER_GIT_COMMIT,
]
  .map((value) => value?.trim())
  .find(Boolean)

const sha = hostSha || gitHead() || 'unknown'

mkdirSync('public', { recursive: true })
writeFileSync('public/version.txt', `${sha}\n`)
