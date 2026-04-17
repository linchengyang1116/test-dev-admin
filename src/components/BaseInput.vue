<template>
  <div class="space-y-1">
    <label v-if="label" :for="id" class="block text-sm font-medium text-gray-700">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>
    
    <div class="relative">
      <input
        :id="id"
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :required="required"
        :class="inputClass"
        :aria-invalid="hasError"
        :aria-describedby="errorText ? `${id}-error` : ''"
        @input="handleInput"
        @blur="$emit('blur', $event)"
        @focus="$emit('focus', $event)"
        @change="$emit('change', $event)"
      />
      
      <slot name="input-icon"></slot>
    </div>
    
    <p v-if="errorText" :id="`${id}-error`" class="text-sm text-red-600">
      {{ errorText }}
    </p>
    
    <p v-else-if="hint" class="text-sm text-gray-500">
      {{ hint }}
    </p>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: '',
  },
  label: {
    type: String,
    default: '',
  },
  type: {
    type: String,
    default: 'text',
  },
  placeholder: {
    type: String,
    default: '',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  required: {
    type: Boolean,
    default: false,
  },
  errorText: {
    type: String,
    default: '',
  },
  hint: {
    type: String,
    default: '',
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value),
  },
  customClass: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:modelValue', 'blur', 'focus', 'change', 'input'])

const { id = `input-${Math.random().toString(36).substr(2, 9)}` } = props

const hasError = computed(() => !!props.errorText)

const sizeClasses = computed(() => {
  const sizeMap = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-3 py-2 text-base',
    lg: 'px-4 py-3 text-lg',
  }
  return sizeMap[props.size]
})

const stateClasses = computed(() => {
  if (hasError.value) {
    return 'border-red-500 focus:ring-red-500'
  }
  return 'border-gray-300 focus:ring-primary-500 focus:border-transparent'
})

const inputClass = computed(() => {
  return [
    'w-full',
    'rounded-md',
    'border',
    sizeClasses.value,
    stateClasses.value,
    'focus:outline-none focus:ring-2 focus:ring-offset-2',
    'disabled:bg-gray-100 disabled:cursor-not-allowed',
    'transition-colors',
    props.customClass,
  ].join(' ')
})

const handleInput = (event) => {
  emit('update:modelValue', event.target.value)
  emit('input', event)
}
</script>
