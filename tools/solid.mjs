import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { transform } from '@solidjs/compiler'
const catalog = JSON.parse(readFileSync('catalog.json','utf8'))
const out='dist/solid/'
rmSync(out,{recursive:true,force:true})
mkdirSync('dist/core',{recursive:true})
copyFileSync('src/core/runtime.js','dist/core/runtime.js')
const source=readFileSync('src/solid/runtime.jsx','utf8')
const exportsList=[], types=[]
for(const mode of ['client','server']){
  const directory=out+mode+'/'
  mkdirSync(directory,{recursive:true})
  const generated=transform(source,{
    filename:'runtime.jsx', generate:mode==='client'?'dom':'ssr', hydratable:true,
  })
  writeFileSync(directory+'runtime.js',generated.code+'\n')
  const save=(path,lines)=>writeFileSync(directory+path,lines.join('\n')+'\n')
  for(const {id,file,component,width,height,mono,defaultColor} of catalog){
    const svg=readFileSync(file,'utf8').trim()
    const body=svg.replace(/^<svg[^>]*>|<\/svg>$/g,'').trim()
    save(component+'.js',["import { icon } from './runtime.js'",
      'export default /* @__PURE__ */ icon('+[component,width,height,mono ? defaultColor ?? "#fff" : null,body].map(x=>JSON.stringify(x)).join(',')+')'])
    if(mode==='client'){
      exportsList.push("export {default as "+component+"} from './"+component+".js'")
      types.push("export declare const "+component+": Component<IconProps>")
    }
  }
  save('index.js',exportsList)
}
writeFileSync(out+'index.d.ts',["import type { Component } from 'solid-js'",
 "import type { JSX } from '@solidjs/web'",
 "export type IconProps = Omit<JSX.SvgSVGAttributes<SVGSVGElement>,'color'> & {size?: number|string; color?: string; label?: string}",
 ...types].join('\n')+'\n')
