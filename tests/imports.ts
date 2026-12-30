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

import { RocoIcon as VueBall, type IconName as BallName } from 'roco-icons/vue/dynamic/guluqiu'
import { RocoIcon as ReactChroma, type IconName as ChromaName } from 'roco-icons/react/dynamic/chroma'

const ball: BallName = 'guluqiu/normal'
const card: ChromaName = 'chroma/s5-card'
h(VueBall, { name: ball, size: 36 })
createElement(ReactChroma, { name: card, size: 36, fallback: '暂无图标' })
// @ts-expect-error 分类入口仅接受本分类的完整 ID
h(VueBall, { name: card })
// @ts-expect-error 分类入口仅接受本分类的完整 ID
createElement(ReactChroma, { name: ball })

import { ChromaCardBlueGreenHeart, ChromaPollutionCard } from 'roco-icons/vue'
import { RocoIcon as VueChromaCard } from 'roco-icons/vue/dynamic/chroma-cards'
h(ChromaCardBlueGreenHeart, { size: 40 })
h(ChromaPollutionCard, { size: 40 })
h(VueChromaCard, { name: 'chroma-cards/light-purple-purple-hollow-star' })
// @ts-expect-error 污染色卡不属于常规色卡
h(VueChromaCard, { name: 'chroma/pollution-card' })
