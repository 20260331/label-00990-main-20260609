<template>
  <div class="sidebar-container" :class="{ 'collapsed': appStore.sidebarCollapse }">
    <el-menu
      ref="menuRef"
      :default-active="appStore.activeMenu"
      :default-openeds="openedMenus"
      :collapse="appStore.sidebarCollapse"
      :collapse-transition="false"
      :unique-opened="false"
      class="sidebar-menu"
      background-color="#fff"
      text-color="#4E5969"
      active-text-color="#0091D5"
      @select="handleMenuSelect"
      @open="handleMenuOpen"
      @close="handleMenuClose"
    >
      <template v-for="route in appStore.permissionRoutes" :key="route.path">
        <!-- Single Level -->
        <el-menu-item
          v-if="!route.children || route.children.length === 0"
          :index="route.path"
        >
          <el-icon v-if="route.meta?.icon">
            <component :is="route.meta.icon" />
          </el-icon>
          <template #title>{{ route.meta?.title }}</template>
        </el-menu-item>

        <!-- Nested Level -->
        <el-sub-menu v-else :index="route.path">
          <template #title>
             <el-icon v-if="route.meta?.icon">
              <component :is="route.meta.icon" />
            </el-icon>
            <span>{{ route.meta?.title }}</span>
          </template>
          <el-menu-item
            v-for="childRoute in route.children"
            :key="childRoute.path"
            :index="childRoute.path"
          >
            {{ childRoute.meta?.title }}
          </el-menu-item>
        </el-sub-menu>
      </template>
    </el-menu>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAppStore } from '@/store/appStore';
import { logger } from '@/utils/logger';
import { errorHandler, ErrorType } from '@/utils/errorHandler';

const router = useRouter();
const route = useRoute();
const appStore = useAppStore();
const menuRef = ref();

// 存储展开的菜单
const openedMenus = ref<string[]>([]);

// 初始化时根据当前路由设置展开的菜单
const initOpenedMenus = () => {
  const currentPath = route.path;

  for (const r of appStore.permissionRoutes) {
    if (r.children && r.children.length > 0) {
      for (const child of r.children) {
        if (child.path === currentPath || currentPath.startsWith(child.path)) {
          if (!openedMenus.value.includes(r.path)) {
            openedMenus.value.push(r.path);
          }
          break;
        }
      }
    }
  }
};

// 菜单展开事件
const handleMenuOpen = (index: string) => {
  if (!openedMenus.value.includes(index)) {
    openedMenus.value.push(index);
  }
};

// 菜单关闭事件
const handleMenuClose = (index: string) => {
  const idx = openedMenus.value.indexOf(index);
  if (idx > -1) {
    openedMenus.value.splice(idx, 1);
  }
};

// 监听路由变化，确保当前路由的父菜单展开
watch(() => route.path, () => {
  initOpenedMenus();
}, { immediate: true });

// 监听权限路由变化
watch(() => appStore.permissionRoutes, () => {
  if (appStore.permissionRoutes.length > 0) {
    initOpenedMenus();
  }
}, { immediate: true });

/**
 * 解析路径，确保路径格式正确
 * @param path 原始路径
 * @param parentPath 父路径（用于相对路径解析）
 * @returns 解析后的绝对路径
 */
const resolvePath = (path: string, parentPath?: string): string => {
  // 如果已经是绝对路径（以 / 开头），直接使用
  if (path.startsWith('/')) {
    // 清理双斜杠和末尾斜杠
    return path.replace(/\/+/g, '/').replace(/\/$/, '') || '/';
  }

  // 相对路径处理
  if (parentPath) {
    // 确保父路径以 / 结尾
    const normalizedParent = parentPath.endsWith('/') ? parentPath : `${parentPath}/`;
    const resolved = `${normalizedParent}${path}`;
    return resolved.replace(/\/+/g, '/').replace(/\/$/, '') || '/';
  }

  // 如果没有父路径，假设是根路径下的相对路径
  const resolved = `/${path}`;
  return resolved.replace(/\/+/g, '/').replace(/\/$/, '') || '/';
};

