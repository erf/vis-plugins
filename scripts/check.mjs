#!/usr/bin/env node
// Checks the entries in plugins.js and themes.js:
// - the fields are valid and the names unique
// - the repo can be cloned the way vis-plug does it
// - the file vis loads exists in the repo
// - GitHub repos have not moved to a new owner
// - theme screenshots load as images
// - code that may be worth a human look (warnings only)
// - repos of new entries are at least minAgeDays old (only with --base)
//
// It clones the repos into a temporary folder but never runs their code.
//
// usage: node scripts/check.mjs [--base <git ref>] [name...]
//   --base <ref>  only check entries added or changed since <ref>, e.g. for a PR,
//                 and check the age of repos not listed at <ref>
//   name...       only check the entries with these names

import { execFile } from 'node:child_process'
import { appendFile, mkdtemp, readdir, readFile, rm, stat } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join, relative } from 'node:path'
import { promisify } from 'node:util'
import vm from 'node:vm'

const exec = promisify(execFile)
const root = join(dirname(new URL(import.meta.url).pathname), '..')

const lists = {
	plugins: {
		required: ['name', 'repo', 'desc'],
		optional: ['file', 'home', 'tags'],
	},
	themes: {
		required: ['name', 'repo', 'file', 'image'],
		optional: ['home', 'tags'],
	},
}

