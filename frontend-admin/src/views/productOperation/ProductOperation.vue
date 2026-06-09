<template>
  <div class="view-container">
    <router-view v-if="$route.matched.length > 2" />
    <el-card v-else class="box-card">
       <template #header>
        <div class="card-header">
          <span>产品运营视图</span>
        </div>
      </template>
      <div class="content">
         <p>请选择一个子菜单查看详情。</p>
      </div>
    </el-card>
  </div>
</template>
<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import { ElMessage } from 'element-plus';
import { setupMenubarListeners, handleFilter } from '@/utils/menubarActions';
import { logger } from '@/utils/logger';

const route = useRoute();

// 导出数据（ProductOperation 是父页面，导出功能由子页面处理）
const handleExport = () => {
  logger.info('Export action on ProductOperation parent page');
};

// 刷新数据回调
const refreshData = () => {
  logger.info('Refreshing operation data');

  setTimeout(() => {
    // 刷新子路由（如果有）
    const currentPath = route.path;
    if (currentPath !== '/product-operation') {
      // 如果当前在子页面，触发页面刷新
      window.location.reload();
    }
    logger.info('Refresh completed');
  }, 800);
};

// 筛选回调
const showFilter = () => {
  logger.info('Showing operation filter');
  // 这里可以添加筛选UI显示逻辑
};

// 设置事件监听
let cleanup: (() => void) | null = null;

onMounted(() => {
  const actions = (route.meta.menubarActions as string[]) || [];
  cleanup = setupMenubarListeners(actions, {
    export: handleExport,
    refresh: refreshData,
    filter: () => handleFilter(showFilter)
  });
  logger.debug('Menubar listeners setup for ProductOperation', { actions });
});

onUnmounted(() => {
  if (cleanup) {
    cleanup();
    logger.debug('Menubar listeners cleaned up for ProductOperation');
  }
});
</script>
<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.view-container {
  padding: 0;
  height: 100%;
  background: linear-gradient(135deg, #F0FFF4 0%, #E8FFE8 50%, #E0FFE0 100%);
  border-radius: $border-radius-lg;
  box-shadow: 0 4px 20px rgba(103, 194, 58, 0.08);

  .box-card {
    height: 100%;
    display: flex;
    flex-direction: column;

    .card-header {
      font-size: $font-size-h3;
      font-weight: $font-weight-bold;
      color: $color-text-primary;
    }

    .content {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: $spacing-xl;

      p {
        font-size: $font-size-body;
        color: $color-text-regular;
        margin: 0;
      }
    }
  }
}
</style>