/**
 * 从路由配置中查找完整路径
 * @param routePath 路由路径
 * @returns 完整路径
 */
const findFullPath = (routePath: string): string => {
  // 查找路由配置中的完整路径
  const findInRoutes = (routes: any[], targetPath: string, parentPath = ''): string | null => {
    for (const route of routes) {
      const currentPath = resolvePath(route.path, parentPath);

      // 精确匹配
      if (currentPath === targetPath || route.path === targetPath) {
        return currentPath;
      }

      // 检查子路由
      if (route.children && route.children.length > 0) {
        const found = findInRoutes(route.children, targetPath, currentPath);
        if (found) {
          return found;
        }
      }
    }
    return null;
  };

  // 从权限路由中查找
  const fullPath = findInRoutes(appStore.permissionRoutes, routePath);
  if (fullPath) {
    return fullPath;
  }

  // 如果找不到，使用原始路径（已经是绝对路径）
  return resolvePath(routePath);
};

const handleMenuSelect = (index: string) => {
  try {
    // 解析路径，确保路径格式正确
    const resolvedPath = findFullPath(index);

    if (!resolvedPath) {
      logger.warn('Invalid menu path', { index, resolvedPath });
      errorHandler.handleError({
        type: ErrorType.ROUTE,
        message: '无效的菜单路径，请刷新页面重试',
        details: { path: index }
      }, false);
      return;
    }

    logger.debug('Menu selected', { originalPath: index, resolvedPath });

    // 更新活动菜单
    appStore.setActiveMenu(resolvedPath);

    // 导航到目标路径
    router.push(resolvedPath).catch((error) => {
      logger.error('Navigation failed', error);
      errorHandler.handleError({
        type: ErrorType.ROUTE,
        message: '页面跳转失败，请刷新页面重试',
        details: { path: resolvedPath },
        originalError: error instanceof Error ? error : undefined
      });
    });
  } catch (error) {
    logger.error('Error handling menu selection', error);
    errorHandler.handleError({
      type: ErrorType.UNKNOWN,
      message: '菜单选择处理失败',
      details: { path: index },
      originalError: error instanceof Error ? error : undefined
    }, false);
  }
};
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.sidebar-container {
  width: 220px;
  height: 100%;
  border-right: 1px solid $border-color-base;
  transition: width $transition-base;
  display: flex;
  flex-direction: column;
  background: $bg-color-white;
  box-shadow: $shadow-base;

  &.collapsed {
    width: 64px;
  }
}

.sidebar-menu {
  flex: 1;
  border-right: none;
  overflow-y: auto;
  overflow-x: hidden;
  padding: $spacing-sm 0;

  &:not(.el-menu--collapse) {
    width: 220px;
  }

  // 收起状态下隐藏文字
  &.el-menu--collapse {
    width: 64px;

    :deep(.el-menu-item) {
      span, .el-menu-item-title {
        display: none !important;
        opacity: 0 !important;
        width: 0 !important;
        height: 0 !important;
        overflow: hidden !important;
      }
    }

    :deep(.el-sub-menu__title) {
      span {
        display: none !important;
        opacity: 0 !important;
        width: 0 !important;
        height: 0 !important;
        overflow: hidden !important;
      }

      .el-sub-menu__icon-arrow {
        display: none !important;
      }
    }
  }

  // 菜单项交互增强
  :deep(.el-menu-item) {
    border-radius: $border-radius-base;
    transition: background-color 0.3s, color 0.3s;

    &:hover {
      background-color: $bg-color-hover;
    }

    &.is-active {
      background-color: rgba($color-primary, 0.1);
      color: $color-primary;
    }
  }

  :deep(.el-sub-menu__title) {
    border-radius: $border-radius-base;
    transition: background-color 0.3s, color 0.3s;

    &:hover {
      background-color: $bg-color-hover;
    }
  }
}
</style>
