<script setup lang="ts">
import { computed, ref, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { RocoIcon } from 'roco-icons/vue/dynamic'
import type { IconName } from 'roco-icons/vue'
import {
  Search, X, Heart, Sun, Moon, LayoutGrid, Leaf, Dna, Tag, Flower2,
  Sparkles, BookOpen, MapPin, Orbit, CircleDot, PawPrint, Zap, Activity,
  Sword, Shield, HeartPulse, WandSparkles, CloudSun, Compass, SlidersHorizontal,
  Star, RotateCcw, Copy, Download, Check, Menu,
  Palette, Layers, Grid2X2, Grid3X3, SwatchBook, PanelsTopLeft, CalendarDays, HeartCrack, ScrollText, Hand, MessagesSquare
} from '@lucide/vue'
import catalog from '../catalog.json'
import logo from './logo.svg'

type Entry = typeof catalog[number]
const isTaggedFlower = (i: Entry) => /^flowers\/(mingding|yitai)-/.test(i.id) && !i.id.endsWith('-label')
const sections = [
  ['精灵图鉴', [
    ['types','精灵属性',Leaf],['bloodlines','血脉',Dna],['bloodline-labels','血脉标签',Tag],
    ['stats','六维属性',Activity],['profile','精灵资料',PawPrint],['partners','搭档标记',HeartPulse],
    ['flowers','花种',Flower2],['handbook','图鉴按钮',BookOpen],['marks','特殊标记',Star]
  ]],
  ['收集与探索',[
    ['guluqiu','咕噜球',CircleDot],['chroma','炫彩',Sparkles],['chroma-cards','常规色卡',Palette],
    ['map','地图导航',MapPin],
    ['management','精灵管理',SlidersHorizontal]
  ]],
  ['世界与交互', [
    ['hud','主界面功能',PanelsTopLeft],['season','赛季入口',CalendarDays],['health','生命值',HeartCrack],
    ['quests','任务标记',ScrollText],['interaction','世界交互',Hand],['social','社交互动',MessagesSquare]
  ]],
  ['战斗',[
    ['symbols','属性符号',Orbit],['enhance','属性强化',Zap],['resist','属性抗性',Shield],
    ['energy','发光属性',WandSparkles],['battle','战斗属性',Sword],['skills','技能分类',Layers],
    ['commands','战斗指令',Compass],['weather','天气与场地',CloudSun],['status','战斗状态',SwatchBook]
  ]]
] as const
const groups = sections.flatMap(section=>[...section[1]])
const groupName = (id:string) => groups.find(([key])=>key===id.split('/')[0])?.[1]
const front=['types/grass','types/fire','types/water','types/light','types/electric','types/ice',
'types/dragon','types/poison','types/earth','types/bug','types/wing','types/cute',
'types/ghost','types/dark','types/normal','types/martial','types/mechanical','types/illusion']
const order = ['types','bloodlines','guluqiu','marks','chroma','chroma-cards','flowers','hud','season','health','quests','interaction','social','energy','map','weather','status','commands','skills','handbook','bloodline-labels','management','profile','stats','partners','symbols','enhance','resist','battle']
const groupOf=(item:Entry)=>item.id.split('/')[0]
const rank = (item:Entry)=>order.indexOf(groupOf(item))*100+front.indexOf(item.id)
const all = [...catalog].sort((a,b)=>rank(a)-rank(b))
const counts=Object.fromEntries(order.map(g=>[g,all.filter(i=>groupOf(i)===g).length]))
const saved=ref<string[]>(JSON.parse(localStorage.getItem('saved')||'[]'))
const dark=ref(localStorage.getItem('theme')==='dark')
const query=ref(''), group=ref('all'), input=ref<HTMLInputElement>(), grid=ref<HTMLElement>()
const dense=ref(false), mobileNav=ref(false), mobileDetail=ref(false)
const current=ref(all[0])
const title=computed(()=> group.value==='all'?'全部图标':group.value==='saved'?'我的收藏':groupName(group.value))
const normalize = (s:string)=>s.toLowerCase().replace(/[-_\s./·]/g,'')
const shinyNightmareNames = ['异色污染','污染异色','异色噩梦','噩梦异色','yisewuran','wuranyise','yiseemeng','emengyise']
const searchTerm = computed(()=>normalize(query.value))
const cardNames=all.filter(i=>groupOf(i)==='chroma-cards').map(i=>i.name.split('·'))
const palettes=[...new Set(cardNames.map(([palette])=>palette))]
const particles=[...new Set(cardNames.map(([,particle])=>particle))]
const palette=ref(''), particle=ref('')
const results=computed(()=>all.filter(i=>{
  if(group.value==='saved'?!saved.value.includes(i.id):group.value!=='all'&&groupOf(i)!==group.value) return false
  if(group.value==='chroma-cards'){
    if(palette.value&&!i.name.startsWith(palette.value+'·'))return false
    if(particle.value&&!i.name.endsWith('·'+particle.value))return false
  }
  if(i.id.includes('/shiny-nightmare')&&shinyNightmareNames.some(name=>name.includes(searchTerm.value)))return true
  return [i.name,i.id,i.component,i.pinyin,groupName(i.id)].some(key=>key&&normalize(key).includes(searchTerm.value))
}))
function favorite(id:string){
  saved.value=saved.value.includes(id)?saved.value.filter(x=>x!==id):[...saved.value,id]
  localStorage.setItem('saved',JSON.stringify(saved.value))
}
function selectGroup(key:string) {
  query.value=''; palette.value=''; particle.value=''; group.value=key; mobileNav.value=false
  nextTick(()=>{if(results.value[0]) select(results.value[0],false)})
}
function select(item:Entry,open=true){
  current.value=item
  mobileDetail.value=open&&matchMedia('(max-width: 900px)').matches
  history.replaceState(null,'','#/'+item.id)
}
function fromHash(){
  const i=all.find(i=>'#/'+i.id===location.hash)
  if(i){group.value='all';query.value='';select(i);nextTick(()=>document.getElementById('tile-'+i.id)?.scrollIntoView({block:'nearest'}))}
}
watch(results, items=>{
  if(items[0]&&!items.some(i=>i.id===current.value.id)) select(items[0],false)
  if(grid.value)grid.value.scrollTop=0
})
watch(dark,v=>{document.documentElement.classList.toggle('dark',v);localStorage.setItem('theme',v?'dark':'light')},{immediate:true})
declare const __ASSET_ROOT__: string
const base = import.meta.env.DEV ? '/@fs/'+__ASSET_ROOT__+'/' : import.meta.env.BASE_URL
const url=(file:string)=>base+file
const size=ref(96), color=ref('#ffffff'), surface=ref('grid'), format=ref<Format>('static'), toast=ref('')
const frameworkOptions=['Vue','React','Preact','Solid','Svelte'] as const
type Framework=typeof frameworkOptions[number]
type Format='static'|'category'|'dynamic'|'svg'
const savedFramework=localStorage.getItem('framework')
const framework=ref<Framework>(frameworkOptions.find(item=>item===savedFramework)??'Vue')
const dynamicFrameworks:Framework[]=['Vue','React']
const formatOptions=computed<Array<{id:Format,label:string}>>(()=>[
  {id:'static',label:'静态'},
  ...(dynamicFrameworks.includes(framework.value)?[{id:'category' as Format,label:'分类动态'},{id:'dynamic' as Format,label:'全库动态'}]:[]),
  {id:'svg',label:'路径'},
])
watch(framework,value=>{
  localStorage.setItem('framework',value)
  if(!formatOptions.value.some(option=>option.id===format.value))format.value='static'
})
const surfaces=[['grid','透明'],['white','白色'],['gray','浅灰'],['ink','深色']]
const supported=computed(()=>current.value.mono)
const isDarkIcon = (i:Entry) => /^profile\/.+-dark$/.test(i.id)
const detailSize=computed(()=>Math.min(size.value,244*current.value.height/current.value.width))
const defaultColor=computed(()=>current.value.defaultColor ?? '#ffffff')
const displayedColor=computed(()=>supported.value&&color.value!==defaultColor.value?' color="'+color.value+'"':'')
const isDynamic=computed(()=>format.value==='category'||format.value==='dynamic')
const snippet=computed(()=>{
  const i=current.value
  if(format.value==='svg')return i.file
  if(isDynamic.value){
    if(framework.value==='React')return '<RocoIcon name="'+i.id+'" size={'+size.value+'}'+displayedColor.value+' />'
    return '<RocoIcon name="'+i.id+'" :size="'+size.value+'"'+displayedColor.value+' />'
  }
  if(framework.value==='Vue')return '<'+i.component+' :size="'+size.value+'"'+displayedColor.value+' />'
  return '<'+i.component+' size={'+size.value+'}'+displayedColor.value+' />'
})
const usageNote=computed(()=>{
  if(framework.value==='React'&&isDynamic.value)return {text:'仅限客户端渲染'}
  if(framework.value==='Preact')return {text:'需配置 React 兼容别名',href:'https://preactjs.com/guide/v10/getting-started/'}
  return null
})
const code=computed(()=>{
  if(format.value==='svg')return snippet.value
  const suffix=format.value==='category'?'/dynamic/'+groupOf(current.value):isDynamic.value?'/dynamic':''
  const component=isDynamic.value?'RocoIcon':current.value.component
  if(framework.value==='Vue'){
    const entry='roco-icons/vue'+suffix
    return '<script setup>\nimport { '+component+" } from '"+entry+"'\n<\/script>\n\n<template>\n  "+snippet.value+'\n</template>'
  }
  if(framework.value==='Svelte')return '<script lang="ts">\nimport { '+component+" } from 'roco-icons/svelte'\n<\/script>\n\n"+snippet.value
  const entry='roco-icons/'+(framework.value==='Solid'?'solid':'react')+suffix
  return (framework.value==='React'&&isDynamic.value?"'use client'\n\n":'')+'import { '+component+" } from '"+entry+"'\n\nexport function IconExample() {\n  return "+snippet.value+'\n}'
})
function reset() {
  size.value=96;color.value=defaultColor.value;surface.value=supported.value?'ink':isDarkIcon(current.value)?'gray':'grid'
}
watch(current,reset,{immediate:true})
let timer:number
function announce(t:string){
  toast.value=t;clearTimeout(timer);timer=window.setTimeout(()=>toast.value='',1800)
}
async function copy(text:string){
  try{
    if(navigator.clipboard)await navigator.clipboard.writeText(text)
    else {
      const area=document.createElement('textarea')
      area.value=text;document.body.append(area);area.select()
      const ok=document.execCommand('copy');area.remove()
      if(!ok)throw Error()
    }
    announce('已复制')
  }catch{announce('复制失败')}
}
async function exportSVG(download:boolean){
  const i=current.value, px=size.value, tint=color.value
  try{
    const response=await fetch(url(i.file))
    if(!response.ok)throw Error()
    const doc=new DOMParser().parseFromString(await response.text(),'image/svg+xml')
    const svg=doc.documentElement
    if(svg.localName!=='svg')throw Error()
    svg.setAttribute('height',String(px))
    svg.setAttribute('width',String(+((px*i.width/i.height).toFixed(3))))
    if(i.mono)svg.setAttribute('color',tint)
    const source=new XMLSerializer().serializeToString(svg)
    if(!download)return copy(source)
    const a=document.createElement('a')
    a.href=URL.createObjectURL(new Blob([source],{type:'image/svg+xml'}))
    a.download=i.id.replace('/','-')+'.svg';a.click()
    window.setTimeout(()=>URL.revokeObjectURL(a.href),1500)
    announce('已下载')
  }catch{announce('图标读取失败')}
}
function keydown(e:KeyboardEvent) {
  if(e.key==='Escape'){mobileNav.value=false;mobileDetail.value=false;input.value?.blur()}
  if(e.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes((e.target as HTMLElement).tagName)){
    e.preventDefault();input.value?.focus()
  }
}
onMounted(()=>{fromHash();window.addEventListener('hashchange',fromHash);window.addEventListener('keydown',keydown)})
onUnmounted(()=>{window.removeEventListener('hashchange',fromHash);window.removeEventListener('keydown',keydown)})
</script>

<template>
<header>
  <button class="mini menu" aria-label="分类" @click="mobileNav=true"><Menu/></button>
  <div class="brand"><img :src="logo" alt="">roco-icons</div>
  <label class="search"><Search/><input v-model="query" ref="input" placeholder="搜索图标、英文名或拼音" aria-label="搜索图标"><button v-if="query" aria-label="清空" @click="query=''"><X/></button><kbd v-else>/</kbd></label>
  <div class="tools">
    <button class="mini" :aria-label="dark?'浅色主题':'深色主题'" @click="dark=!dark"><Sun v-if="dark"/><Moon v-else/></button>
    <button class="mini heart" :aria-label="'收藏 '+saved.length" @click="selectGroup('saved')"><Heart :fill="saved.length?'currentColor':'none'"/><b v-if="saved.length">{{ saved.length }}</b></button>
  </div>
</header>
<div v-if="mobileNav||mobileDetail" class="shade" @click="mobileNav=false;mobileDetail=false"></div>
<nav :class="{open:mobileNav}">
  <button :class="{active:group==='all'}" @click="selectGroup('all')"><LayoutGrid/>全部图标<small>{{ all.length }}</small></button>
  <button :class="{active:group==='saved'}" @click="selectGroup('saved')"><Heart/>我的收藏<small>{{ saved.length }}</small></button>
  <section v-for="[label,items] in sections" :key="label">
    <h3>{{ label }}</h3>
    <button v-for="[key,name,icon] in items" :key="key" :class="{active:group===key}" @click="selectGroup(key)">
      <component :is="icon"/>{{ name }}<small>{{ counts[key] }}</small>
    </button>
  </section>
</nav>
<main>
  <div class="line heading">
    <h1>{{ title }} <span>{{ results.length }}</span></h1>
    <div class="density"><button aria-label="宽松排列" :aria-pressed="!dense" @click="dense=false"><Grid2X2/></button><button aria-label="紧凑排列" :aria-pressed="dense" @click="dense=true"><Grid3X3/></button></div>
  </div>
  <div v-if="group==='chroma-cards'" class="card-filters">
    <select v-model="palette" aria-label="色卡配色">
      <option value="">全部配色</option>
      <option v-for="name in palettes" :key="name" :value="name">{{ name }}</option>
    </select>
    <select v-model="particle" aria-label="色卡粒子">
      <option value="">全部粒子</option>
      <option v-for="name in particles" :key="name" :value="name">{{ name }}</option>
    </select>
  </div>
  <div class="viewport" ref="grid">
    <div v-if="!results.length" class="empty"><Search/><strong>{{ group==='saved'&&!query?'暂无收藏':'未找到图标' }}</strong><button @click="selectGroup('all')">查看全部</button></div>
    <div class="grid" :class="{dense}">
      <button v-for="i in results" :key="i.id" :id="'tile-'+i.id" class="tile" :aria-pressed="i.id===current.id" :title="i.name+' · '+i.id" @click="select(i)">
        <div class="thumbnail">
          <RocoIcon v-if="isTaggedFlower(i)" class="tagged-flower" :name="i.id as IconName" :label="i.name"/>
          <img v-else :class="{mono:i.mono, darkArt:isDarkIcon(i)}" loading="lazy" :src="url(i.file)" :alt="i.name">
        </div>
        <span>{{ i.name }}</span>
        <i v-if="current.id===i.id"><Check/></i>
        <Heart v-else-if="saved.includes(i.id)" class="liked" fill="currentColor"/>
      </button>
    </div>
  </div>
</main>
<aside :class="{open:mobileDetail}">
  <div class="line detail-title"><div><h2>{{ current.name }}</h2><small>{{ current.id }}</small></div>
    <button class="mini" aria-label="收藏图标" :aria-pressed="saved.includes(current.id)" @click="favorite(current.id)"><Heart :fill="saved.includes(current.id)?'currentColor':'none'"/></button>
    <button class="mini close" aria-label="关闭" @click="mobileDetail=false"><X/></button>
  </div>
  <div class="stage" :class="surface">
    <RocoIcon :class="{'tagged-flower':isTaggedFlower(current)}" :name="current.id as IconName" :size="detailSize" :color="color" :label="current.name"/>
    <button class="mini reset" aria-label="重置" @click="reset"><RotateCcw/></button>
  </div>
  <div class="params">
    <div class="line"><b>尺寸</b><input aria-label="尺寸" type="range" min="12" max="160" v-model.number="size" :style="{'--amount':(size-12)/148*100+'%'}"><output>{{ size }} px</output></div>
    <div class="line"><b>背景</b><div class="swatches"><button v-for="[key,name] in surfaces" :key="key" :aria-label="name" :title="name" :aria-pressed="surface===key" :class="key" @click="surface=key"></button></div></div>
    <div v-if="supported" class="line"><b>颜色</b><label class="color">{{ color.toUpperCase() }}<input aria-label="图标颜色" type="color" v-model="color"></label></div>
  </div>
  <div class="actions"><button class="primary" @click="exportSVG(false)"><Copy/>复制 SVG</button><button @click="exportSVG(true)"><Download/>下载</button></div>
  <section class="usage">
    <div class="line"><strong>使用方式</strong><button class="mini" aria-label="复制代码" @click="copy(code)"><Copy/></button></div>
    <div class="tabs frameworks" aria-label="组件框架"><button v-for="item in frameworkOptions" :key="item" :aria-pressed="framework===item" @click="framework=item">{{ item }}</button></div>
    <div class="tabs" aria-label="调用方式"><button v-for="tab in formatOptions" :key="tab.id" :aria-pressed="format===tab.id" @click="format=tab.id">{{ tab.label }}</button></div>
    <p v-if="usageNote" class="usage-note"><a v-if="usageNote.href" :href="usageNote.href" target="_blank" rel="noreferrer">{{ usageNote.text }}</a><template v-else>{{ usageNote.text }}</template></p>
    <pre>{{ code }}</pre>
  </section>
  <div class="meta"><div class="line"><small>分类</small>{{ groupName(current.id) }}</div><div class="line"><small>原始尺寸</small>{{ current.width }} × {{ current.height }}</div></div>
</aside>
<div v-if="toast" role="status"><Check/>{{toast}}</div>
</template>
