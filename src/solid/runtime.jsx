import { createMemo, createUniqueId, splitProps } from 'solid-js'
import { renderIcon } from '../../core/runtime.js'

export function icon(name, width, height, mono, body) {
  function RocoStaticIcon(inputProps) {
    const instance = createUniqueId()
    const [local, attrs] = splitProps(inputProps, ['size', 'color', 'label'])
    const rendered = createMemo(() => renderIcon({
      width, height, mono, body,
      size: local.size, color: local.color, label: local.label, attrs, instance,
    }))
    return <svg {...rendered().attributes} innerHTML={rendered().body} />
  }
  RocoStaticIcon.displayName = name
  return RocoStaticIcon
}
