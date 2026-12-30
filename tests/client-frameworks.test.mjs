import { strict as assert } from 'node:assert'
import { readFileSync } from 'node:fs'
import { Window } from 'happy-dom'
import React, { act } from 'react'

const window = new Window({url:'http://localhost/'})
for(const key of ['window','document','navigator','HTMLElement','SVGElement','Element','Node','Text','Comment','DocumentFragment','HTMLTemplateElement','SVGSVGElement','Event','MouseEvent','MutationObserver','customElements','getComputedStyle','requestAnimationFrame','cancelAnimationFrame']){
  Object.defineProperty(globalThis,key,{value:key==='window'?window:key==='document'?window.document:key==='navigator'?window.navigator:key==='getComputedStyle'?window.getComputedStyle.bind(window):key==='requestAnimationFrame'?callback=>setTimeout(()=>callback(Date.now()),0):key==='cancelAnimationFrame'?id=>clearTimeout(id):window[key],configurable:true,writable:true})
}
globalThis.IS_REACT_ACT_ENVIRONMENT=true
const entries = JSON.parse(readFileSync('catalog.json','utf8'))
const byId = Object.fromEntries(entries.map(item=>[item.id,item]))
const ids = html => [...html.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1])
const refs = html => [...html.matchAll(/(?:url\(#|href="#)([\w-]+)/g)].map(match=>match[1])
const tick = () => new Promise(resolve=>setTimeout(resolve,0))

const { createRoot } = await import('react-dom/client')
const { RocoIcon } = await import('../dist/react/dynamic.js')
const { default: loaders } = await import('../dist/react/loaders.js')
const dynamicTarget = document.createElement('div')
document.body.append(dynamicTarget)
const dynamicRoot = createRoot(dynamicTarget)
const renderDynamic = props => act(async()=>{dynamicRoot.render(React.createElement(RocoIcon,props));await tick()})

const first='types/water', second='types/electric'
const originalFirst=loaders[first]
let releaseFirst
loaders[first]=()=>new Promise(resolve=>{releaseFirst=()=>resolve(originalFirst())})
await renderDynamic({name:first,size:24})
assert.equal(dynamicTarget.querySelectorAll('svg').length,0)
const placeholder=dynamicTarget.querySelector('span')
assert.ok(placeholder)
assert.equal(placeholder.getAttribute('aria-hidden'),'true')
assert.equal(placeholder.style.height,'24px')
const firstBox=byId[first]
assert.ok(Math.abs(parseFloat(placeholder.style.width)-24*firstBox.width/firstBox.height)<1e-5)
await renderDynamic({name:second,size:24,label:byId[second].name})
assert.equal(dynamicTarget.querySelector('svg').getAttribute('viewBox'),'0 0 '+byId[second].width+' '+byId[second].height)
assert.equal(dynamicTarget.querySelector('svg').getAttribute('aria-label'),byId[second].name)
await act(async()=>{releaseFirst();await tick()})
assert.equal(dynamicTarget.querySelector('svg').getAttribute('viewBox'),'0 0 '+byId[second].width+' '+byId[second].height)
loaders[first]=originalFirst
await renderDynamic({name:first,size:24})
assert.equal(dynamicTarget.querySelector('svg').getAttribute('viewBox'),'0 0 '+byId[first].width+' '+byId[first].height)

const broken='types/ice', recovery='types/fire'
const originalBroken=loaders[broken]
loaders[broken]=async()=>{throw Error('load failed')}
await renderDynamic({name:broken,size:24,fallback:React.createElement('em',null,'加载失败')})
assert.equal(dynamicTarget.querySelector('em')?.textContent,'加载失败')
assert.equal(dynamicTarget.querySelectorAll('svg').length,0)
loaders[broken]=originalBroken
await renderDynamic({name:recovery,size:24})
assert.equal(dynamicTarget.querySelector('svg').getAttribute('viewBox'),'0 0 '+byId[recovery].width+' '+byId[recovery].height)
await renderDynamic({name:broken,size:24,fallback:React.createElement('em',null,'加载失败')})
assert.equal(dynamicTarget.querySelector('svg').getAttribute('viewBox'),'0 0 '+byId[broken].width+' '+byId[broken].height)
await renderDynamic({name:'missing/icon',size:37})
assert.equal(dynamicTarget.querySelector('span').style.width,'37px')
assert.equal(dynamicTarget.querySelector('span').style.height,'37px')
const { RocoIcon: Chroma } = await import('roco-icons/react/dynamic/chroma')
const showChroma = name => act(async () => {
  dynamicRoot.render(React.createElement(Chroma, {name, label:name, color:'#357ea8', fallback:'暂无图标'}))
})
await showChroma('chroma/s5-card')
for (let i=0; i<100 && !dynamicTarget.querySelector('svg'); i++) await act(tick)
assert.equal(dynamicTarget.querySelector('svg')?.getAttribute('aria-label'), 'chroma/s5-card')
await showChroma('chroma/heart-particle')
assert.equal(dynamicTarget.querySelector('svg')?.getAttribute('color'), '#357ea8')
await showChroma('types/grass')
assert.equal(dynamicTarget.textContent, '暂无图标')
await act(async()=>{dynamicRoot.unmount()})
dynamicTarget.remove()

const { proxy } = await import('svelte/internal/client')
const svelte = await import('svelte')
const SvelteIcons = await import('../dist/svelte/client/index.js')
const svelteTarget = document.createElement('div')
document.body.append(svelteTarget)
const svelteProps=proxy({size:32,color:'#3488cc',label:'草系',class:'custom-icon'})
const svelteInstance=svelte.mount(SvelteIcons.TypeGrass,{target:svelteTarget,props:svelteProps})
let svelteSvg=svelteTarget.querySelector('svg')
assert.equal(svelteSvg.getAttribute('height'),'32')
assert.equal(svelteSvg.getAttribute('class'),'custom-icon')
assert.equal(svelteSvg.getAttribute('role'),'img')
assert.equal(svelteSvg.getAttribute('aria-label'),'草系')
assert(!svelteSvg.hasAttribute('color'))
svelteProps.size=48
svelteProps.color='#123456'
svelteProps.label='草系图标'
svelte.flushSync()
assert.equal(svelteSvg.getAttribute('height'),'48')
assert.equal(svelteSvg.getAttribute('aria-label'),'草系图标')
svelte.unmount(svelteInstance)
svelteTarget.remove()

const svelteTargets=[0,1].map(()=>{const element=document.createElement('div');document.body.append(element);return element})
const svelteInstances=svelteTargets.map(target=>svelte.mount(SvelteIcons.HandbookShinyNightmareLabel,{target,props:{size:24}}))
const sveltePair=svelteTargets.map(target=>target.innerHTML).join('')
assert.ok(ids(sveltePair).length>0)
assert.equal(new Set(ids(sveltePair)).size,ids(sveltePair).length)
for(const ref of refs(sveltePair)) assert(ids(sveltePair).includes(ref))
svelteInstances.forEach((instance,index)=>{svelte.unmount(instance);svelteTargets[index].remove()})

const { createSignal, flush } = await import('solid-js')
const { render } = await import('@solidjs/web')
const SolidIcons = await import('../dist/solid/client/index.js')
const solidTarget = document.createElement('div')
document.body.append(solidTarget)
const [solidSize,setSolidSize]=createSignal(32)
const [solidColor,setSolidColor]=createSignal('#3488cc')
const [solidLabel,setSolidLabel]=createSignal('草系')
const solidProps={get size(){return solidSize()},get color(){return solidColor()},get label(){return solidLabel()},class:'custom-icon'}
const dispose=render(()=>SolidIcons.TypeGrass(solidProps),solidTarget)
let solidSvg=solidTarget.querySelector('svg')
assert.equal(solidSvg.getAttribute('height'),'32')
assert.equal(solidSvg.getAttribute('class'),'custom-icon')
assert.equal(solidSvg.getAttribute('role'),'img')
assert.equal(solidSvg.getAttribute('aria-label'),'草系')
assert(!solidSvg.hasAttribute('color'))
setSolidSize(48)
setSolidColor('#123456')
setSolidLabel('草系图标')
flush()
assert.equal(solidSvg.getAttribute('height'),'48')
assert.equal(solidSvg.getAttribute('aria-label'),'草系图标')
dispose()
solidTarget.remove()

const solidTargets=[0,1].map(()=>{const element=document.createElement('div');document.body.append(element);return element})
const solidDisposes=solidTargets.map(target=>render(()=>SolidIcons.HandbookShinyNightmareLabel({size:24}),target))
const solidPair=solidTargets.map(target=>target.innerHTML).join('')
assert.ok(ids(solidPair).length>0)
assert.equal(new Set(ids(solidPair)).size,ids(solidPair).length)
for(const ref of refs(solidPair)) assert(ids(solidPair).includes(ref))
solidDisposes.forEach((dispose,index)=>{dispose();solidTargets[index].remove()})

console.log('React 动态加载、竞态、失败重试，以及 Svelte、Solid 客户端渲染、响应式更新和实例引用隔离均通过校验')
