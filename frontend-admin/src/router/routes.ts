import { RouteRecordRaw } from 'vue-router';
import {
  Setting,
  Goods,
  Operation,
  OfficeBuilding,
  Service,
  TrendCharts
} from '@element-plus/icons-vue';
// Use lazy loading for Layout to avoid initialization order issues
const Layout = () => import('@/components/layout/Layout.vue');

// Define RouteMeta interface
export interface RouteMeta {
  title: string;
  icon?: any;
  requiresAuth?: boolean;
  roles?: string[];
  hidden?: boolean;
  menubarActions?: string[];
}

declare module 'vue-router' {
  interface RouteMeta {
    title?: string;
    icon?: any;
    requiresAuth?: boolean;
    roles?: string[];
    hidden?: boolean;
    menubarActions?: string[];
  }
}

export const constantRoutes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/Login.vue'),
    meta: { hidden: true }
  },
  {
    path: '/',
    redirect: '/login',
    meta: { hidden: true }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/error/NotFound.vue'),
    meta: { hidden: true }
  }
];

export const asyncRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Layout',
    component: Layout, // Lazy loaded Layout component
    redirect: '/product-ability',
    meta: { hidden: true, requiresAuth: true }, // The root layout route isn't a menu item itself
    children: [
        {
            path: '/product-ability',
            name: 'ProductAbility',
            component: () => import('@/views/productAbility/ProductAbility.vue'),
            meta: {
            title: '产品能力视图',
            icon: Goods,
            requiresAuth: true,
            roles: ['集团管总', '政企产品管理员', '省公司政企产品管理员', '地市政企产品管理员'],
            menubarActions: ['export', 'refresh', 'chart-switch']
            }
        },
        {
            path: '/product-operation',
            name: 'ProductOperation',
            component: () => import('@/views/productOperation/ProductOperation.vue'),
            meta: {
            title: '产品运营视图',
            icon: Operation,
            requiresAuth: true,
            roles: ['集团管总', '政企产品管理员', '省公司政企产品管理员', '战客运营管理员', '商客运营管理员'],
            menubarActions: ['export', 'refresh', 'filter']
            },
            children: [
                {
                    path: '/product-operation/customer-operation',
                    name: 'CustomerOperation',
                    component: () => import('@/views/productOperation/CustomerOperation.vue'),
                    meta: {
                    title: '客户运营板块',
                    roles: ['集团管总', '政企产品管理员', '省公司政企产品管理员', '战客运营管理员', '商客运营管理员']
                    }
                },
                {
                    path: '/product-operation/scene-operation',
                    name: 'SceneOperation',
                    component: () => import('@/views/productOperation/SceneOperation.vue'),
                    meta: {
                    title: '高价值高频场景板块',
                    roles: ['集团管总', '政企产品管理员', '省公司政企产品管理员'],
                    menubarActions: [] // 明确设置为空数组，不显示菜单栏按钮
                    }
                }
            ]
        },
        {
            path: '/product-production',
            name: 'ProductProduction',
            component: () => import('@/views/productProduction/ProductProduction.vue'),
            meta: {
            title: '产品生产视图',
            icon: OfficeBuilding,
            requiresAuth: true,
            roles: ['集团管总', '政企产品管理员', '省公司政企产品管理员', '地市政企产品管理员'],
            menubarActions: ['export', 'refresh', 'date-filter']
            }
        },
        {
            path: '/product-service',
            name: 'ProductService',
            component: () => import('@/views/productService/ProductService.vue'),
            meta: {
            title: '产品服务视图',
            icon: Service,
            requiresAuth: true,
            roles: ['集团管总', '政企产品管理员', '产品负责人'],
            menubarActions: ['refresh', 'filter']
            }
        },
        {
            path: '/product-business',
            name: 'ProductBusiness',
            component: () => import('@/views/productBusiness/ProductBusiness.vue'),
            meta: {
            title: '产品经营视图',
            icon: TrendCharts,
            requiresAuth: true,
            roles: ['集团管总', '政企产品管理员', '行业经理', '属地运营人员'],
            menubarActions: ['export', 'refresh', 'rank']
            }
        },
        {
            path: '/five-layer-ability',
            name: 'FiveLayerAbility',
            component: () => import('@/views/fiveLayerAbility/FiveLayerAbility.vue'),
            meta: {
            title: '五层能力视图',
            icon: Setting,
            requiresAuth: true,
            roles: ['集团管总', '政企产品管理员', '总部领导', '能力提供方'],
            menubarActions: ['export', 'refresh', 'search']
            }
        },
        {
            path: '/user/profile',
            name: 'UserProfile',
            component: () => import('@/views/user/Profile.vue'),
            meta: {
            title: '个人中心',
            requiresAuth: true,
            hidden: true
            }
        },
        {
            path: '/user/settings',
            name: 'UserSettings',
            component: () => import('@/views/user/Settings.vue'),
            meta: {
            title: '账号设置',
            requiresAuth: true,
            hidden: true
            }
        },
        {
            path: '/user/help',
            name: 'UserHelp',
            component: () => import('@/views/user/Help.vue'),
            meta: {
            title: '帮助中心',
            requiresAuth: true,
            hidden: true
            }
        },
        {
            path: '/:pathMatch(.*)*',
            name: 'NotFound',
            component: () => import('@/views/error/NotFound.vue'),
            meta: {
            title: '页面未找到',
            hidden: true
            }
        }
    ]
  }
];
