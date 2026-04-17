import { ref } from 'vue'

/**
 * 计数器组合式函数
 * @param {number} initialValue - 初始值
 * @param {object} options - 配置选项
 * @returns {{ counter: Ref<number>, increment: function, decrement: function, reset: function }}
 * @example
 * const { counter, increment, decrement, reset } = useCounter(0)
 * @example
 * const { counter, increment, decrement, reset } = useCounter(10, { min: 0, max: 100 })
 */
export function useCounter(initialValue = 0, options = {}) {
  const { min = Number.NEGATIVE_INFINITY, max = Number.POSITIVE_INFINITY } = options
  const counter = ref(initialValue)

  const increment = (step = 1) => {
    const newValue = counter.value + step
    if (newValue <= max) {
      counter.value = newValue
    }
  }

  const decrement = (step = 1) => {
    const newValue = counter.value - step
    if (newValue >= min) {
      counter.value = newValue
    }
  }

  const reset = () => {
    counter.value = initialValue
  }

  const setValue = (value) => {
    if (value >= min && value <= max) {
      counter.value = value
    }
  }

  return {
    counter,
    increment,
    decrement,
    reset,
    setValue,
  }
}
