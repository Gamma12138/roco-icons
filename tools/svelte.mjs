import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { compile } from 'svelte/compiler'
const catalog = JSON.parse(readFileSync('catalog.json','utf8'))
const out='dist/svelte/'
rmSync(out,{recursive:true,force:true})
mkdirSync('dist/core',{recursive:true})
copyFileSync('src/core/runtime.js','dist/core/runtime.js')
const types=[], imports=[]
for(const mode of ['client','server']){
  const directory=out+mode+'/'
  mkdirSync(directory,{recursive:true})
  for(const {id,file,component,width,height,mono,defaultColor} of catalog){
    const svg=readFileSync(file,'utf8').trim()
    const body=svg.replace(/^<svg[^>]*>|<\/svg>$/g,'').trim()
    const definitions={width,height,defaultColor:mono ? defaultColor ?? "#fff" : null,body}
    const source='<script>\nimport { renderIcon } from "../../core/runtime.js"\nlet { size, color, label, ...attrs } = $props()\nconst instance = $props.id()\nconst rendered = $derived(renderIcon({ ...'+JSON.stringify(definitions)+', size, color, label, attrs, instance }))\n</script>\n<svg {...rendered.attributes}>{@html rendered.body}</svg>\n'
    const compiled=compile(source,{generate:mode,filename:component+'.svelte',dev:false})
    writeFileSync(directory+component+'.js',compiled.js.code+'\n')
    if(mode==='client'){
      imports.push("export {default as "+component+"} from './"+component+".js'")
      types.push("export declare const "+component+": Component<IconProps>")
    }
  }
  writeFileSync(directory+'index.js',imports.join('\n')+'\n')
}
writeFileSync(out+'index.d.ts',["import type { Component } from 'svelte'",
 "import type { SVGAttributes } from 'svelte/elements'",
 "export type IconProps = Omit<SVGAttributes<SVGSVGElement>,'color'> & {size?: number|string; color?: string; label?: string}",
 ...types].join('\n')+'\n')
