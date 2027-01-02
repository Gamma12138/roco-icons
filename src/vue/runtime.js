import { defineComponent, h, useId } from 'vue'
import { renderIcon } from '../core/runtime.js'

export function icon(name, width, height, defaultColor, body) {
  return defineComponent({
    name, inheritAttrs: false,
    props: { size: [Number, String], color: String, label: String },
    setup(props, { attrs }) {
      const instance = useId()
      return () => {
        const rendered = renderIcon({
          width, height, defaultColor, body,
          size: props.size, color: props.color, label: props.label, attrs, instance,
        })
        return h('svg', { ...rendered.attributes, innerHTML: rendered.body })
      }
    },
  })
}
