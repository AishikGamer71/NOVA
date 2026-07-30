#!/usr/bin/env node
// bundle-electron-main.mjs — bundles electron/main.ts and electron/preload.ts
// into self-contained js files in dist/ so the packaged app doesn't need
// node_modules/ or tsx at runtime.
//
// Output:
//   dist/electron-main.mjs    (MJS bundle — entry point for packaged app)
//   dist/electron-preload.js (CJS bundle — loaded via BrowserWindow preload)
//
// `electron` and `node-pty` are external (provided by the runtime / staged
// separately via stage-native-deps).
import { build } from 'esbuild'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { mkdirSync } from 'node:fs'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '..')
const distDir = resolve(root, 'dist')
mkdirSync(distDir, { recursive: true })

const mainEntry = resolve(root, 'electron/main.ts')
const mainOut = resolve(distDir, 'electron-main.mjs')
const preloadEntry = resolve(root, 'electron/preload.ts')
const preloadOut = resolve(distDir, 'electron-preload.js')

const jarvisDeps = ["@electron-toolkit/preload","@electron-toolkit/utils","@google-cloud/local-auth","@google/genai","@gsap/react","@huggingface/inference","@monaco-editor/react","@notionhq/client","@nut-tree-fork/nut-js","@react-three/drei","@react-three/fiber","@tavily/core","@xenova/transformers","@xterm/addon-fit","@xterm/xterm","axios","bcryptjs","cheerio","clipboardy","electron-store","electron-updater","face-api.js","framer-motion","glob","googleapis","groq-sdk","gsap","ignore","immer","leaflet","loudness","lucide-react","mammoth","node-pty","node-window-manager","pdf-parse","prismjs","puppeteer","puppeteer-extra","puppeteer-extra-plugin-stealth","qrcode.react","react-icons","react-leaflet","react-markdown","react-router-dom","react-tooltip","react-virtuoso","reactflow","recharts","remark-gfm","screenshot-desktop","systeminformation","tesseract.js","three","untun","vectordb","xterm","xterm-addon-fit","zustand"]
const external = ['electron', 'fs', 'node:fs', 'path', 'node:path', 'node:url', 'url', 'os', 'child_process', 'crypto', 'events', ...jarvisDeps]
// Production bundles bake packaged=true so unpackaged `electron .` still
// behaves like a packaged build. Dev bundles (`--dev`) leave the env alone
// so HERMES_DESKTOP_DEV_SERVER / source-tree resolution keep working.
const isDev = process.argv.includes('--dev')
const define = isDev
  ? {}
  : { 'process.env.HERMES_DESKTOP_IS_PACKAGED': JSON.stringify(true) }

// Bundle main.ts → dist/electron-main.mjs
await build({
  entryPoints: [mainEntry],
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node20',
  outfile: mainOut,
  external,
  banner: {
    js: "import { createRequire as _createRequire } from 'module'; const require = _createRequire(import.meta.url);",
  },
  define,
  logLevel: 'info',
})
console.log(`bundled ${mainOut}${isDev ? ' (dev)' : ''}`)

// Bundle preload.ts → dist/electron-preload.js
await build({
  entryPoints: [preloadEntry],
  bundle: true,
  platform: 'node',
  format: 'cjs',
  target: 'node20',
  outfile: preloadOut,
  external,
  define,
  logLevel: 'info',
})
console.log(`bundled ${preloadOut}${isDev ? ' (dev)' : ''}`)
