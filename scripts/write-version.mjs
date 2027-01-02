import { execSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'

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

const sha = hostSha || execSync('git rev-parse HEAD', { encoding: 'utf8' }).trim()

mkdirSync('public', { recursive: true })
writeFileSync('public/version.txt', `${sha}\n`)
