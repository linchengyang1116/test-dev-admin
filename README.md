# Vue 3 Prototype

现代化 Vue 3 前端原型项目，基于 Vite + Vue 3 + TailwindCSS 快速搭建。

## 项目特性

- ⚡️ **极速开发** - Vite 提供毫秒级热更新
- 🎯 **Vue 3** - 使用 Composition API 和 `<script setup>` 语法
- 💅 **TailwindCSS** - 实用类优先的 CSS 框架，快速美化界面
- 🛣️ **Vue Router 4** - 为单页应用提供强大的路由能力
- ✨ **现代工具链** - 集成 ESLint + Prettier 和路径别名
- 🎨 **示例代码** - 包含计数器、待办事项等多个交互示例
- 📱 **响应式设计** - 默认支持移动端和桌面端

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

命令运行后，会自动打开浏览器访问 `http://localhost:3000`，你将看到欢迎页面。

## 常用命令

| 命令 | 描述 |
|------|------|
| `npm run dev` | 启动开发服务器，支持热更新 |
| `npm run build` | 构建生产环境版本 |
| `npm run preview` | 预览生产构建 |
| `npm run lint` | 运行 ESLint 代码检查 |
| `npm run format` | 使用 Prettier 格式化代码 |

## 项目结构

```
├── public/                 # 静态资源（不会被打包）
├── src/
│   ├── assets/            # 静态资源（会被打包）
│   │   └── styles/        # 全局样式文件
│   ├── components/        # 可复用的 Vue 组件
│   │   ├── BaseButton.vue # 基础按钮组件
│   │   ├── BaseCard.vue   # 基础卡片组件
│   │   ├── BaseInput.vue  # 基础输入框组件
│   │   └── DataDisplay.vue # 数据展示组件
│   ├── composables/       # 组合式函数
│   │   ├── useCounter.js  # 计数器逻辑
│   │   ├── useTodoList.js # 待办事项逻辑
│   │   └── useLocalStorage.js # 本地存储逻辑
│   ├── router/            # 路由配置
│   │   └── index.js       # 路由定义
│   ├── views/             # 页面组件
│   │   ├── Home.vue       # 首页
│   │   └── About.vue      # 关于页面
│   ├── App.vue            # 根组件
│   └── main.js            # 应用入口
├── .eslintrc.js          # ESLint 配置
├── .prettierrc           # Prettier 配置
├── tailwind.config.js    # TailwindCSS 配置
├── postcss.config.js     # PostCSS 配置
├── vite.config.js        # Vite 配置
└── package.json          # 项目依赖
```

## 核心功能演示

### 1. 计数器

首页提供了计数器功能，演示了响应式数据的基本用法：

```vue
<script setup>
import { useCounter } from '@/composables/useCounter'

const { counter, increment, reset } = useCounter()
</script>

<template>
  <button @click="increment">计数: {{ counter }}</button>
  <button @click="reset">重置</button>
</template>
```

### 2. 待办事项

支持添加、删除和标记完成状态的待办事项列表：

- ✅ 添加新的待办事项
- ✅ 切换完成状态
- ✅ 删除事项
- ✅ 实时统计

### 3. 用户输入演示

实时响应用户输入，展示 Vue 的双向数据绑定：

```vue
<script setup>
import { ref, computed } from 'vue'

const userName = ref('')
const userHobbies = ref([])

const userInfo = computed(() => {
  // 根据输入动态生成信息
})
</script>
```

### 4. 组合式函数

提供多个可复用的组合式函数：

- `useCounter` - 计数器逻辑
- `useTodoList` - 待办事项管理
- `useLocalStorage` - 本地存储同步

#### 使用示例

```js
// 基础计数器
const { counter, increment, decrement, reset } = useCounter(0)

// 带限制的计数器
const { counter, increment } = useCounter(0, { min: 0, max: 100 })

// 待办事项列表
const { todos, newTodo, addTodo, removeTodo, toggleTodo } = useTodoList()

// 本地存储
const userSettings = useLocalStorage('user-settings', {
  theme: 'light',
  language: 'zh-CN'
})
```

### 5. 基础组件

提供三个常用的基础组件：

#### BaseButton

```vue
<BaseButton variant="primary" @click="handleClick">
  主要按钮
</BaseButton>

<BaseButton variant="outline" :loading="isLoading">
  加载中
</BaseButton>

<BaseButton variant="danger" size="sm" rounded>
  危险按钮
</BaseButton>

<BaseButton icon-only aria-label="搜索">
  <svg class="w-4 h-4">...</svg>
</BaseButton>
```

**属性说明：**

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `variant` | string | `'primary'` | 按钮样式：`primary`/`secondary`/`success`/`danger`/`outline`/`text` |
| `size` | string | `'md'` | 按钮尺寸：`sm`/`md`/`lg` |
| `disabled` | boolean | `false` | 是否禁用 |
| `loading` | boolean | `false` | 是否加载中 |
| `rounded` | boolean | `false` | 是否圆角 |
| `iconOnly` | boolean | `false` | 是否仅显示图标 |

#### BaseCard

```vue
<BaseCard title="卡片标题">
  <p>卡片内容</p>
</BaseCard>

<BaseCard>
  <template #header>
    <h3>自定义头部</h3>
  </template>
  
  <p>主要内容</p>
  
  <template #footer>
    <button>操作按钮</button>
  </template>
</BaseCard>
```

**属性说明：**

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | string | `''` | 卡片标题 |
| `shadow` | boolean | `true` | 是否显示阴影 |
| `rounded` | boolean | `true` | 是否圆角 |

#### BaseInput

