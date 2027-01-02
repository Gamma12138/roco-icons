import { buildDynamic } from './dynamic.mjs'
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
const catalog = JSON.parse(readFileSync('catalog.json','utf8'))
const out='dist/react/'
rmSync(out,{recursive:true,force:true})
mkdirSync(out+'icons',{recursive:true})
mkdirSync('dist/core',{recursive:true})
copyFileSync('src/core/runtime.js','dist/core/runtime.js')
copyFileSync('src/react/runtime.js',out+'runtime.js')
copyFileSync('src/react/dynamic.js',out+'create-dynamic.js')
const save=(path,lines)=>writeFileSync(out+path,lines.join('\n')+'\n')
const exportsList=[], types=[]
for(const {file,component,width,height,mono,defaultColor} of catalog){
  const svg=readFileSync(file,'utf8').trim()
  const body=svg.replace(/^<svg[^>]*>|<\/svg>$/g,'').trim()
  const path='icons/'+component+'.js'
  save(path,["import { icon } from '../runtime.js'",
    'export default /* @__PURE__ */ icon('+[component,width,height,mono ? defaultColor ?? "#fff" : null,body].map(x=>JSON.stringify(x)).join(',')+')'])
  exportsList.push("export {default as "+component+"} from './"+path+"'")
  types.push("export declare const "+component+": FC<IconProps>")
}
save('index.js',exportsList)
save('index.d.ts',["import type { FC, SVGAttributes } from 'react'",
 "export type IconProps = Omit<SVGAttributes<SVGSVGElement>,'color'> & {size?: number|string; color?: string; label?: string}",
 "export type IconName = "+catalog.map(x=>"'"+x.id+"'").join(' | '),...types])
buildDynamic('react', catalog)
