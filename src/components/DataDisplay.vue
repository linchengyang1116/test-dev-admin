<template>
  <BaseCard class="bg-gray-50">
    <template #header>
      <h3 class="text-lg font-semibold text-gray-900">{{ title }}</h3>
    </template>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div v-for="(item, index) in items" :key="index" class="bg-white p-4 rounded-lg shadow">
        <div class="flex items-start">
          <div class="flex-shrink-0 w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white text-sm font-semibold">
            {{ index + 1 }}
          </div>
          <div class="ml-3 flex-1">
            <h4 class="text-sm font-medium text-gray-900">{{ item.title }}</h4>
            <p v-if="item.description" class="text-sm text-gray-600 mt-1">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </div>
    
    <template #footer>
      <div class="flex justify-between items-center">
        <span class="text-sm text-gray-500">
          总记录: {{ items.length }}
        </span>
        <BaseButton variant="primary" size="sm" @click="$emit('refresh')">
          <template #icon>
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
            </svg>
          </template>
          刷新
        </BaseButton>
      </div>
    </template>
  </BaseCard>
</template>

<script setup>
import { computed } from 'vue'
import BaseCard from './BaseCard.vue'
import BaseButton from './BaseButton.vue'

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  data: {
    type: [Array, Object],
    default: () => [],
  },
  fields: {
    type: Array,
    default: () => ['title', 'description'],
  },
})

const emit = defineEmits(['refresh'])

const items = computed(() => {
  if (Array.isArray(props.data)) {
    return props.data
  }
  
  if (typeof props.data === 'object' && props.data !== null) {
    return Object.entries(props.data).map(([key, value]) => ({
      title: key,
      description: String(value),
    }))
  }
  
  return []
})
</script>
