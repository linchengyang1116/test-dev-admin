<template>
  <div :class="cardClass" role="region" :aria-label="ariaLabel || '卡片容器'">
    <div v-if="$slots.header || title" class="border-b border-gray-200 px-6 py-4">
      <h3 v-if="title" class="text-lg font-semibold text-gray-900">{{ title }}</h3>
      <slot name="header"></slot>
    </div>
    
    <div class="px-6 py-4">
      <slot></slot>
    </div>
    
    <div v-if="$slots.footer" class="border-t border-gray-200 px-6 py-4">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  shadow: {
    type: Boolean,
    default: true,
  },
  rounded: {
    type: Boolean,
    default: true,
  },
  ariaLabel: {
    type: String,
    default: '',
  },
})

const cardClass = computed(() => {
  return [
    'bg-white',
    props.shadow ? 'shadow-md' : '',
    props.rounded ? 'rounded-lg' : '',
    'overflow-hidden',
    'transition-shadow',
    'hover:shadow-lg',
  ].join(' ')
})
</script>
