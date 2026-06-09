# Vue3 联动系统

## 1. How to Run

### 开发模式
```bash
cd frontend-admin
npm install
npm run dev
```

### Docker 运行
```bash
docker compose up -d --build
```
访问应用：`http://localhost:8081`

## 2. Services

- **前端**: 基于 Vue 3 的应用，通过 Nginx 提供服务（端口 8081）
  - 使用 Vue 3、TypeScript、Element Plus、Pinia、Vue Router 构建
  - 实现了侧边栏、面包屑、顶部导航栏和主视图之间的完整联动
  - 支持响应式布局，适配不同屏幕尺寸

### 主要功能模块

| 模块 | 功能 | 操作 |
|------|------|------|
| 产品能力视图 | 产品统计、产品列表 | 导出、刷新、筛选（使用率/状态）、搜索 |
| 产品运营视图 | 客户运营、场景运营 | 导出、刷新、筛选 |
| 产品生产视图 | 生产任务统计、任务列表 | 导出、刷新、时间筛选 |
| 产品服务视图 | 服务概览、服务列表 | 刷新、筛选（状态/服务类型） |
| 产品经营视图 | 营收统计、产品排名 | 导出、刷新、筛选（营收/增长率）、搜索 |
| 五层能力视图 | 能力架构、能力列表 | 导出、刷新、搜索 |
| 用户中心 | 个人中心、账号设置、帮助中心 | - |

### 筛选与搜索功能

- 筛选弹窗：点击"应用筛选"后才过滤数据，支持重置
- 搜索弹窗：点击"搜索"后才过滤数据，支持清空
- 应用筛选/搜索后显示 loading 状态，然后展示结果

### UI 特性

- Dialog Header 使用主题色渐变背景，标题和关闭图标为白色
- 操作按钮统一放在列表卡片 header 右边
- 响应式适配：大屏（>1365px）隐藏页面内操作按钮

## 3. 测试账号

- **用户名**: `admin`
- **密码**: `admin123`
- **角色**: 集团管总（完整权限）

