import { mkdirSync, rmSync, writeFileSync } from 'node:fs'

export function buildDynamic(framework, catalog) {
  const out = 'dist/' + framework + '/'
  const react = framework === 'react'
  const save = (file, lines) => writeFileSync(out + file, lines.join('\n') + '\n')
  const directive = react ? ["'use client'", ''] : []
  const sizes = items => items.map(({id,width,height}) => "  '" + id + "': [" + width + "," + height + "]").join(',\n')
  const declaration = (prefix, names) => [
    react ? "import type { ReactNode } from 'react'" : "import type { DefineComponent } from 'vue'",
    "import type { IconProps } from '" + prefix + "index.js'",
    "export type IconName = " + names,
    ...(react ? [
      "export interface RocoIconProps extends Omit<IconProps,'children'> { name: IconName; fallback?: ReactNode }",
      "export declare function RocoIcon(props: RocoIconProps): ReactNode"
    ] : ["export declare const RocoIcon: DefineComponent<IconProps & {name: IconName}>"])
  ]
  const create = 'export const RocoIcon = createDynamicIcon(loaders' + (react ? ', sizes' : '') + ')'
  save('loaders.js', ['export default {', ...catalog.map(({id,component}) =>
    "  '" + id + "': () => import('./icons/" + component + ".js'),"), '}'])
  if (react) save('sizes.js', ['export default {', sizes(catalog), '}'])
  save('dynamic.js', [
    ...directive,
    "import { createDynamicIcon } from './create-dynamic.js'",
    "import loaders from './loaders.js'",
    ...(react ? ["import sizes from './sizes.js'"] : []),
    create
  ])
  save('dynamic.d.ts', declaration('./', "import('./index.js').IconName"))

  for (const dir of ['dynamic', 'groups']) {
    rmSync(out + dir, { recursive: true, force: true })
    mkdirSync(out + dir)
  }
  for (const [group, items] of Object.entries(Object.groupBy(catalog, item => item.id.split('/')[0]))) {
    save('groups/' + group + '.js', items.map(({component}) =>
      "export { default as " + component + " } from '../icons/" + component + ".js'"))
    save('dynamic/' + group + '.js', [
      ...directive,
      "import { createDynamicIcon } from '../create-dynamic.js'",
      "const load = () => import('../groups/" + group + ".js')",
      'const loaders = {',
      ...items.map(({id,component}) => "  '" + id + "': async () => ({ default: (await load())." + component + " }),"),
      '}',
      ...(react ? ['const sizes = {', sizes(items), '}'] : []),
      create
    ])
    save('dynamic/' + group + '.d.ts', declaration('../', items.map(({id}) => "'" + id + "'").join(' | ')))
  }
}
