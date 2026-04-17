<template>
  <div id="app" class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <nav class="bg-white shadow-lg">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex items-center">
            <h1 class="text-2xl font-bold text-primary-600">Vue 3 Prototype</h1>
          </div>
          <div class="flex items-center space-x-4">
            <router-link
              to="/"
              class="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600 hover:bg-blue-50 transition-colors"
              active-class="text-primary-600 bg-blue-50"
            >
              首页
            </router-link>
            <router-link
              to="/about"
              class="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600 hover:bg-blue-50 transition-colors"
              active-class="text-primary-600 bg-blue-50"
            >
              关于
            </router-link>
          </div>
        </div>
      </div>
    </nav>

    <main class="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <router-view />
    </main>
  </div>
</template>

<script setup>
// 主应用组件
</script>

<style scoped>
.router-link-active {
  @apply text-primary-600 bg-blue-50;
}
</style>
