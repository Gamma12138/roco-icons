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
for(const name of ['runtime','dynamic']) copyFileSync('src/vue/'+name+'.js',out+name+'.js')
const exportsList=[], types=[], imports=[]
for(const {id,file,component,width,height,mono} of catalog){
  const svg=readFileSync(file,'utf8').trim()
  const body=svg.replace(/^<svg[^>]*>|<\/svg>$/g,'').trim()
  const path='icons/'+component+'.js'
  save(path,["import { icon } from '../runtime.js'",
    'export default /* @__PURE__ */ icon('+[component,width,height,mono,body].map(x=>JSON.stringify(x)).join(',')+')'])
  exportsList.push("export {default as "+component+"} from './"+path+"'")
  types.push("export declare const "+component+": DefineComponent<IconProps>")
  imports.push("  '"+id+"':()=>import('./"+path+"')")
}
save('index.js',exportsList)
save('loaders.js',['export default {',imports.join(',\n'),'}'])
save('index.d.ts',["import type {DefineComponent, SVGAttributes} from 'vue'",
 "export type IconProps = Omit<SVGAttributes,'color'> & {size?: number|string; color?: string; label?: string}",
 "export type IconName = "+catalog.map(x=>"'"+x.id+"'").join(' | '),...types])
save('dynamic.d.ts',["import type {DefineComponent} from 'vue'",
 "import type {IconProps, IconName} from './index.js'",
 "export declare const RocoIcon: DefineComponent<IconProps & {name: IconName}>"])
