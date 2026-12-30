'use client'

import { createElement, useEffect, useState } from 'react'
import { dimensions } from '../core/runtime.js'

function placeholderStyle(sizes, name, size) {
  const known = Object.hasOwn(sizes, name)
  const [width, height] = known ? sizes[name] : [1, 1]
  const box = dimensions(width, height, size ?? (known ? height : '1em'))
  return { display: 'inline-block', height: box.height, width: box.width }
}

export function createDynamicIcon(loaders, sizes) {
  const cache = new Map()
  return function RocoIcon(props) {
    const { name, fallback, ...attrs } = props
    const [state, setState] = useState(() => ({
      name,
      component: cache.get(name) ?? null,
      failed: !Object.hasOwn(loaders, name),
    }))

    useEffect(() => {
      const cached = cache.get(name)
      if (cached) {
        setState({ name, component: cached, failed: false })
        return
      }
      if (!Object.hasOwn(loaders, name)) {
        setState({ name, component: null, failed: true })
        return
      }
      let active = true
      setState(previous => previous.name === name && previous.component
        ? previous
        : { name, component: null, failed: false })
      Promise.resolve()
        .then(() => loaders[name]())
        .then(module => {
          if (!active) return
          cache.set(name, module.default)
          setState({ name, component: module.default, failed: false })
        }, () => {
          if (active) setState({ name, component: null, failed: true })
        })
      return () => { active = false }
    }, [name])

    const component = state.name === name ? state.component : null
    if (component) return createElement(component, attrs)
    if (fallback !== undefined && (state.name !== name || state.failed || component === null)) return fallback
    return createElement('span', { 'aria-hidden': 'true', style: placeholderStyle(sizes, name, attrs.size) })
  }
}
