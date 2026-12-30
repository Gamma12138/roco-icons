import { strict as assert } from 'node:assert'
import { readFileSync, readdirSync } from 'node:fs'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import * as icons from 'roco-icons/vue'
import { RocoIcon } from 'roco-icons/vue/dynamic'
import loaders from '../dist/vue/loaders.js'

const entries = JSON.parse(readFileSync('catalog.json','utf8'))
const targets = entries.map(x => x.file).sort()
const files = readdirSync('icons',{recursive:true}).filter(x=>x.endsWith('.svg')).map(x=>'icons/'+x.replaceAll('\\','/')).sort()
assert.deepEqual(targets,files)
assert.deepEqual(Object.keys(icons).sort(),entries.map(i=>i.component).sort())
assert.deepEqual(Object.keys(loaders).sort(),entries.map(i=>i.id).sort())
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
  if(mono)assert((await render(icons[component],{})).includes('color="#fff"'),id)
  assert.equal(names.length,ids(direct).length,id)
  for(const ref of refs(direct))assert(ids(direct).includes(ref),id)
}
const pair = entries.filter(i=>i.id.startsWith('guluqiu/')&&ids(readFileSync(i.file,'utf8')).length).slice(0,2)
const repeated = await renderToString(createSSRApp({render:()=>h('section',[...pair,...pair].map(i=>h(icons[i.component])))}))
assert(ids(repeated).length>0)
assert.equal(new Set(ids(repeated)).size,ids(repeated).length)
console.log(entries.length+' 张图标，文件、索引、按需导入、动态加载及实例引用均通过校验')
