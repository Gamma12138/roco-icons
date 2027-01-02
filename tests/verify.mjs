import { strict as assert } from 'node:assert'
import { readFileSync, readdirSync } from 'node:fs'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import * as icons from 'roco-icons/vue'
import { RocoIcon } from 'roco-icons/vue/dynamic'
import loaders from '../dist/vue/loaders.js'

const entries = JSON.parse(readFileSync('catalog.json','utf8'))
const byId = new Map(entries.map(entry => [entry.id, entry]))
for (const season of ['s1','s2','s3','s4','s5','s6']) {
  const id = 'season/'+season
  assert.equal(byId.get(id)?.mono,false,id)
  const template = readFileSync('src/art/'+id+'.tpl','utf8')
  if (season === 's1') {
    assert.match(template, /<path id="pages"/)
    assert.match(template, /<use href="#pages"/)
  } else {
    assert.match(template, /\{\{hud\/book\}\}/)
  }
}
const heart = byId.get('health/heart')
for (const id of ['health/heart','health/heart-half','health/heart-empty']) {
  const entry = byId.get(id)
  assert.deepEqual([entry.width,entry.height,entry.mono],[heart.width,heart.height,false])
  assert.match(readFileSync('src/art/'+id+'.tpl','utf8'), /\{\{hud\/health-heart\}\}/)
  assert.doesNotMatch(readFileSync(entry.file,'utf8'), /<(?:animate|set)\b/)
}
for (const [name,w,h,mono] of [
  ['collect',95,97,true], ['collect-shaded',95,97,true],
  ['collect-dark',55,55,false], ['collect-map',52,52,false],
  ['harvestable',54,54,false], ['harvest',34,31,false]
]) {
  const entry = byId.get('interaction/'+name)
  assert.deepEqual([entry.width,entry.height,entry.mono],[w,h,mono],name)
}
const targets = entries.map(x => x.file).sort()
const files = readdirSync('icons',{recursive:true}).filter(x=>x.endsWith('.svg')).map(x=>'icons/'+x.replaceAll('\\','/')).sort()
assert.deepEqual(targets,files)
assert.deepEqual(Object.keys(icons).sort(),entries.map(i=>i.component).sort())
assert.deepEqual(Object.keys(loaders).sort(),entries.map(i=>i.id).sort())
const flowerTypes = entries.filter(i=>i.id.startsWith('types/')).map(i=>i.id.split('/')[1])
for (const [tag, types, size] of [
  ['mingding', flowerTypes, [54,28]],
  ['yitai', ['water','cute','martial','grass','wing'], [77,40]]
]) {
  const prefix = 'flowers/'+tag+'-'
  const tagged = entries.filter(i=>i.id.startsWith(prefix))
  assert.deepEqual(tagged.map(i=>i.id).sort(), ['label',...types].map(key=>prefix+key).sort())
  for (const {id,file,width,height,mono} of tagged) {
    const label = id === prefix+'label'
    assert.deepEqual([width,height],label ? size : [108,100],id)
    assert.equal(mono,false,id)
    const xml = readFileSync(file,'utf8')
    assert(!xml.includes('<text') && xml.includes('-ribbon"'),id)
    assert.doesNotMatch(xml,/<(?:animate|set\b|style\b)|animation\s*:/i,id)
    assert.equal(xml.includes('-flower-bud"'),!label,id)
  }
}
const cards = entries.filter(item => item.id.startsWith('chroma-cards/'))
const pollution = entries.find(item => item.id === 'chroma/pollution-card')
assert(pollution && !pollution.mono)
const pollutionSvg = readFileSync(pollution.file,'utf8')
assert(pollutionSvg.includes('-wave" fill="#772478"'))
assert(pollutionSvg.includes('-base" fill="#cd4579"'))
assert.equal(pollutionSvg.match(/<circle /g)?.length,7)
const patterns = ['sparkle','heart','diamond','hollow-star']
const palettes = new Map()
for (const {id,file,width,height,mono} of cards) {
  const particle = patterns.find(key => id.endsWith('-'+key))
  assert(particle,id)
  const palette = id.slice('chroma-cards/'.length, -particle.length-1)
  const xml = readFileSync(file,'utf8')
  const base = xml.match(/-base" fill="(#[a-f0-9]{6})"/)?.[1]
  const wave = xml.match(/-wave" fill="(#[a-f0-9]{6})"/)?.[1]
  assert(base && wave && base !== wave,id)
  assert.deepEqual([width,height,mono],[280,154,false])
  if (!palettes.has(palette)) palettes.set(palette,{base,wave,particles:[]})
  const row = palettes.get(palette)
  assert.equal(row.base,base,id)
  assert.equal(row.wave,wave,id)
  row.particles.push(particle)
}
assert.equal(palettes.size,39)
assert.equal(new Set([...palettes.values()].map(row=>row.wave+row.base)).size,39)
for (const row of palettes.values()) assert.deepEqual(row.particles.sort(),[...patterns].sort())
assert.equal(palettes.get('blue-green').wave,'#3c32cf')
assert.equal(palettes.get('blue-green').base,'#83d256')
assert(!palettes.has('green-blue'))
assert(!palettes.has('light-green-orange'))

const lookup = new Set()
const refs = s => [...s.matchAll(/(?:url\(#|href="#)([\w-]+)/g)].map(m=>m[1])
const ids = s => [...s.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])
const render = (component,props)=>renderToString(createSSRApp({render:()=>h(component,props)}))
const missing = await render(RocoIcon,{name:'missing',size:37})
assert(missing.includes('height:37px'))
const retryKey = entries[0].id
const originalLoader = loaders[retryKey]
loaders[retryKey] = async () => { throw Error('load failed') }
const failed = await renderToString(createSSRApp({render:()=>h(RocoIcon,{name:retryKey},{fallback:()=>h('span','加载失败')})}))
loaders[retryKey] = originalLoader
assert(failed.includes('加载失败'))
assert((await render(RocoIcon,{name:retryKey})).includes('<svg'))
const categoryIcons = new Map()
for (const group of new Set(entries.map(item => item.id.split('/')[0]))) {
  const { RocoIcon } = await import('roco-icons/vue/dynamic/' + group)
  categoryIcons.set(group, RocoIcon)
  const other = entries.find(item => !item.id.startsWith(group + '/'))
  assert((await render(RocoIcon, {name:other.id, size:37})).includes('height:37px'))
}
for (const item of entries) {
  const {id, component, file, width, height, mono} = item
  assert.equal(file,'icons/'+id+'.svg')
  const xml=readFileSync(file,'utf8')
  assert(!/(?:<image|<script|<foreignObject|data:image|[A-Za-z]:\\|(?:href|src)="(?!#)|\son\w+=|\{\{)/i.test(xml),id)
  assert(xml.includes('viewBox="0 0 '+width+' '+height+'"'),id)
  assert(xml.includes('width="'+width+'" height="'+height+'"'),id)
  assert(/<(?:path|circle|ellipse|rect)\b/.test(xml),id)
  if(id.startsWith('types/')){
    const plate=xml.match(/<circle\b[^>]*>/)?.[0]
    assert(plate,id)
    const value=key=>Number(plate.match(new RegExp('\\b'+key+'="([^"]+)"'))?.[1])
    assert.equal(value('cx'),width/2,id)
    assert.equal(value('cy'),height/2,id)
    assert(value('r')>0&&value('r')<=Math.min(width,height)/2,id)
  }
  const names=ids(xml)
  for(const name of names){
    assert(!lookup.has(name),name)
    lookup.add(name)
  }
  for(const ref of refs(xml)) assert(names.includes(ref),id+':'+ref)
  const props = {size:32,color:'#3488cc',label:item.name}
  const direct = await render(icons[component],props)
  const dynamic = await render(RocoIcon,{...props,name:id})
  const normalize = s=>s.replace(/v-(?:\d+-)+/g,'instance-')
  assert.equal(normalize(direct),normalize(dynamic),id)
  const category = await render(categoryIcons.get(id.split('/')[0]), {...props,name:id})
  assert.equal(normalize(direct),normalize(category),id)
  for(const ref of refs(dynamic))assert(ids(dynamic).includes(ref),id)
  assert(direct.includes('height="32"'),id)
  assert.equal(direct.includes('color="#3488cc"'),mono,id)
  if(mono)assert((await render(icons[component],{})).includes('color="'+(item.defaultColor ?? '#fff')+'"'),id)
  assert.equal(names.length,ids(direct).length,id)
  for(const ref of refs(direct))assert(ids(direct).includes(ref),id)
}
const pair = entries.filter(i=>i.id.startsWith('guluqiu/')&&ids(readFileSync(i.file,'utf8')).length).slice(0,2)
const repeated = await renderToString(createSSRApp({render:()=>h('section',[...pair,...pair].map(i=>h(icons[i.component])))}))
assert(ids(repeated).length>0)
assert.equal(new Set(ids(repeated)).size,ids(repeated).length)
console.log(entries.length+' 张图标，文件、索引、按需导入、动态加载及实例引用均通过校验')
