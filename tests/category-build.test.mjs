import { strict as assert } from 'node:assert'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'

const catalog = JSON.parse(readFileSync('catalog.json', 'utf8'))
async function checkCategory(framework, category) {
  const expected = catalog.filter(item => item.id.startsWith(category + '/')).map(item => item.component).sort()
  const input = fileURLToPath(import.meta.resolve('roco-icons/' + framework + '/dynamic/' + category))
  const { output } = await build({
    configFile: false,
    logLevel: 'error',
    build: {
      write: false,
      rolldownOptions: { input, external: [framework], preserveEntrySignatures: 'strict' }
    }
  })
  const chunks = output.filter(file => file.type === 'chunk')
  const lazy = chunks.filter(file => file.isDynamicEntry)
  assert.equal(lazy.length, 1, framework)
  const components = chunk => Object.keys(chunk.modules)
    .map(path => path.replaceAll('\\','/').match(/\/icons\/([^/]+)\.js$/)?.[1]).filter(Boolean).sort()
  assert.deepEqual(components(lazy[0]), expected, framework)
  for (const chunk of chunks) {
    if (chunk !== lazy[0]) assert.deepEqual(components(chunk), [], framework)
    assert(!chunk.code.includes('weather/'), framework)
  }
}
for (const framework of ['vue','react']) {
  for (const group of ['guluqiu','chroma','chroma-cards','hud','season','health','quests','interaction','social']) await checkCategory(framework, group)
}
console.log('Vue 和 React 抽查的九个分类入口均只生成一个图标分块')
