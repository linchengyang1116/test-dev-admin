<template>
  <div class="card">
    <h2 class="text-2xl font-bold text-gray-900 mb-4">关于这个项目</h2>
    <div class="prose text-gray-700 max-w-none">
      <p class="mb-4">
        这是一个基于 Vue 3 的前端原型工程，为了快速搭建可交互原型而设计。
      </p>
      
      <h3 class="text-xl font-semibold text-gray-900 mt-6 mb-3">技术栈</h3>
      <ul class="list-disc pl-6 mb-6 space-y-2">
        <li>
          <strong>Vite</strong> - 极速的前端构建工具，提供即时热更新功能
        </li>
        <li>
          <strong>Vue 3</strong> - 流行的前端框架，支持 Composition API 和 &lt;script setup&gt; 语法
        </li>
        <li>
          <strong>TailwindCSS</strong> - 实用的 CSS 框架，通过 Utility 类快速枅建响应式 UI
        </li>
        <li>
          <strong>Vue Router 4</strong> - Vue 官方的路由管理器，支持轻量和私有化配置
        </li>
        <li>
          <strong>Sass/SCSS</strong> - 支持 SCSS 领先，可选配置
        </li>
      </ul>

      <h3 class="text-xl font-semibold text-gray-900 mt-6 mb-3">项目特色</h3>
      <ul class="list-disc pl-6 mb-6 space-y-2">
        <li>默认配置 <code>@</code> 路径别名指向 <code>src</code> 目录</li>
        <li>集成 ESLint 和 Prettier 代码规范工具</li>
        <li>提供示例组件和组合式函数</li>
        <li>支持热模块替换 (HMR)，开发体验更畅快</li>
        <li>应用基础样式装饰，包括应用菜单、卡片布局、分页布局等</li>
      </ul>

      <h3 class="text-xl font-semibold text-gray-900 mt-6 mb-3">开发指南</h3>
      <ol class="list-decimal pl-6 mb-6 space-y-2">
        <li>
          <strong>安装依赖:</strong>
          <pre class="bg-gray-100 p-3 rounded"><code>npm install</code></pre>
        </li>
        <li>
          <strong>启动开发服务:</strong>
          <pre class="bg-gray-100 p-3 rounded"><code>npm run dev</code></pre>
        </li>
        <li>
          <strong>构建:</strong>
          <pre class="bg-gray-100 p-3 rounded"><code>npm run build</code></pre>
        </li>
        <li>
          <strong>代码规范:</strong>
          <pre class="bg-gray-100 p-3 rounded"><code>npm run lint</code></pre>
        </li>
      </ol>

      <h3 class="text-xl font-semibold text-gray-900 mt-6 mb-3">目录结构</h3>
      <div class="bg-gray-100 p-4 rounded text-sm font-mono space-y-1">
        <div>
          <span class="text-blue-600">src/</span>
        </div>
        <div class="ml-4">
          <span class="text-blue-600">assets/</span>
          静态资源文件
        </div>
        <div class="ml-4">
          <span class="text-blue-600">components/</span>
          可复用组件
        </div>
        <div class="ml-4">
          <span class="text-blue-600">composables/</span>
          组合式函数
        </div>
        <div class="ml-4">
          <span class="text-blue-600">router/</span>
          路由配置
        </div>
        <div class="ml-4">
          <span class="text-blue-600">views/</span>
          页面组件
        </div>
      </div>
    </div>
  </div>
</template>
