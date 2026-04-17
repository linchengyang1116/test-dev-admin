<template>
  <div class="space-y-8">
    <!-- Hero Section -->
    <section class="card">
      <h2 class="text-3xl font-bold text-gray-900 mb-4">Hello Vue 3! 🎉</h2>
      <p class="text-lg text-gray-600 mb-6">
        欢迎使用 Vue 3 + Vite + TailwindCSS 快速开发原型！
      </p>
      <div class="flex items-center space-x-4">
        <button @click="increment" class="btn btn-primary">
          计数器: {{ counter }}
        </button>
        <button @click="reset" class="btn btn-secondary">
          重置
        </button>
      </div>
    </section>

    <!-- Features Grid -->
    <section>
      <h3 class="text-2xl font-bold text-gray-900 mb-6">功能特点</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="card hover:shadow-lg transition-shadow">
          <div class="text-primary-600 mb-3">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
          </div>
          <h4 class="text-lg font-semibold text-gray-900 mb-2">极速开发</h4>
          <p class="text-gray-600">使用 Vite 提供即时热更新，开发体验更畅快</p>
        </div>

        <div class="card hover:shadow-lg transition-shadow">
          <div class="text-primary-600 mb-3">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"></path>
            </svg>
          </div>
          <h4 class="text-lg font-semibold text-gray-900 mb-2">组合式 API</h4>
          <p class="text-gray-600">使用 Composition API 构建更灵活的组件</p>
        </div>

        <div class="card hover:shadow-lg transition-shadow">
          <div class="text-primary-600 mb-3">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z"></path>
            </svg>
          </div>
          <h4 class="text-lg font-semibold text-gray-900 mb-2">美观 UI</h4>
          <p class="text-gray-600">集成 TailwindCSS 快速枅建响应式的 UI</p>
        </div>
      </div>
    </section>

    <!-- Todo List Example -->
    <section class="card">
      <h3 class="text-xl font-semibold text-gray-900 mb-4">待办事项示例</h3>
      <div class="flex space-x-2 mb-4">
        <input
          v-model="newTodo"
          @keypress.enter="addTodo"
          type="text"
          placeholder="输入任务..."
          class="input flex-1"
        />
        <button @click="addTodo" class="btn btn-primary">
          添加
        </button>
      </div>
      
      <div class="space-y-2">
        <div
          v-for="todo in todos"
          :key="todo.id"
          class="flex items-center justify-between bg-gray-50 p-3 rounded-lg"
        >
          <span :class="{ 'line-through text-gray-500': todo.completed }">
            {{ todo.text }}
          </span>
          <div class="flex space-x-2">
            <button
              @click="toggleTodo(todo.id)"
              class="btn btn-secondary btn-sm text-sm"
            >
              {{ todo.completed ? '取消' : '完成' }}
            </button>
            <button
              @click="removeTodo(todo.id)"
              class="btn text-sm bg-red-500 text-white hover:bg-red-600"
            >
              删除
            </button>
          </div>
        </div>
      </div>

      <div v-if="todos.length === 0" class="text-center text-gray-500 py-8">
        暂旦没有任何任务
      </div>
    </section>

    <!-- User Input Example -->
    <section class="card">
      <h3 class="text-xl font-semibold text-gray-900 mb-4">用户输入相关</h3>
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">姓名</label>
          <input
            v-model="userName"
            type="text"
            placeholder="请输入姓名"
            class="input w-full"
          />
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">爱好</label>
          <div class="space-x-4">
            <label class="inline-flex items-center">
              <input
                v-model="userHobbies"
                type="checkbox"
                value="reading"
                class="form-checkbox text-primary-600"
              />
              <span class="ml-2">读书</span>
            </label>
            <label class="inline-flex items-center">
              <input
                v-model="userHobbies"
                type="checkbox"
                value="music"
                class="form-checkbox text-primary-600"
              />
              <span class="ml-2">音乐</span>
            </label>
            <label class="inline-flex items-center">
              <input
                v-model="userHobbies"
                type="checkbox"
                value="sports"
                class="form-checkbox text-primary-600"
              />
              <span class="ml-2">运动</span>
            </label>
          </div>
        </div>

        <div class="bg-blue-50 p-4 rounded-lg">
          <p class="font-medium text-blue-900">你的信息：</p>
          <p class="text-blue-800 mt-1">
            {{ userInfo }}
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useCounter } from '@/composables/useCounter'
import { useTodoList } from '@/composables/useTodoList'

// 计数器逻辑
const { counter, increment, reset } = useCounter()

// 待办事项逻辑
const { todos, newTodo, addTodo, removeTodo, toggleTodo } = useTodoList()

// 用户信息
const userName = ref('')
const userHobbies = ref([])

const userInfo = computed(() => {
  if (!userName.value && userHobbies.value.length === 0) {
    return '暂旦没有填写信息'
  }
  
  let info = ''
  if (userName.value) {
    info += `姓名: ${userName.value}`
  }
  
  if (userHobbies.value.length > 0) {
    if (info) info += ' | '
    info += `爱好: ${userHobbies.value.join(', ')}`
  }
  
  return info
})
</script>

<style scoped>
.input {
  @apply px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent;
}

.btn-sm {
  @apply px-2 py-1 text-xs;
}
</style>
