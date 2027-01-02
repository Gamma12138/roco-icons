const cleanId = value => String(value).replace(/[^\w-]/g, '-') + '-'

export function dimensions(width, height, size) {
  const outputHeight = size ?? height
  const outputWidth = typeof outputHeight === 'number'
    ? outputHeight * width / height
    : 'calc(' + outputHeight + ' * ' + width + ' / ' + height + ')'
  return { width: outputWidth, height: outputHeight }
}

export function scopeBody(body, instance) {
  const prefix = cleanId(instance)
  return body.replace(/(\bid="|url\(#|href="#)([\w.-]+)/g, (_, start, id) => start + prefix + id)
}

export function renderIcon({ width, height, defaultColor, body, size, color, label, attrs = {}, instance }) {
  const box = dimensions(width, height, size)
  const accessibleName = label ?? attrs['aria-label']
  return {
    attributes: {
      xmlns: 'http://www.w3.org/2000/svg',
      width: box.width,
      height: box.height,
      viewBox: '0 0 ' + width + ' ' + height,
      ...(defaultColor ? { color: color ?? defaultColor, fill: 'currentColor' } : {}),
      ...(accessibleName ? { role: 'img', 'aria-label': accessibleName } : { 'aria-hidden': 'true' }),
      ...attrs,
    },
    body: scopeBody(body, instance),
  }
}
