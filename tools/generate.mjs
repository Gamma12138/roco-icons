import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname } from 'node:path'
import { pinyin } from 'pinyin-pro'

const read = path => readFileSync(path, 'utf8').replaceAll('\r','').trim()
const check = process.argv.includes('--check')
function emit(file, content) {
  if (check) {
    if (readFileSync(file, 'utf8').replaceAll('\r','') !== content) throw Error('需要重新生成 '+file)
    return
  }
  mkdirSync(dirname(file),{recursive:true})
  writeFileSync(file,content)
}
const records = JSON.parse(read('src/catalog/icons.json'))
const palette = JSON.parse(read('src/shared/palette.json'))
const flowerColors = JSON.parse(read('src/shared/flower-colors.json'))
const flowerTemplate = read('src/shared/flowers.tpl')
const offsets = JSON.parse(read('src/shared/offsets.json'))
const plate = read('src/shared/bloodline-base.tpl')
const inner = xml => xml.replace(/^<svg[^>]*>|<\/svg>$/g,'').trim()
const cap = word => word[0].toUpperCase() + word.slice(1)
const prefixes = {quests:'quest','chroma-cards':'chroma-card',types:'type',bloodlines:'bloodline', 'bloodline-labels':'bloodline-label',
 stats:'stat',partners:'partner',flowers:'flower',symbols:'symbol',skills:'skill',commands:'command',marks:'mark'}
function expandTemplate(source) {
  return source.replace(/\{\{([\w/-]+)\}\}/g, (_,part) => {
    const content=inner(read((part.startsWith('art/')?'src/':'src/shared/')+part+'.svg'))
    return part.startsWith('types/') ? content.replaceAll('fill="#f5eee3"','') : content
  })
}

function flowerBody(key) {
  const {bud, petals} = flowerColors[key]
  return flowerTemplate.replaceAll('{{bud}}', bud).replace('{{petals}}', petals).replace('{{symbol}}', '{{types/'+key+'}}')
}

function taggedFlowers() {
  const combinations = {
    mingding: Object.keys(flowerColors),
    yitai: ['water', 'cute', 'martial', 'grass', 'wing']
  }
  const flowers = {}
  for (const [tag, keys] of Object.entries(combinations)) {
    const label = 'flowers/'+tag+'-label'
    const [name, width, height] = records[label]
    const badge = '<g transform="translate(0 15) scale('+54/width+' '+28/height+')">{{art/'+label+'}}</g>'
    for (const key of keys) {
      const id = 'flowers/'+tag+'-'+key
      if (Object.hasOwn(records,id) || Object.hasOwn(flowers,id)) throw Error('重复花种 '+id)
      const title = records['flowers/'+key][0].replace('花种', name.replace('角标',''))
      const body = '<g transform="translate(8 0)">\n  '+flowerBody(key)+'\n  </g>\n  '+badge
      flowers[id] = [title, 108, 100, false, body]
    }
  }
  return flowers
}

function buildChromaCards({colors, pairs, particles}) {
  const template = read('src/shared/chroma-regular.tpl')
  const patterns = Object.entries(particles).map(([key, name]) => ({
    key, name, pattern: read('src/art/chroma/'+key+'-pattern.tpl')
  }))
  const cards = {}
  for (const [top, bottoms] of Object.entries(pairs)) {
    const [topName, topColor] = colors[top]
    for (const bottom of bottoms) {
      const [bottomName, bottomColor] = colors[bottom]
      for (const {key, name, pattern} of patterns) {
        const id = 'chroma-cards/'+top+'-'+bottom+'-'+key
        if (Object.hasOwn(cards,id) || Object.hasOwn(records,id)) throw Error('重复色卡 '+id)
        const body = template.replace('{{bottom}}',bottomColor).replace('{{top}}',topColor).replace('{{pattern}}',pattern)
        cards[id] = [topName+bottomName+'·'+name, 280, 154, false, body]
      }
    }
  }
  return cards
}

const cards = buildChromaCards(JSON.parse(read('src/catalog/chroma-cards.json')))
const list = []
for (const [id, [name,width,height,mono,template,defaultColor]] of Object.entries({...records, ...taggedFlowers(), ...cards})) {
  if (!/^[a-z][a-z0-9-]*\/[a-z0-9-]+$/.test(id)) throw Error(id)
  if (defaultColor && (!mono || !/^#[a-f0-9]{6}$/.test(defaultColor))) throw Error(id)
  const [group,key] = id.split('/')
  const file = 'icons/'+id+'.svg'
  const component = (prefixes[group]??group).split('-').concat(key.split('-')).map(cap).join('')
  let svg
  if (palette[key] && ['types','bloodlines','bloodline-labels'].includes(group)) {
    const vars = {
      width, height, cx: width / 2, cy: height / 2, radius: Math.min(width, height) / 2 - .3,
      base: palette[key], symbol: inner(read('src/shared/types/'+key+'.svg')),
      offset: offsets[key][Number(group==='bloodlines')]
    }
    svg = read('src/shared/'+group+'.tpl').replace('{{plate}}',plate).replace(/\{\{(\w+)\}\}/g, (_,n)=>vars[n])
  } else {
    const src = 'src/art/'+id
    if (existsSync(src+'.svg')) svg = read(src+'.svg')
    else {
      let source = template
      if (group === 'flowers' && flowerColors[key]) source = flowerBody(key)
      const body = expandTemplate(source ?? read(src+'.tpl'))
      svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'"'+(mono?' color="'+(defaultColor ?? '#fff')+'" fill="currentColor"':'')+'>\n  '+body+'\n</svg>'
    }
  }
  if (/\{\{|undefined|<image\b|<script\b|<foreignObject/i.test(svg)) throw Error(id)
  const prefix = id.replace('/','-')+'-'
  svg = svg.replace(/\bid="([^"]+)"/g,(_,s)=>'id="'+prefix+s+'"').replace(/(url\(#|href="#)([\w.-]+)/g,(_,p,s)=>p+prefix+s)
  emit(file,svg+'\n')
  list.push({id,name,component,file,width,height,mono,defaultColor,pinyin:pinyin(name,{toneType:'none',separator:''}).replace(/[^a-z0-9]/gi,'')})
}
for(const prop of ['id','component','file']) if(new Set(list.map(x=>x[prop].toLowerCase())).size!==list.length) throw Error(prop)
emit('catalog.json','[\n'+list.map(x=>'  '+JSON.stringify(x)).join(',\n')+'\n]\n')
console.log('图标数量',list.length)
