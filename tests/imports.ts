import { h } from 'vue'
import { TypeGrass, StatSpeed, type IconName } from 'roco-icons/vue'
import { RocoIcon } from 'roco-icons/vue/dynamic'

const selected: IconName = 'types/grass'
h(TypeGrass, {size: 30})
h(StatSpeed, {color: '#3488cc', label: '速度'})
h(RocoIcon, {name: selected, size: 42})

import { createElement } from 'react'
import { TypeGrass as ReactTypeGrass, TypeFire as ReactTypeFire } from 'roco-icons/react'
import { RocoIcon as ReactRocoIcon } from 'roco-icons/react/dynamic'
import { TypeGrass as SolidTypeGrass } from 'roco-icons/solid'
import { TypeGrass as SvelteTypeGrass } from 'roco-icons/svelte'

createElement(ReactTypeGrass, { size: 30, className: 'icon' })
createElement(ReactTypeFire, { color: '#ff8800', label: '火系' })
createElement(ReactRocoIcon, { name: selected, size: 42, fallback: '暂无图标' })
const solidIcon = SolidTypeGrass({ size: 30, class: 'icon' })
const svelteIcon: typeof SvelteTypeGrass = SvelteTypeGrass
void solidIcon
void svelteIcon