// patterns that are not wrong in themselves, but worth reading the code around
const suspicious = [
	[/\b(curl|wget|nc|ncat|socat)\s/, 'runs a network tool'],
	[/\/dev\/(tcp|udp)\//, 'opens a raw network connection'],
	[/\bbase64\b/, 'uses base64'],
	[/(?<![\w.:])(loadstring|load)\s*\(/, 'runs code from a string'],
	[/(\\x[0-9a-fA-F]{2}){8,}|(\\\d{2,3}){8,}/, 'has a long escaped byte string'],
	[/[A-Za-z0-9+/=]{200,}/, 'has a long encoded-looking string'],
	[/\.ssh\/|id_rsa|id_ed25519|\.gnupg|\.aws\/|\.netrc/, 'touches credentials'],
	[/\b(bashrc|zshrc|crontab|authorized_keys)\b|\.profile\b/, 'touches shell startup files or cron'],
	[/\bsudo\b/, 'uses sudo'],
]
// new repos must be this old before they are listed, to keep out spam and
// plugins that have not had any real use yet
const minAgeDays = 30

const githubRepo = /^https:\/\/github\.com\/([^/]+\/[^/]+?)(\.git)?\/?$/

const codeFile =/\.(lua|sh|c|h|py|pl|awk)$|(^|\/)Makefile$/
// tests are not loaded by vis
const testFile = /(^|\/)(tests?|spec)\/|_test\.lua$|(^|\/)test\.lua$/

const gitEnv = {
	...process.env,
	GIT_TERMINAL_PROMPT: '0',
	GIT_SSH_COMMAND: 'ssh -o BatchMode=yes -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o ConnectTimeout=20',
}

function parseList(src, name) {
	return vm.runInNewContext(`${src}\n;${name}`, {}, { timeout: 1000 })
}

async function readList(name, ref) {
	if (!ref) return parseList(await readFile(join(root, `${name}.js`), 'utf8'), name)
	const { stdout } = await exec('git', ['-C', root, 'show', `${ref}:${name}.js`])
	return parseList(stdout, name)
}

function validate(listName, entries, report) {
	const { required, optional } = lists[listName]
	const seen = new Set()
	for (const e of entries) {
		const r = report(listName, e)
		for (const key of required) {
			if (typeof e[key] !== 'string' || !e[key].trim()) r.error(`missing "${key}"`)
		}
		for (const key of Object.keys(e)) {
			if (!required.includes(key) && !optional.includes(key)) r.error(`unknown field "${key}"`)
		}
		if (seen.has(e.name)) r.error('duplicate name')
		seen.add(e.name)
		if (e.repo && !/^(https|ssh):\/\//.test(e.repo)) r.error('repo must be an https:// or ssh:// URL')
		if (e.tags !== undefined) {
			if (!Array.isArray(e.tags) || e.tags.some((t) => typeof t !== 'string' || !/^[a-z0-9:+._-]+$/.test(t))) {
				r.error('tags must be lowercase strings without spaces')
			}
		}
	}
}

async function git(args, timeout = 120_000) {
	return exec('git', ['-c', 'core.hooksPath=/dev/null', ...args], { env: gitEnv, timeout })
}

function firstLine(err) {
	const text = `${err.stderr || ''}`.trim() || err.message
	// GitHub asks for a login instead of saying a repo does not exist
	if (text.includes('could not read Username')) return 'repo not found (or private)'
	return text.split('\n').filter((l) => !l.startsWith('Warning: Permanently added')).join(' ').slice(0, 200)
}

// clone each repo once, shallow like vis-plug, falling back to a full clone
const clones = new Map()
let workdir
function clone(url) {
	if (!clones.has(url)) {
		clones.set(url, (async () => {
			const dir = join(workdir, String(clones.size))
			try {
				await git(['clone', '--quiet', '--depth', '1', '--no-recurse-submodules', url, dir])
				return { dir }
			} catch {
				await rm(dir, { recursive: true, force: true })
				try {
					await git(['clone', '--quiet', '--no-recurse-submodules', url, dir])
					return { dir }
				} catch (err) {
					return { error: firstLine(err) }
				}
			}
		})())
	}
	return clones.get(url)
}

async function exists(path) {
	try {
		return (await stat(path)).isFile()
	} catch {
		return false
	}
}

// the file vis loads, as vis-plug requires it
async function entryFile(listName, e, dir) {
	const candidates = listName === 'themes'
		? [`${e.file}.lua`]
		: e.file ? [`${e.file}.lua`, `${e.file}/init.lua`] : ['init.lua']
	for (const c of candidates) {
		if (await exists(join(dir, c))) return c
	}
	return null
}

async function* walk(dir) {
	for (const d of await readdir(dir, { withFileTypes: true })) {
		if (d.name === '.git') continue
		const path = join(dir, d.name)
		if (d.isDirectory()) yield* walk(path)
		else if (d.isFile()) yield path
	}
}

async function scan(dir, base, r) {
	const hits = new Map()
	for await (const path of walk(dir)) {
		const rel = relative(base, path)
		if (!codeFile.test(rel) || testFile.test(rel) || (await stat(path)).size > 1_000_000) continue
		const lines = (await readFile(path, 'utf8')).split('\n')
		lines.forEach((line, i) => {
			for (const [pattern, why] of suspicious) {
				if (!pattern.test(line)) continue
				const n = (hits.get(why) || 0) + 1
				hits.set(why, n)
				if (n <= 3) r.warn(`${why}: ${rel}:${i + 1}: ${line.trim().slice(0, 120)}`)
			}
		})
	}
}

// GitHub redirects a moved repo, but the old name can be taken over later
async function checkMoved(url, r) {
	const m = url.match(githubRepo)
	if (!m) return
	const res = await fetch(`https://github.com/${m[1]}`, { method: 'HEAD', redirect: 'manual' })
	const to = res.headers.get('location')
	if (res.status === 301 && to) {
		const moved = to.replace(/^https:\/\/github\.com\//, '')
		if (moved.toLowerCase() !== m[1].toLowerCase()) r.error(`repo moved to https://github.com/${moved}`)
	}
}

// when a repo was created: GitHub knows, elsewhere use the first commit, whose
// date can be backdated. Once per repo, since themes can share one
const created = new Map()
function repoCreated(url, dir) {
	if (!created.has(url)) {
		created.set(url, (async () => {
			const m = url.match(githubRepo)
			if (m) {
				const headers = { accept: 'application/vnd.github+json' }
				if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`
				try {
					const res = await fetch(`https://api.github.com/repos/${m[1]}`, { headers, signal: AbortSignal.timeout(30_000) })
					if (res.ok) return new Date((await res.json()).created_at)
				} catch {
					// fall back to the first commit
				}
			}
			// the clone is shallow; fails harmlessly if it is already complete
			await git(['-C', dir, 'fetch', '--quiet', '--unshallow']).catch(() => {})
			const { stdout } = await git(['-C', dir, 'log', '--reverse', '--format=%cI'])
			const first = stdout.split('\n')[0]
			return first ? new Date(first) : null
		})().catch(() => null))
	}
	return created.get(url)
}

async function checkAge(url, dir, r) {
	const date = await repoCreated(url, dir)
	if (!date || isNaN(date)) return r.warn('could not tell how old the repo is')
	const days = Math.floor((Date.now() - date) / 86_400_000)
	if (days < minAgeDays) {
		r.error(`repo was created ${date.toISOString().slice(0, 10)}, ${days} days ago; ` +
			`new entries must be at least ${minAgeDays} days old`)
	}
}

// fetch, retrying network errors and server errors that are often transient
async function get(url, tries = 3) {
	for (let i = 1; ; i++) {
		try {
			const res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(30_000) })
			await res.body?.cancel()
			if (res.status < 500 && res.status !== 429 || i === tries) return res
		} catch (err) {
			if (i === tries) throw err
		}
		await new Promise((resolve) => setTimeout(resolve, 2000 * i))
	}
}

async function checkUrl(url, what, r, { image = false, required = true } = {}) {
	const fail = required ? r.error : r.warn
	try {
		const res = await get(url)
		const type = res.headers.get('content-type') || ''
		if (!res.ok) fail(`${what} returns ${res.status}: ${url}`)
		else if (image && !type.startsWith('image/')) fail(`${what} is not an image (${type}): ${url}`)
	} catch (err) {
		fail(`${what} does not load (${err.cause?.code || err.message}): ${url}`)
	}
}

async function check(listName, e, r, isNew) {
	const c = await clone(e.repo)
	if (c.error) return r.error(`cannot clone ${e.repo}: ${c.error}`)
	if (isNew) await checkAge(e.repo, c.dir, r)
	const file = await entryFile(listName, e, c.dir)
	if (!file) {
		r.error(listName === 'themes' ? `theme file ${e.file}.lua not found` : `${e.file || 'init'}.lua not found`)
	} else {
		await scan(join(c.dir, dirname(file)), c.dir, r)
	}
	await checkMoved(e.repo, r)
	if (e.image) await checkUrl(e.image, 'image', r, { image: true })
	// homepages are often rate limited, so only warn
	if (e.home) await checkUrl(e.home, 'home', r, { required: false })
}

async function pool(items, size, fn) {
	const queue = [...items]
	await Promise.all(Array.from({ length: size }, async () => {
		while (queue.length) await fn(queue.shift())
	}))
}

async function main() {
	const args = process.argv.slice(2)
	let base
	const names = []
	for (let i = 0; i < args.length; i++) {
		if (args[i] === '--base') base = args[++i]
		else names.push(args[i])
	}

	const results = []
	const report = (list, e) => {
		const r = { list, name: e.name ?? '(no name)', errors: [], warnings: [] }
		r.error = (msg) => r.errors.push(msg)
		r.warn = (msg) => r.warnings.push(msg)
		results.push(r)
		return r
	}

	const todo = []
	for (const listName of Object.keys(lists)) {
		const entries = await readList(listName)
		const validation = []
		validate(listName, entries, (list, e) => {
			const r = report(list, e)
			validation.push(r)
			return r
		})

		let selected = entries
		// repos at base, to tell new entries from changed ones
		let oldRepos = null
		if (base) {
			let old = []
			try {
				old = await readList(listName, base)
			} catch {
				// the list is new at this ref, check everything
			}
			const before = new Set(old.map((e) => JSON.stringify(e)))
			selected = entries.filter((e) => !before.has(JSON.stringify(e)))
			oldRepos = new Set(old.map((e) => e.repo))
		}
		if (names.length) selected = selected.filter((e) => names.includes(e.name))
		for (const e of selected) {
			const isNew = oldRepos !== null && !oldRepos.has(e.repo)
			todo.push({ listName, e, r: validation[entries.indexOf(e)], isNew })
		}
	}

	workdir = await mkdtemp(join(tmpdir(), 'vis-plugins-check-'))
	try {
		await pool(todo, 8, async ({ listName, e, r, isNew }) => {
			try {
				await check(listName, e, r, isNew)
			} catch (err) {
				r.error(`check failed: ${err.message}`)
			}
		})
	} finally {
		await rm(workdir, { recursive: true, force: true })
	}

	const problems = results.filter((r) => r.errors.length || r.warnings.length)
	const errors = results.reduce((n, r) => n + r.errors.length, 0)
	const warnings = results.reduce((n, r) => n + r.warnings.length, 0)
	const ci = process.env.GITHUB_ACTIONS === 'true'

	for (const r of problems) {
		console.log(`\n${r.list}/${r.name}`)
		for (const m of r.errors) {
			console.log(`  error: ${m}`)
			if (ci) console.log(`::error title=${r.name}::${m}`)
		}
		for (const m of r.warnings) {
			console.log(`  warning: ${m}`)
			if (ci) console.log(`::warning title=${r.name}::${m}`)
		}
	}
	const summary = `Checked ${todo.length} entries: ${errors} errors, ${warnings} warnings`
	console.log(`\n${summary}`)

	if (process.env.GITHUB_STEP_SUMMARY) {
		const lines = [`### ${summary}`, '']
		for (const r of problems) {
			lines.push(`**${r.list}/${r.name}**`, '')
			for (const m of r.errors) lines.push(`- ❌ ${m}`)
			for (const m of r.warnings) lines.push(`- ⚠️ ${m}`)
			lines.push('')
		}
		await appendFile(process.env.GITHUB_STEP_SUMMARY, lines.join('\n'))
	}

	process.exitCode = errors ? 1 : 0
}

main()
