import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './assets/styles/main.css'

// 导入路由配置
import routes from './router/index.js'

// 创建路由实例
const router = createRouter({
  history: createWebHistory(),
  routes,
})

// 创建并挂载 Vue 应用
const app = createApp(App)

// 使用路由
app.use(router)

// 挂载到 DOM
app.mount('#app')
