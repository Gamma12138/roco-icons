import { h } from 'vue'
import { TypeGrass, StatSpeed, type IconName } from 'roco-icons/vue'
import { RocoIcon } from 'roco-icons/vue/dynamic'

const selected: IconName = 'types/grass'
h(TypeGrass, {size: 30})
h(StatSpeed, {color: '#3488cc', label: '速度'})
h(RocoIcon, {name: selected, size: 42})
