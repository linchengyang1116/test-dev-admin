import { ref, watch } from 'vue'

/**
 * 本地存储组合式函数
 * 自动将 ref 的值同步到 localStorage
 * @param {string} key - localStorage 键
 * @param {any} defaultValue - 默认值
 * @returns {Ref<any>}
 *
 * @example
 * const count = useLocalStorage('count', 0)
 * const user = useLocalStorage('user', { name: '', age: 0 })
 */
export function useLocalStorage(key, defaultValue) {
  const storedValue = localStorage.getItem(key)
  const initialValue = storedValue ? JSON.parse(storedValue) : defaultValue
  const value = ref(initialValue)

  watch(
    value,
    (newValue) => {
      localStorage.setItem(key, JSON.stringify(newValue))
    },
    { deep: true }
  )

  return value
}
