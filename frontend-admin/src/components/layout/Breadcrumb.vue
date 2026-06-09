<template>
  <div class="breadcrumb-container">
    <!-- 汉堡菜单 -->
    <el-icon class="hamburger" @click="appStore.toggleSidebarCollapse">
      <Fold v-if="!appStore.sidebarCollapse" />
      <Expand v-else />
    </el-icon>
    
    <div class="breadcrumb-wrapper">
      <el-breadcrumb separator="/" class="breadcrumb-nav">
        <el-breadcrumb-item
          v-for="(item, index) in breadcrumbItems"
          :key="index"
          :to="getBreadcrumbLink(item, index)"
          class="breadcrumb-item"
        >
          <template v-if="index === 0">
            <el-icon class="item-icon"><House /></el-icon>
          </template>
          <span class="item-text">{{ item.title }}</span>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRoute, RouteLocationMatched } from 'vue-router';
import { House, Fold, Expand } from '@element-plus/icons-vue';
import { useAppStore } from '@/store/appStore';

const route = useRoute();
const appStore = useAppStore();
const breadcrumbItems = ref<Array<{ path: string; title: string; matched: RouteLocationMatched }>>([]);

const resolveBreadcrumb = (matched: RouteLocationMatched[]) => {
  return matched
    .filter(item => item.meta && item.meta.title)
    .map(item => ({
      path: item.path,
      title: item.meta.title as string,
      matched: item
    }));
};

// 判断面包屑项是否应该可点击
const getBreadcrumbLink = (item: { path: string; title: string; matched: RouteLocationMatched }, index: number) => {
  // 最后一个项不可点击
  if (index === breadcrumbItems.value.length - 1) {
    return undefined;
  }

  // 产品运营视图不可点击（因为该页面不需要展示）
  if (item.path === '/product-operation') {
    return undefined;
  }

  // 其他情况可点击
  return item.path;
};

watch(
  () => route.matched,
  (newMatched: RouteLocationMatched[]) => {
    breadcrumbItems.value = resolveBreadcrumb(newMatched);
  },
  { immediate: true }
);
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.breadcrumb-container {
  height: 56px;
  display: flex;
  align-items: center;
  gap: $spacing-md;
  padding: 0 $spacing-xl;
  border-bottom: 2px solid rgba($color-primary, 0.1);
  position: relative;

  .hamburger {
    font-size: 18px;
    cursor: pointer;
    color: $color-text-secondary;
    transition: $transition-base;
    padding: $spacing-xs;
    border-radius: $border-radius-base;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    flex-shrink: 0;

    &:hover {
      color: $color-primary;
      background: rgba($color-primary, 0.1);
    }
  }

  .breadcrumb-wrapper {
    display: flex;
    align-items: center;
    gap: $spacing-md;
    flex: 1;

    .breadcrumb-nav {
      flex: 1;

      :deep(.el-breadcrumb__separator) {
        margin: 0 $spacing-sm;
        color: $color-text-placeholder;
        font-weight: $font-weight-normal;
      }

      :deep(.el-breadcrumb__item) {
        display: flex;
        align-items: center;

        .el-breadcrumb__inner {
          display: flex;
          align-items: center;
          gap: $spacing-xs;
          color: $color-text-regular;
          font-size: $font-size-body;
          padding: $spacing-xs $spacing-sm;
          border-radius: $border-radius-base;
          transition: $transition-base;

          .item-icon {
            font-size: 16px;
            color: $color-primary;
          }

          .item-text {
            line-height: 1.5;
          }

          &:hover {
            color: $color-primary;
            background: rgba($color-primary, 0.05);
          }

          &.is-link {
            cursor: pointer;

            &:hover {
              background: rgba($color-primary, 0.08);
            }
          }
        }

        &:last-child {
          .el-breadcrumb__inner {
            color: $color-primary;
            font-weight: $font-weight-bold;
            cursor: default;
            background: rgba($color-primary, 0.08);
            padding: $spacing-xs $spacing-md;

            .item-text {
              position: relative;
            }
          }
        }
      }
    }
  }
}
</style>
