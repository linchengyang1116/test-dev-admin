import { ref } from 'vue'

/**
 * 待办事项管理组合式函数
 * @returns {{
 *   todos: Ref<Array<{id: number, text: string, completed: boolean}>>,
 *   newTodo: Ref<string>,
 *   addTodo: function,
 *   removeTodo: function,
 *   toggleTodo: function,
 *   completedCount: ComputedRef<number>,
 *   pendingCount: ComputedRef<number>
 * }}
 
 * @example
 * const { todos, newTodo, addTodo, removeTodo, toggleTodo } = useTodoList()
 */
export function useTodoList() {
  const todos = ref([])
  const newTodo = ref('')

  const addTodo = () => {
    const text = newTodo.value.trim()
    if (text) {
      todos.value.push({
        id: Date.now(),
        text,
        completed: false,
      })
      newTodo.value = ''
    }
  }

  const removeTodo = (id) => {
    todos.value = todos.value.filter((todo) => todo.id !== id)
  }

  const toggleTodo = (id) => {
    const todo = todos.value.find((todo) => todo.id === id)
    if (todo) {
      todo.completed = !todo.completed
    }
  }

  const completedCount = () => {
    return todos.value.filter((todo) => todo.completed).length
  }

  const pendingCount = () => {
    return todos.value.filter((todo) => !todo.completed).length
  }

  const clearCompleted = () => {
    todos.value = todos.value.filter((todo) => !todo.completed)
  }

  return {
    todos,
    newTodo,
    addTodo,
    removeTodo,
    toggleTodo,
    completedCount,
    pendingCount,
    clearCompleted,
  }
}
