import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { setupRouteGuard } from './router/guard'
import { setupGlobalErrorHandler } from './utils/errorHandler'
import { logger } from './utils/logger'
import './style.scss'

const app = createApp(App)

// Setup global error handler first
setupGlobalErrorHandler()
logger.info('Application starting...')

// Register Element Plus Icons
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

// Initialize Pinia first
const pinia = createPinia()
app.use(pinia)

// Then setup router
app.use(router)
app.use(ElementPlus, {
  locale: zhCn,
  // 配置全局消息位置，确保在右上角且不遮挡header
  message: {
    offset: 80, // 距离顶部80px（header高度64px + 16px间距）
    position: 'top-right', // 右上角位置
    appendTo: 'body'
  },
  notification: {
    offset: 80, // 距离顶部80px
    position: 'top-right', // 右上角位置
    appendTo: 'body'
  }
})

// Setup Route Guard after Pinia and Router are initialized
setupRouteGuard(router)

window.addEventListener('storage', async (event) => {
  if (event.key === 'token' && !event.newValue) {
    const { useUserStore } = await import('@/store/userStore')
    const userStore = useUserStore()
    if (userStore.token) {
      userStore.logout()
    }
    router.push('/login')
  }
})

app.mount('#app')

logger.info('Application mounted successfully')
