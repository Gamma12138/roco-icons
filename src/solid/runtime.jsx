import { createMemo, createUniqueId, omit } from 'solid-js'
import { renderIcon } from '../../core/runtime.js'

export function icon(name, width, height, defaultColor, body) {
  function RocoStaticIcon(inputProps) {
    const instance = createUniqueId()
    const attrs = omit(inputProps, 'size', 'color', 'label')
    const rendered = createMemo(() => renderIcon({
      width, height, defaultColor, body,
      size: inputProps.size, color: inputProps.color, label: inputProps.label, attrs, instance,
    }))
    return <svg {...rendered().attributes} innerHTML={rendered().body} />
  }
  RocoStaticIcon.displayName = name
  return RocoStaticIcon
}