```vue
<BaseInput
  v-model="username"
  label="用户名"
  placeholder="请输入用户名"
  :required="true"
/>

<BaseInput
  v-model="email"
  type="email"
  label="邮箱"
  :error-text="emailError"
  hint="请输入有效的邮箱地址"
/>
```

**属性说明：**

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `modelValue` | string/number | `''` | 输入值（v-model） |  
| `label` | string | `''` | 标签文本 |
| `type` | string | `'text'` | 输入类型 |
| `placeholder` | string | `''` | 占位符 |
| `errorText` | string | `''` | 错误提示 |
| `hint` | string | `''` | 帮助提示 |
| `size` | string | `'md'` | 输入框尺寸 |

## 开发体验优化

### 路径别名

项目中配置了 `@` 路径别名指向 `src` 目录：

```js
// 推荐
import Home from '@/views/Home.vue'
import useCounter from '@/composables/useCounter'

// 不推荐
import Home from '../../views/Home.vue'
```

### 全局样式

在 `src/assets/styles/main.css` 中：

- 已引入 TailwindCSS
- 定义了基础按钮样式（`.btn`、`.btn-primary` 等）
- 定义了卡片样式（`.card`）
- 定义了输入框样式（`.input`）

### 颜色系统

TailwindCSS 扩展了自定义颜色：

```css
/* 使用主色调 */
.bg-primary-500
text-primary-600
border-primary-700

/* 完整的色阶 (50-900) */
.bg-primary-50 to bg-primary-900
```

## TailwindCSS 使用示例

### 布局类

```html
<!-- 弹性布局 -->
<div class="flex items-center justify-between">

<!-- 网格布局 -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

<!-- 响应式设计 -->
<div class="text-base md:text-lg lg:text-xl">
```

### 间距类

```html
<!-- 边距 -->
<div class="m-4 mt-2 mr-6 mb-8 ml-12">
<div class="p-4 px-6 py-8">

<!-- 间距统一 -->
<div class="space-y-4">  <!-- 垂直间距 -->
<div class="space-x-4">  <!-- 水平间距 -->
```

### 文字样式

```html
<!-- 字体大小 -->
<p class="text-xs sm:text-sm md:text-base lg:text-lg">

<!-- 字体粗细 -->
<p class="font-light normal medium semibold bold">

<!-- 文字颜色 -->
<p class="text-gray-500 text-red-600 text-primary-700">
```

### 背景样式

```html
<!-- 背景色 -->
<div class="bg-white bg-gray-50 bg-primary-600">

<!-- 渐变背景 -->
<div class="bg-gradient-to-r from-blue-400 to-purple-500">

<!-- 背景图片 -->
<div class="bg-cover bg-center">
```

### 边框样式

```html
<!-- 边框 -->
<div class="border border-t border-r-2 border-b-4 border-l-0">

<!-- 圆角 -->
<div class="rounded rounded-sm rounded-md rounded-lg rounded-xl rounded-full">

<!-- 阴影 -->
<div class="shadow-sm shadow shadow-md shadow-lg shadow-xl">
```

### 交互类

```html
<!-- 悬停效果 -->
<button class="hover:bg-blue-600 hover:text-white">

<!-- 焦点样式 -->
<input class="focus:outline-none focus:ring-2 focus:ring-blue-500">

<!-- 过渡动画 -->
<div class="transition-all duration-300 ease-in-out">

<!-- 变换 -->
<div class="transform hover:scale-105 hover:-translate-y-1">
```

## 集成 UI 框架（可选）

如需集成 Element Plus：

```bash
npm install element-plus
```

然后在 `main.js` 中：

```js
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

app.use(ElementPlus)
```

如需集成 Naive UI：

```bash
npm install naive-ui
```

## 浏览器支持

- Chrome >= 87
- Firefox >= 78
- Safari >= 13
- Edge >= 88

## 贡献指南

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License

## 最佳实践

### 组件开发

1. **使用 `<script setup>` 语法**
2. **使用组合式函数封装逻辑**
3. **合理使用 Props 和 Emits**
4. **编写清晰的文档注释**
5. **遵循命名规范**（PascalCase 组件，camelCase 函数）

### 样式开发

1. **优先使用 TailwindCSS 类**
2. **复杂样式可使用 SCSS**
3. **避免内联样式**
4. **保持组件样式隔离**

### 状态管理

对于简单项目，推荐使用：
- `ref` 和 `reactive` 管理组件状态
- `provide`/`inject` 管理跨层级状态
- 组合式函数封装复杂逻辑

对于大型项目，建议集成：
- Pinia（官方推荐）
- Vuex（Vue 3 兼容版本）

## 常见问题

### Q: 如何添加新页面？

A: 1. 在 `src/views/` 创建新的 `.vue` 文件
   2. 在 `src/router/index.js` 中添加路由配置
   3. 在导航菜单中添加链接

### Q: 如何使用环境变量？

A: 1. 在项目根目录创建 `.env` 文件
   2. 使用 `VITE_` 前缀定义变量
   3. 在代码中使用 `import.meta.env.VITE_XXX` 访问

### Q: 如何配置代理？

A: 在 `vite.config.js` 中配置：

```js
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      }
    }
  }
})
```

### Q: 如何部署？

A: 1. 运行 `npm run build`
   2. 将 `dist` 目录部署到服务器
   3. 或使用平台上架部署（Vercel、Netlify 等）

## 更新日志

### v1.0.0

- 初始版本发布
- 集成 Vue 3 + Vite + TailwindCSS
- 提供完整的示例代码和组件
- 支持路由和组合式 API
- 配置开发环境（ESLint、Prettier）

---

**享受开发！如果你对当前项目有任何问题，欢迎提交 Issue。**
