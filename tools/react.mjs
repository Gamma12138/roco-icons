import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
const catalog = JSON.parse(readFileSync('catalog.json','utf8'))
const out='dist/react/'
rmSync(out,{recursive:true,force:true})
mkdirSync(out+'icons',{recursive:true})
mkdirSync('dist/core',{recursive:true})
copyFileSync('src/core/runtime.js','dist/core/runtime.js')
for(const name of ['runtime','dynamic']) copyFileSync('src/react/'+name+'.js',out+name+'.js')
const save=(path,lines)=>writeFileSync(out+path,lines.join('\n')+'\n')
const exportsList=[], types=[], imports=[], sizes=[]
for(const {id,file,component,width,height,mono} of catalog){
  const svg=readFileSync(file,'utf8').trim()
  const body=svg.replace(/^<svg[^>]*>|<\/svg>$/g,'').trim()
  const path='icons/'+component+'.js'
  save(path,["import { icon } from '../runtime.js'",
    'export default /* @__PURE__ */ icon('+[component,width,height,mono,body].map(x=>JSON.stringify(x)).join(',')+')'])
  exportsList.push("export {default as "+component+"} from './"+path+"'")
  types.push("export declare const "+component+": FC<IconProps>")
  imports.push("  '"+id+"':()=>import('./"+path+"')")
  sizes.push("  '"+id+"': ["+width+","+height+"]")
}
save('index.js',exportsList)
save('loaders.js',['export default {',imports.join(',\n'),'}'])
save('sizes.js',['export default {',sizes.join(',\n'),'}'])
save('index.d.ts',["import type { FC, SVGAttributes } from 'react'",
 "export type IconProps = Omit<SVGAttributes<SVGSVGElement>,'color'> & {size?: number|string; color?: string; label?: string}",
 "export type IconName = "+catalog.map(x=>"'"+x.id+"'").join(' | '),...types])
save('dynamic.d.ts',["import type { ReactNode } from 'react'",
 "import type {IconProps, IconName} from './index.js'",
 "export interface RocoIconProps extends Omit<IconProps,'children'> { name: IconName; fallback?: ReactNode }",
 "export declare function RocoIcon(props: RocoIconProps): ReactNode"])
