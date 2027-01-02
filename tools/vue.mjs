import { buildDynamic } from './dynamic.mjs'
import { mkdirSync, readFileSync, writeFileSync, copyFileSync, readdirSync, unlinkSync } from 'node:fs'
const catalog = JSON.parse(readFileSync('catalog.json','utf8'))
const out='dist/vue/'
mkdirSync('dist/core',{recursive:true})
copyFileSync('src/core/runtime.js','dist/core/runtime.js')
mkdirSync(out+'icons',{recursive:true})
const modules = new Set(catalog.map(item=>item.component+'.js'))
for(const file of readdirSync(out+'icons')){
  if (/^[A-Z][A-Za-z0-9]+\.js$/.test(file) && !modules.has(file)) unlinkSync(out+'icons/'+file)
}
const save=(path,lines)=>writeFileSync(out+path,lines.join('\n')+'\n')
copyFileSync('src/vue/runtime.js',out+'runtime.js')
copyFileSync('src/vue/dynamic.js',out+'create-dynamic.js')
const exportsList=[], types=[]
for(const {file,component,width,height,mono,defaultColor} of catalog){
  const svg=readFileSync(file,'utf8').trim()
  const body=svg.replace(/^<svg[^>]*>|<\/svg>$/g,'').trim()
  const path='icons/'+component+'.js'
  save(path,["import { icon } from '../runtime.js'",
    'export default /* @__PURE__ */ icon('+[component,width,height,mono ? defaultColor ?? "#fff" : null,body].map(x=>JSON.stringify(x)).join(',')+')'])
  exportsList.push("export {default as "+component+"} from './"+path+"'")
  types.push("export declare const "+component+": DefineComponent<IconProps>")
}
save('index.js',exportsList)
save('index.d.ts',["import type {DefineComponent, SVGAttributes} from 'vue'",
 "export type IconProps = Omit<SVGAttributes,'color'> & {size?: number|string; color?: string; label?: string}",
 "export type IconName = "+catalog.map(x=>"'"+x.id+"'").join(' | '),...types])
buildDynamic('vue', catalog)
