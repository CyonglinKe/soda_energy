// main.js
import { createApp } from 'vue' // 創建 Vue 應用
import { createPinia } from 'pinia' // 創建 Pinia 實例
import './style.css'         // 引入 style.css
import App from './App.vue' // 引入 App.vue
import router from './router' // 引入 router
import './assets/css/main.css' // 引入 main.css

// 創建 Vue 應用實例
const app = createApp(App)

// 使用 Pinia 狀態管理
app.use(createPinia())

// 使用 Vue Router 路由
app.use(router)

// 掛載到 DOM
app.mount('#app')