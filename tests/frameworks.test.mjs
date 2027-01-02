import { strict as assert } from 'node:assert'
import { readFileSync, readdirSync } from 'node:fs'
import { createElement } from 'react'
import { renderToString as renderReact } from 'react-dom/server'
import { renderToString as renderSolid } from '@solidjs/web'
import { render as renderSvelte } from 'svelte/server'
import * as ReactIcons from '../dist/react/index.js'
import { RocoIcon as ReactDynamic } from '../dist/react/dynamic.js'
import * as SolidIcons from '../dist/solid/server/index.js'
import * as SvelteIcons from '../dist/svelte/server/index.js'

const entries = JSON.parse(readFileSync('catalog.json','utf8'))
const components = entries.map(item => item.component).sort()
const refs = html => [...html.matchAll(/(?:url\(#|href="#)([\w-]+)/g)].map(match => match[1])
const ids = html => [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1])
const rootTag = html => {
  const tag = html.match(/<svg\b[^>]*>/)?.[0]
  assert(tag, 'missing svg')
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(match => [match[1],match[2]]))
}
function verify(html, item, props, framework) {
  const attrs = rootTag(html)
  const {id,width,height,mono} = item
  assert.equal(attrs.viewBox,'0 0 '+width+' '+height,framework+':'+id)
  assert.equal(attrs.xmlns,'http://www.w3.org/2000/svg',framework+':'+id)
  assert.equal(attrs.height,String(props.size ?? height),framework+':'+id)
  const expectedWidth = (props.size ?? height) * width / height
  assert.ok(Math.abs(Number(attrs.width)-expectedWidth)<1e-9,framework+':'+id+':width')
  assert.equal(attrs.role,props.label ? 'img' : undefined,framework+':'+id)
  assert.equal(attrs['aria-label'],props.label,framework+':'+id)
  assert.equal(attrs['aria-hidden'],props.label ? undefined : 'true',framework+':'+id)
  assert.equal(attrs.color,mono ? (props.color ?? item.defaultColor ?? '#fff') : undefined,framework+':'+id)
  assert.equal(attrs.fill,mono ? 'currentColor' : undefined,framework+':'+id)
  for(const ref of refs(html)) assert(ids(html).includes(ref),framework+':'+id+':'+ref)
  return attrs
}

assert.deepEqual(Object.keys(ReactIcons).sort(),components)
assert.deepEqual(Object.keys(SolidIcons).sort(),components)
assert.deepEqual(Object.keys(SvelteIcons).sort(),components)
assert.deepEqual(readdirSync('dist/react/icons').sort(),components.map(name=>name+'.js'))
for(const item of entries){
  const {component,id,width,height,mono} = item
  const props = {size:32,color:'#3488cc',label:item.name}
  const react = renderReact(createElement(ReactIcons[component],props))
  const solid = renderSolid(() => SolidIcons[component](props))
  const svelte = renderSvelte(SvelteIcons[component],{props}).body
  verify(react,item,props,'react')
  verify(solid,item,props,'solid')
  verify(svelte,item,props,'svelte')
  if(mono){
    for(const [name,html] of [['react',renderReact(createElement(ReactIcons[component]))],['solid',renderSolid(() => SolidIcons[component]({}))],['svelte',renderSvelte(SvelteIcons[component],{props:{}}).body]]){
      verify(html,item,{},name)
    }
  }
  const svelteRenderedIds=ids(svelte)
  assert.equal(ids(react).length,svelteRenderedIds.length,id)
  for(const value of svelteRenderedIds) assert(!value.includes('undefined'),id)
}

const repeatedIcon = entries.find(item => item.id === 'handbook/shiny-nightmare-label')
const pair = renderReact(createElement('section',null,createElement(ReactIcons.HandbookShinyNightmareLabel,{size:24}),createElement(ReactIcons.HandbookShinyNightmareLabel,{size:24})))
assert.ok(ids(pair).length>0)
assert.equal(new Set(ids(pair)).size,ids(pair).length)
const solidPair = renderSolid(() => [SolidIcons.HandbookShinyNightmareLabel({size:24}),SolidIcons.HandbookShinyNightmareLabel({size:24})])
assert.ok(ids(solidPair).length>0)
assert.equal(new Set(ids(solidPair)).size,ids(solidPair).length)
verify(solidPair,repeatedIcon,{size:24},'solid')

for (const group of new Set(entries.map(item => item.id.split('/')[0]))) {
  const { RocoIcon } = await import('roco-icons/react/dynamic/' + group)
  const item = entries.find(item => item.id.startsWith(group + '/'))
  const props = {name:item.id, size:24}
  assert.equal(renderReact(createElement(RocoIcon, props)), renderReact(createElement(ReactDynamic, props)))
}

const placeholder = renderReact(createElement(ReactDynamic,{name:'types/grass',size:24}))
assert(placeholder.includes('height:24px') && placeholder.includes('width:23.57894736842105px'))
assert(!placeholder.includes('<svg'))
const unknown = renderReact(createElement(ReactDynamic,{name:'missing/icon',size:37}))
assert(unknown.includes('height:37px') && unknown.includes('width:37px'))
const fallback = renderReact(createElement(ReactDynamic,{name:'missing/icon',fallback:createElement('em',null,'暂无图标')}))
assert(fallback.includes('<em>暂无图标</em>'))
for(const file of ['dist/react/icons/TypeGrass.js','dist/solid/client/TypeGrass.js','dist/svelte/client/TypeGrass.js']){
  const source=readFileSync(file,'utf8')
  assert(!source.includes('loaders.js'),file)
  assert(!source.includes('dynamic.js'),file)
}
console.log(entries.length+' 张图标，React、Solid、Svelte 的静态导出、属性、实例引用和服务端渲染均通过校验')
