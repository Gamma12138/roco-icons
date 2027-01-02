'use client'

import { createElement, useId } from 'react'
import { renderIcon } from '../core/runtime.js'

export function icon(name, width, height, defaultColor, body) {
  function RocoStaticIcon(props) {
    const instance = useId()
    const { size, color, label, ...attrs } = props
    const rendered = renderIcon({
      width, height, defaultColor, body, size, color, label, attrs, instance,
    })
    return createElement('svg', { ...rendered.attributes, dangerouslySetInnerHTML: { __html: rendered.body } })
  }
  RocoStaticIcon.displayName = name
  return RocoStaticIcon
}
