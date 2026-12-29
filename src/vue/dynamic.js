import { defineAsyncComponent, defineComponent, h } from 'vue'
import loaders from './loaders.js'
const cache = new Map()
const Fallback = (_, { attrs, slots }) => {
  if (slots.fallback) return slots.fallback()
  const size = typeof attrs.size === 'number' ? attrs.size+'px' : attrs.size ?? '1em'
  return h('span', { 'aria-hidden': 'true', style: { display:'inline-block', height:size, width:size } })
}
export const RocoIcon = defineComponent({
  name:'RocoIcon', inheritAttrs:false, props:{name:{type:String,required:true}},
  setup(props, {attrs,slots}) {
    return () => {
      const key = props.name
      if (!Object.hasOwn(loaders,key)) return slots.fallback?.() ?? h(Fallback,attrs)
      if (!cache.has(key)) cache.set(key,defineAsyncComponent({
        loader: async () => {
          try {
            return await loaders[key]()
          } catch {
            cache.delete(key)
            return Fallback
          }
        },
        delay:0, loadingComponent:Fallback
      }))
      return h(cache.get(key),{...attrs,key},slots)
    }
  }
})