## 4. 题目内容
侧边栏 - 主页面 - 面包屑 - menubar 联动前端实现方案（Vue3+TS）核心结论基于 Vue3 + TypeScript + Element Plus，以路由为核心联动枢纽，通过 Pinia 管理全局状态，实现侧边栏菜单选中、主页面组件加载、面包屑路径生成、menubar 状态同步的全链路联动，同时适配权限控制与响应式布局。一、技术选型与核心依赖依赖名称 	 版本要求 	 核心作用Vue 	 3.3+ 	 核心框架TypeScript 	 5.0+ 	 类型安全保障Element Plus 	 2.4+ 	 组件库（菜单、面包屑、按钮等）Pinia 	 2.1+ 	 全局状态管理（菜单、用户、权限）Vue Router 	 4.2+ 	 路由管理与联动核心SCSS 	 1.60+ 	 样式预处理（响应式、主题适配）二、整体联动逻辑设计2.1 联动核心原理以 Vue Router 路由变化 为触发点，所有组件通过监听路由变化同步状态：点击侧边栏菜单 → 触发路由跳转 → 路由守卫更新 Pinia 中当前选中菜单状态；路由变化后 → 面包屑解析路由路径生成导航项 → 主页面加载对应视图组件 → menubar 显示当前视图操作按钮；面包屑点击 → 触发路由跳转 → 侧边栏同步高亮对应菜单 → 主页面切换组件。2.2 状态管理设计（Pinia）定义全局状态存储，统一管理联动所需数据：typescript运行// src/store/appStore.tsimport { defineStore } from 'pinia';import { RouteRecordRaw } from 'vue-router';export interface AppState {sidebarCollapse: boolean; // 侧边栏折叠状态activeMenu: string; // 当前选中菜单路由路径permissionRoutes: RouteRecordRaw[]; // 基于权限过滤后的路由}export const useAppStore = defineStore('app', {state: (): AppState => ({sidebarCollapse: false,activeMenu: '/product-ability', // 默认选中产品能力视图（主视图）permissionRoutes: []}),actions: {// 切换侧边栏折叠状态toggleSidebarCollapse() {this.sidebarCollapse = !this.sidebarCollapse;},// 更新当前选中菜单setActiveMenu(path: string) {this.activeMenu = path;},// 设置权限路由setPermissionRoutes(routes: RouteRecordRaw[]) {this.permissionRoutes = routes;}}});2.3 路由配置设计（核心联动载体）路由配置包含菜单名称、图标、权限、面包屑文本等元信息，为所有组件提供联动数据：typescript运行// src/router/routes.tsimport { RouteRecordRaw } from 'vue-router';import {DashboardOutlined,UserOutlined,SettingOutlined,ProductOutlined,OperationOutlined,FactoryOutlined,ServiceOutlined,BusinessOutlined} from '@element-plus/icons-vue';// 路由元信息类型定义export interface RouteMeta {title: string; // 菜单名称、面包屑文本icon?: Component; // 侧边栏菜单图标requiresAuth?: boolean; // 是否需要权限roles?: string[]; // 可访问角色（集团管总、省公司管理员等）hidden?: boolean; // 是否隐藏菜单menubarActions?: string[]; // 当前视图对应的menubar操作按钮（如['export','refresh']）}// 扩展路由类型declare module 'vue-router' {interface RouteMeta extends RouteMeta {}}// 基础路由（无需权限）export const constantRoutes: RouteRecordRaw[] = [{path: '/login',name: 'Login',component: () => import('@/views/login/Login.vue'),meta: { hidden: true }},{path: '/',redirect: '/product-ability',meta: { hidden: true }}];// 业务路由（需权限控制）export const asyncRoutes: RouteRecordRaw[] = [{path: '/product-ability',name: 'ProductAbility',component: () => import('@/views/productAbility/ProductAbility.vue'),meta: {title: '产品能力视图',icon: ProductOutlined,requiresAuth: true,roles: ['集团管总', '政企产品管理员', '省公司政企产品管理员', '地市政企产品管理员'],menubarActions: ['export', 'refresh', 'chart-switch']}},{path: '/product-operation',name: 'ProductOperation',component: () => import('@/views/productOperation/ProductOperation.vue'),meta: {title: '产品运营视图',icon: OperationOutlined,requiresAuth: true,roles: ['集团管总', '政企产品管理员', '省公司政企产品管理员', '战客运营管理员', '商客运营管理员'],menubarActions: ['export', 'refresh', 'filter']},children: [{path: 'customer-operation',name: 'CustomerOperation',component: () => import('@/views/productOperation/CustomerOperation.vue'),meta: {title: '客户运营板块',roles: ['集团管总', '政企产品管理员', '省公司政企产品管理员', '战客运营管理员', '商客运营管理员']}},{path: 'scene-operation',name: 'SceneOperation',component: () => import('@/views/productOperation/SceneOperation.vue'),meta: {title: '高价值高频场景板块',roles: ['集团管总', '政企产品管理员', '省公司政企产品管理员']}}]},{path: '/product-production',name: 'ProductProduction',component: () => import('@/views/productProduction/ProductProduction.vue'),meta: {title: '产品生产视图',icon: FactoryOutlined,requiresAuth: true,roles: ['集团管总', '政企产品管理员', '省公司政企产品管理员', '地市政企产品管理员'],menubarActions: ['export', 'refresh', 'date-filter']}},{path: '/product-service',name: 'ProductService',component: () => import('@/views/productService/ProductService.vue'),meta: {title: '产品服务视图',icon: ServiceOutlined,requiresAuth: true,roles: ['集团管总', '政企产品管理员', '产品负责人'],menubarActions: ['refresh', 'filter']}},{path: '/product-business',name: 'ProductBusiness',component: () => import('@/views/productBusiness/ProductBusiness.vue'),meta: {title: '产品经营视图',icon: BusinessOutlined,requiresAuth: true,roles: ['集团管总', '政企产品管理员', '行业经理', '属地运营人员'],menubarActions: ['export', 'refresh', 'rank']}},{path: '/five-layer-ability',name: 'FiveLayerAbility',component: () => import('@/views/fiveLayerAbility/FiveLayerAbility.vue'),meta: {title: '五层能力视图',icon: SettingOutlined,requiresAuth: true,roles: ['集团管总', '政企产品管理员', '总部领导', '能力提供方'],menubarActions: ['export', 'refresh', 'search']}}];三、核心组件实现3.1 侧边栏组件（Sidebar）功能亮点基于权限动态渲染菜单联动路由高亮当前项支持折叠 / 展开（响应式适配）多级菜单嵌套支持vue<!-- src/components/layout/Sidebar.vue --><template><div class="sidebar-container" :class="{ 'collapsed': appStore.sidebarCollapse }"><el-menu:default-active="appStore.activeMenu":collapse="appStore.sidebarCollapse":unique-opened="true"class="sidebar-menu"background-color="#fff"text-color="#4E5969"active-text-color="#0091D5"@select="handleMenuSelect"><!-- 动态渲染权限路由菜单 --><template v-for="route in appStore.permissionRoutes" :key="route.path"><!-- 无children的一级菜单 --><el-menu-itemv-if="!route.children || route.children.length === 0":index="route.path"><component :is="route.meta.icon" class="menu-icon" /><template #title>{{ route.meta.title }}</template></el-menu-item><!-- 有children的多级菜单 --><el-sub-menu v-else :index="route.path"><template #title><component :is="route.meta.icon" class="menu-icon" /><span>{{ route.meta.title }}</span></template><el-menu-itemv-for="childRoute in route.children":key="childRoute.path":index="childRoute.path">{{ childRoute.meta.title }}</el-menu-item></el-sub-menu></template></el-menu></div></template><script setup lang="ts">import { useRouter } from 'vue-router';import { useAppStore } from '@/store/appStore';import { Component } from 'vue';const router = useRouter();const appStore = useAppStore();// 菜单选中事件：跳转路由+更新当前选中状态const handleMenuSelect = (path: string) => {appStore.setActiveMenu(path);router.push(path);};</script><style scoped lang="scss">.sidebar-container {width: 220px;height: 100vh;border-right: 1px solid #E5E6EB;transition: width 0.3s ease;overflow: hidden;&.collapsed {width: 80px; // 折叠后宽度}}.sidebar-menu {height: 100%;border-right: none;}.menu-icon {width: 20px;height: 20px;}.el-sub-menu .el-menu-item {padding-left: 40px !important;}// 适配小屏设备@media (max-width: 1365px) {.sidebar-container {width: 80px;}.sidebar-container:not(.collapsed) {width: 220px;position: fixed;z-index: 100;background: #fff;}}</style>3.2 面包屑组件（Breadcrumb）功能亮点基于路由 matched 数组自动生成路径支持多级路由嵌套适配点击面包屑项回溯跳转无路由元信息时自动降级显示vue<!-- src/components/layout/Breadcrumb.vue --><template><el-breadcrumb class="breadcrumb-container" separator=">"><el-breadcrumb-itemv-for="(item, index) in breadcrumbItems":key="index":to="item.path"class="breadcrumb-item">{{ item.title }}</el-breadcrumb-item></el-breadcrumb></template><script setup lang="ts">import { ref, watch } from 'vue';import { useRoute } from 'vue-router';import { RouteLocationMatched } from 'vue-router';const route = useRoute();const breadcrumbItems = ref<Array<{ path: string; title: string }>>([]);// 解析路由生成面包屑项const resolveBreadcrumb = (matched: RouteLocationMatched[]) => {return matched.filter(item => item.meta && item.meta.title) // 过滤无标题的路由.map(item => ({path: item.path,title: item.meta.title as string}));};// 监听路由变化，更新面包屑watch(() => route.matched,(newMatched) => {breadcrumbItems.value = resolveBreadcrumb(newMatched);},{ immediate: true });</script><style scoped lang="scss">.breadcrumb-container {height: 40px;line-height: 40px;padding: 0 20px;border-bottom: 1px solid #E5E6EB;background: #fff;}.breadcrumb-item {color: #4E5969;cursor: pointer;&:hover {color: #0091D5;}&:last-child {color: #0091D5;font-weight: 600;cursor: default;}}</style>3.3 Menubar 组件（顶部导航）功能亮点显示系统名称与当前视图操作按钮（动态渲染）展示用户信息（基于 Pinia 存储）支持退出登录、帮助中心等全局操作与当前路由联动，显示对应视图的专属操作vue<!-- src/components/layout/Menubar.vue --><template><div class="menubar-container"><!-- 左侧系统名称 --><div class="menubar-left"><h1 class="system-name">中国移动政企数智化平台</h1></div><!-- 中间操作按钮（根据当前路由动态渲染） --><div class="menubar-middle"><el-buttonv-for="action in currentMenubarActions":key="action"size="small"type="text"icon="el-icon--right"@click="handleActionClick(action)"><component :is="getActionIcon(action)" class="action-icon" /><span class="action-text">{{ getActionText(action) }}</span></el-button></div><!-- 右侧用户信息与操作 --><div class="menubar-right"><el-dropdown trigger="click" placement="bottom"><div class="user-info"><el-avatar :size="32" icon="UserOutlined" /><span class="user-name">{{ userStore.userName }}</span><el-icon class="dropdown-icon">ArrowDown</el-icon></div><template #dropdown><el-dropdown-menu><el-dropdown-item icon="UserOutlined">个人中心</el-dropdown-item><el-dropdown-item icon="SettingOutlined">账号设置</el-dropdown-item><el-dropdown-item icon="QuestionFilled">帮助中心</el-dropdown-item><el-dropdown-item icon="Logout" @click="handleLogout">退出登录</el-dropdown-item></el-dropdown-menu></template></el-dropdown></div></div></template><script setup lang="ts">import { ref, watch } from 'vue';import { useRoute, useRouter } from 'vue-router';import { useUserStore } from '@/store/userStore';import {DownloadOutlined,RefreshOutlined,FilterOutlined,CalendarOutlined,SearchOutlined,ArrowDown,UserOutlined,SettingOutlined,QuestionFilled,Logout} from '@element-plus/icons-vue';const route = useRoute();const router = useRouter();const userStore = useUserStore();// 操作按钮映射：actionKey -> 图标/文本const actionMap = {export: { icon: DownloadOutlined, text: '导出数据' },refresh: { icon: RefreshOutlined, text: '刷新' },'chart-switch': { icon: 'el-icon-s-data', text: '图表切换' },filter: { icon: FilterOutlined, text: '筛选' },'date-filter': { icon: CalendarOutlined, text: '时间筛选' },rank: { icon: 'el-icon-sort', text: '排名' },search: { icon: SearchOutlined, text: '搜索' }};const currentMenubarActions = ref<string[]>([]);// 获取当前路由的操作按钮const getCurrentActions = () => {return route.meta.menubarActions || [];};// 操作按钮点击事件const handleActionClick = (action: string) => {// 可根据action类型触发不同逻辑，这里以导出为例switch (action) {case 'export':// 触发主页面导出事件（通过全局事件总线或Pinia）window.dispatchEvent(new CustomEvent('menubar:export'));break;case 'refresh':window.dispatchEvent(new CustomEvent('menubar:refresh'));break;default:window.dispatchEvent(new CustomEvent(`menubar:${action}`));}};// 获取操作按钮图标const getActionIcon = (action: string) => {return actionMap[action as keyof typeof actionMap]?.icon || DownloadOutlined;};// 获取操作按钮文本const getActionText = (action: string) => {return actionMap[action as keyof typeof actionMap]?.text || '操作';};// 退出登录const handleLogout = () => {userStore.logout(); // 清除用户信息router.push('/login'); // 跳转登录页};// 监听路由变化，更新操作按钮watch(() => route.meta.menubarActions,() => {currentMenubarActions.value = getCurrentActions();},{ immediate: true });</script><style scoped lang="scss">.menubar-container {height: 64px;display: flex;align-items: center;justify-content: space-between;padding: 0 20px;background: #fff;border-bottom: 1px solid #E5E6EB;box-shadow: 0 2px 4px rgba(0,0,0,0.05);}.menubar-left {.system-name {font-size: 18px;font-weight: 600;color: #0091D5;margin: 0;}}.menubar-middle {display: flex;gap: 20px;.action-icon {margin-right: 4px;}.action-text {font-size: 14px;}}.menubar-right {display: flex;align-items: center;gap: 12px;.user-info {display: flex;align-items: center;gap: 8px;cursor: pointer;}.user-name {font-size: 14px;color: #4E5969;}.dropdown-icon {font-size: 12px;color: #86909C;}}// 适配小屏设备@media (max-width: 1365px) {.menubar-middle {display: none;}}</style>3.4 主页面容器（Layout）整合四大组件，实现布局与联动：vue<!-- src/components/layout/Layout.vue --><template><div class="layout-container"><!-- Menubar 顶部导航 --><Menubar /><div class="layout-body"><!-- 侧边栏 --><Sidebar /><!-- 主内容区 --><div class="main-content"><!-- 面包屑 --><Breadcrumb /><!-- 视图组件（路由出口） --><router-view class="view-content" /></div></div></div></template><script setup lang="ts">import Sidebar from './Sidebar.vue';import Breadcrumb from './Breadcrumb.vue';import Menubar from './Menubar.vue';</script><style scoped lang="scss">.layout-container {width: 100%;height: 100vh;overflow: hidden;background: #F5F7FA;}.layout-body {display: flex;height: calc(100vh - 64px);overflow: hidden;}.main-content {flex: 1;display: flex;flex-direction: column;overflow: auto;}.view-content {flex: 1;padding: 20px;overflow: auto;}</style>四、联动关键逻辑处理4.1 权限路由过滤在路由守卫中根据用户角色过滤路由，同步更新侧边栏菜单：typescript运行// src/router/guard.tsimport { Router } from 'vue-router';import { useAppStore } from '@/store/appStore';import { useUserStore } from '@/store/userStore';import { asyncRoutes } from './routes';// 过滤有权限的路由const filterPermissionRoutes = (routes: any[], roles: string[]) => {const result: any[] = [];routes.forEach(route => {const tempRoute = { ...route };// 检查路由是否有权限if (tempRoute.meta && tempRoute.meta.roles) {if (roles.some(role => tempRoute.meta.roles.includes(role))) {// 递归过滤子路由if (tempRoute.children) {tempRoute.children = filterPermissionRoutes(tempRoute.children, roles);}result.push(tempRoute);}}});return result;};export const setupRouteGuard = (router: Router) => {const appStore = useAppStore();const userStore = useUserStore();// 路由前置守卫router.beforeEach((to, from, next) => {const token = userStore.token;// 未登录跳转登录页if (!token && to.path !== '/login') {next('/login');return;}// 已登录且有权限路由未初始化，过滤路由if (token && appStore.permissionRoutes.length === 0) {const permissionRoutes = filterPermissionRoutes(asyncRoutes, userStore.roles);appStore.setPermissionRoutes(permissionRoutes);// 动态添加路由permissionRoutes.forEach(route => {router.addRoute(route);});// 重新跳转当前路由（确保路由已添加）next({ ...to, replace: true });return;}// 更新当前选中菜单appStore.setActiveMenu(to.path);next();});};4.2 主页面与 Menubar 联动主页面监听 Menubar 触发的全局事件，响应操作：vue<!-- 示例：产品能力视图主页面 --><template><!-- 视图内容 --></template><script setup lang="ts">// 监听Menubar导出事件window.addEventListener('menubar:export', handleExport);// 监听Menubar刷新事件window.addEventListener('menubar:refresh', handleRefresh);// 导出数据逻辑const handleExport = () => {// 调用导出接口...};// 刷新数据逻辑const handleRefresh = () => {// 重新请求数据...};// 组件卸载时移除事件监听onUnmounted(() => {window.removeEventListener('menubar:export', handleExport);window.removeEventListener('menubar:refresh', handleRefresh);});</script>五、响应式适配与兼容性侧边栏适配：屏幕宽度 ≤1365px 时默认折叠，点击展开后悬浮显示（避免遮挡主内容）；Menubar 适配：小屏设备隐藏中间操作按钮，通过主页面内部筛选栏替代；浏览器兼容：支持 Chrome ≥88、Edge ≥88、Firefox ≥90，IE11 降级显示核心功能；滚动优化：主内容区独立滚动，避免整体页面滚动导致组件错位。

