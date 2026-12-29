import { defineComponent, h, useId } from 'vue'

export function icon(name, width, height, mono, body) {
  return defineComponent({
    name, inheritAttrs: false,
    props: { size: [Number,String], color: String, label: String },
    setup(props, {attrs}) {
      const uid = useId().replace(/[^\w-]/g,'-')+'-'
      const innerHTML = body.replace(/(id="|url\(#|href="#)([\w.-]+)/g, (_,start,id) => start+uid+id)
      return () => {
        const size = props.size ?? height
        const w = typeof size === 'number' ? size*width/height : 'calc('+size+' * '+width+' / '+height+')'
        const label = props.label ?? attrs['aria-label']
        return h('svg', {
          xmlns:'http://www.w3.org/2000/svg', width:w, height:size,
          viewBox:'0 0 '+width+' '+height,
          ...(mono ? {color:props.color??'#fff',fill:'currentColor'}:{}),
          ...(label ? {role:'img','aria-label':label}:{'aria-hidden':'true'}),
          ...attrs, innerHTML
        })
      }
    }
  })
}