### 技术栈

| 依赖 | 版本 | 用途 |
|------|------|------|
| Vue | 3.3+ | 核心框架 |
| TypeScript | 5.0+ | 类型安全 |
| Element Plus | 2.4+ | UI 组件库 |
| Pinia | 2.1+ | 状态管理 |
| Vue Router | 4.2+ | 路由管理 |
| SCSS | 1.60+ | 样式预处理 |

### 核心联动逻辑

以 Vue Router 路由变化为触发点，所有组件通过监听路由变化同步状态：

1. 点击侧边栏菜单 → 触发路由跳转 → 更新 Pinia 中当前选中菜单状态
2. 路由变化后 → 面包屑解析路由路径 → 主页面加载视图组件 → Menubar 显示操作按钮
3. 面包屑点击 → 触发路由跳转 → 侧边栏同步高亮 → 主页面切换组件
4. Menubar 操作按钮点击 → 触发全局事件 → 主页面响应（导出、刷新、筛选、搜索）

### 项目结构

```
frontend-admin/
├── src/
│   ├── assets/                       # 静态资源
│   ├── components/
│   │   └── layout/
│   │       ├── Breadcrumb.vue        # 面包屑导航
│   │       ├── Layout.vue            # 主布局容器（响应式适配）
│   │       ├── Menubar.vue           # 顶部导航栏
│   │       └── Sidebar.vue           # 侧边栏（含汉堡菜单）
│   ├── router/
│   │   ├── guard.ts                  # 权限路由守卫
│   │   ├── index.ts                  # 路由实例
│   │   └── routes.ts                 # 路由定义（含元信息）
│   ├── store/
│   │   ├── appStore.ts               # 应用状态（侧边栏、权限路由、响应式）
│   │   └── userStore.ts              # 用户状态（Token、角色）
│   ├── styles/
│   │   └── variables.scss            # 全局样式变量
│   ├── utils/
│   │   ├── errorHandler.ts           # 错误处理
│   │   ├── export.ts                 # CSV 导出工具
│   │   ├── logger.ts                 # 日志工具
│   │   ├── menubarActions.ts         # 菜单操作事件
│   │   └── route-loader.ts           # 路由加载器
│   ├── views/
│   │   ├── fiveLayerAbility/
│   │   │   └── FiveLayerAbility.vue  # 五层能力视图
│   │   ├── login/
│   │   │   └── Login.vue             # 登录页面
│   │   ├── productAbility/
│   │   │   └── ProductAbility.vue    # 产品能力视图（含图表切换）
│   │   ├── productBusiness/
│   │   │   └── ProductBusiness.vue   # 产品经营视图
│   │   ├── productOperation/
│   │   │   ├── CustomerOperation.vue # 客户运营板块（含筛选）
│   │   │   ├── ProductOperation.vue  # 产品运营视图
│   │   │   └── SceneOperation.vue    # 场景运营板块
│   │   ├── productProduction/
│   │   │   └── ProductProduction.vue # 产品生产视图
│   │   ├── productService/
│   │   │   └── ProductService.vue    # 产品服务视图
│   │   └── user/
│   │       ├── Help.vue              # 帮助中心
│   │       ├── Profile.vue           # 个人中心
│   │       └── Settings.vue          # 账号设置
│   ├── App.vue                       # 根组件
│   ├── env.d.ts                      # 类型声明
│   ├── main.ts                       # 入口文件（含中文语言包）
│   └── style.scss                    # 全局样式（含 Dialog 样式）
├── Dockerfile                        # Docker 构建配置
├── index.html                        # HTML 入口
├── package.json                      # 依赖配置
├── tsconfig.json                     # TypeScript 配置
└── vite.config.ts                    # Vite 构建配置
```

### 已实现功能

- **动态侧边栏**: 基于权限路由渲染，支持折叠，汉堡菜单在侧边栏头部
- **响应式适配**: 小屏（≤1365px）侧边栏自动隐藏，悬浮显示，遮罩层点击关闭
- **面包屑导航**: 从路由元信息自动生成，支持点击跳转
- **顶部导航栏**: 系统名称、动态操作按钮、用户下拉菜单，固定在顶部
- **权限控制**: 路由守卫根据用户角色过滤路由
- **筛选功能**: 弹窗式筛选，点击应用后过滤，支持 loading 和重置
- **搜索功能**: 弹窗式搜索，点击搜索后过滤，支持清空
- **图表切换**: 产品能力视图支持表格/图表视图切换
- **数据导出**: 支持 CSV 格式导出
- **中文语言包**: Element Plus 使用中文（表格空数据显示"暂无数据"）
