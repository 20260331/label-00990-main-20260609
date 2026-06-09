<template>
  <div class="view-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <h3>五层能力视图</h3>
          <el-tag type="info" size="small">能力架构</el-tag>
        </div>
      </template>

      <div class="content">
        <div class="layers-container">
          <el-card v-for="(layer, index) in layers" :key="index" class="layer-card" shadow="hover">
            <div class="layer-header">
              <div class="layer-number">{{ index + 1 }}</div>
              <div class="layer-info">
                <div class="layer-name">{{ layer.name }}</div>
                <div class="layer-desc">{{ layer.description }}</div>
              </div>
            </div>
            <div class="layer-stats">
              <div class="stat-item">
                <div class="stat-value">{{ layer.services }}</div>
                <div class="stat-label">服务数</div>
              </div>
              <div class="stat-item">
                <div class="stat-value">{{ layer.apis }}</div>
                <div class="stat-label">API数</div>
              </div>
              <div class="stat-item">
                <div class="stat-value">{{ layer.usage }}%</div>
                <div class="stat-label">使用率</div>
              </div>
            </div>
            <div class="layer-progress">
              <el-progress :percentage="layer.usage" :color="getLayerColor(index)" :stroke-width="8" />
            </div>
          </el-card>
        </div>

        <el-card class="capabilities-table" shadow="never">
          <template #header>
            <div class="table-header">
              <span>能力列表</span>
              <!-- 操作按钮栏（放在header右边） -->
              <div class="mobile-filter-bar">
                <el-button
                  v-for="action in currentMenubarActions"
                  :key="action"
                  class="mobile-action-button"
                  :icon="getActionIcon(action)"
                  @click="handleMobileAction(action)"
                  size="default"
                >
                  {{ getActionText(action) }}
                </el-button>
              </div>
            </div>
          </template>

          <el-table v-loading="loading" :data="filteredCapabilitiesData" stripe style="width: 100%">
            <el-table-column prop="name" label="能力名称" min-width="150" :sortable="false" />
            <el-table-column prop="layer" label="所属层级" min-width="130" :sortable="false">
              <template #default="scope">
                <el-tag :type="getLayerTagType(scope.row.layer)">
                  {{ scope.row.layer }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="type" label="能力类型" min-width="130" :sortable="false" />
            <el-table-column prop="status" label="状态" min-width="100" :sortable="false">
              <template #default="scope">
                <el-tag :type="scope.row.status === '可用' ? 'success' : 'info'">
                  {{ scope.row.status }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="calls" label="调用次数" min-width="110" :sortable="false" />
            <el-table-column prop="performance" label="性能评分" min-width="140" :sortable="false">
              <template #default="scope">
                <el-rate v-model="scope.row.performance" disabled show-score text-color="#ff9900" />
              </template>
            </el-table-column>
          </el-table>
        </el-card>

        <!-- 搜索弹窗 -->
        <el-dialog
          v-model="searchDialogVisible"
          title="搜索能力"
          width="400px"
          :close-on-click-modal="false"
          class="search-dialog"
        >
          <el-input
            v-model="searchKeyword"
            placeholder="请输入能力名称或类型"
            clearable
            @keyup.enter="performSearch"
          >
            <template #prefix>
              <el-icon><Search /></el-icon>
            </template>
          </el-input>
          <template #footer>
            <el-button @click="clearSearch">清空</el-button>
            <el-button type="primary" @click="performSearch">搜索</el-button>
          </template>
        </el-dialog>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed, markRaw } from 'vue';
import { useRoute } from 'vue-router';
import { ElMessage } from 'element-plus';
import { setupMenubarListeners, handleSearch } from '@/utils/menubarActions';
import { exportTableToCSV } from '@/utils/export';
import { logger } from '@/utils/logger';
import { Download, Refresh, Search } from '@element-plus/icons-vue';

const route = useRoute();

// 获取当前路由的操作按钮（用于移动端筛选栏）
const currentMenubarActions = computed(() => {
  return (route.meta.menubarActions as string[]) || [];
});

// 操作按钮映射
const actionMap: Record<string, { icon: any; text: string }> = {
  export: { icon: markRaw(Download), text: '导出数据' },
  refresh: { icon: markRaw(Refresh), text: '刷新' },
  search: { icon: markRaw(Search), text: '搜索' }
};

const getActionIcon = (action: string) => {
  return actionMap[action]?.icon || Download;
};

const getActionText = (action: string) => {
  return actionMap[action]?.text || '操作';
};

// 移动端操作按钮处理
const handleMobileAction = (action: string) => {
  switch (action) {
    case 'export':
      handleExport();
      break;
    case 'refresh':
      refreshData();
      break;
    case 'search':
      showSearch();
      break;
    default:
      logger.warn('Unknown mobile action', { action });
  }
};

const layers = ref([
  { name: '应用层', description: '面向用户的应用服务能力', services: 45, apis: 128, usage: 92 },
  { name: '业务层', description: '核心业务逻辑处理能力', services: 32, apis: 89, usage: 88 },
  { name: '服务层', description: '通用服务组件能力', services: 28, apis: 156, usage: 85 },
  { name: '数据层', description: '数据存储和管理能力', services: 18, apis: 67, usage: 90 },
  { name: '基础设施层', description: '底层基础设施能力', services: 12, apis: 34, usage: 95 },
]);

const capabilitiesData = ref([
  { name: '用户认证能力', layer: '应用层', type: '认证', status: '可用', calls: '125K', performance: 5 },
  { name: '数据查询能力', layer: '数据层', type: '查询', status: '可用', calls: '234K', performance: 4 },
  { name: '消息推送能力', layer: '服务层', type: '通信', status: '可用', calls: '89K', performance: 5 },
  { name: '支付处理能力', layer: '业务层', type: '支付', status: '可用', calls: '156K', performance: 4 },
  { name: '文件存储能力', layer: '基础设施层', type: '存储', status: '可用', calls: '312K', performance: 5 },
]);

// Loading状态
const loading = ref(false);

// 搜索相关
const searchDialogVisible = ref(false);
const searchKeyword = ref('');
const appliedSearchKeyword = ref('');

// 筛选后的数据
const filteredCapabilitiesData = computed(() => {
  let result = [...capabilitiesData.value];

  // 应用已确认的搜索关键词
  if (appliedSearchKeyword.value.trim()) {
    const keyword = appliedSearchKeyword.value.trim().toLowerCase();
    result = result.filter(item =>
      item.name.toLowerCase().includes(keyword) ||
      item.type.toLowerCase().includes(keyword) ||
      item.layer.toLowerCase().includes(keyword)
    );
  }

  return result;
});

const getLayerColor = (index: number) => {
  const colors = ['#409EFF', '#67C23A', '#E6A23C', '#F56C6C', '#909399'];
  return colors[index % colors.length];
};

const getLayerTagType = (layer: string) => {
  const map: Record<string, string> = {
    '应用层': 'primary',
    '业务层': 'success',
    '服务层': 'warning',
    '数据层': 'danger',
    '基础设施层': 'info',
  };
  return map[layer] || 'info';
};

// 导出数据
const handleExport = () => {
  logger.info('Exporting five layer ability data');

  const exportData = filteredCapabilitiesData.value.map(row => ({
    能力名称: row.name,
    所属层级: row.layer,
    能力类型: row.type,
    状态: row.status,
    调用次数: row.calls,
    性能评分: `${row.performance}星`
  }));

  exportTableToCSV(
    exportData,
    ['能力名称', '所属层级', '能力类型', '状态', '调用次数', '性能评分'],
    ['能力名称', '所属层级', '能力类型', '状态', '调用次数', '性能评分'],
    '五层能力数据'
  );
};

// 刷新数据回调
const refreshData = () => {
  logger.info('Refreshing five layer ability data');
  loading.value = true;

  setTimeout(() => {
    // 真实刷新：更新调用次数和使用率
    capabilitiesData.value = capabilitiesData.value.map(item => {
      const callsNum = parseInt(item.calls.replace('K', ''));
      const newCalls = callsNum + Math.floor(Math.random() * 20);

      return {
        ...item,
        calls: `${newCalls}K`,
        performance: Math.max(1, Math.min(5, item.performance + (Math.random() > 0.7 ? 1 : 0)))
      };
    });

    // 更新层级使用率
    layers.value = layers.value.map(layer => ({
      ...layer,
      usage: Math.min(100, Math.max(0, layer.usage + (Math.random() * 2 - 1)))
    }));

    loading.value = false;
    logger.info('Refresh completed', {
      capabilitiesCount: capabilitiesData.value.length,
      layersCount: layers.value.length
    });
  }, 800);
};

// 搜索回调
const showSearch = () => {
  logger.info('Showing search');
  searchDialogVisible.value = true;
};

// 执行搜索
const performSearch = () => {
  logger.info('Performing search', { keyword: searchKeyword.value });
  searchDialogVisible.value = false;
  loading.value = true;

  // 将搜索关键词应用到实际搜索
  appliedSearchKeyword.value = searchKeyword.value;

  setTimeout(() => {
    loading.value = false;
    if (searchKeyword.value.trim()) {
      ElMessage.success(`已搜索：${searchKeyword.value}`);
    } else {
      ElMessage.info('搜索关键词已清空');
    }
  }, 500);
};

// 清空搜索
const clearSearch = () => {
  searchKeyword.value = '';
  appliedSearchKeyword.value = '';
  loading.value = true;

  setTimeout(() => {
    loading.value = false;
    ElMessage.info('搜索关键词已清空');
  }, 300);
};

// 设置事件监听
let cleanup: (() => void) | null = null;

onMounted(() => {
  const actions = (route.meta.menubarActions as string[]) || [];
  cleanup = setupMenubarListeners(actions, {
    export: handleExport,
    refresh: refreshData,
    search: () => handleSearch(showSearch)
  });
  logger.debug('Menubar listeners setup for FiveLayerAbility', { actions });
});

onUnmounted(() => {
  if (cleanup) {
    cleanup();
    logger.debug('Menubar listeners cleaned up for FiveLayerAbility');
  }
});
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.view-container {
  padding: 0;
  height: 100%;
  background: linear-gradient(135deg, #FFF0F5 0%, #FFE0EB 50%, #FFD0E1 100%);
  border-radius: $border-radius-lg;
  box-shadow: 0 4px 20px rgba(245, 108, 108, 0.08);

  :deep(.el-card) {
    height: 100%;
    display: flex;
    flex-direction: column;

    .el-card__header {
      font-size: $font-size-h3;
      font-weight: $font-weight-bold;
      color: $color-text-primary;

      .card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
    }

    .el-card__body {
      flex: 1;
      overflow: auto;
    }
  }
}

.layers-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: $spacing-lg;
  margin-bottom: $spacing-lg;
}

.layer-card {
  transition: $transition-base;

  .layer-header {
    display: flex;
    align-items: flex-start;
    gap: $spacing-md;
    margin-bottom: $spacing-lg;

    .layer-number {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: linear-gradient(135deg, $color-primary 0%, color-mix(in srgb, $color-primary 85%, white 15%) 100%);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      font-weight: $font-weight-bold;
      flex-shrink: 0;
    }

    .layer-info {
      flex: 1;

      .layer-name {
        font-size: $font-size-h3;
        font-weight: $font-weight-bold;
        color: $color-text-primary;
        margin-bottom: $spacing-xs;
      }

      .layer-desc {
        font-size: $font-size-small;
        color: $color-text-secondary;
      }
    }
  }

  .layer-stats {
    display: flex;
    justify-content: space-around;
    padding: $spacing-md 0;
    border-top: 1px solid $border-color-light;
    border-bottom: 1px solid $border-color-light;
    margin-bottom: $spacing-md;

    .stat-item {
      text-align: center;

      .stat-value {
        font-size: 20px;
        font-weight: $font-weight-bold;
        color: $color-text-primary;
        margin-bottom: 4px;
      }

      .stat-label {
        font-size: $font-size-small;
        color: $color-text-secondary;
      }
    }
  }

  .layer-progress {
    margin-bottom: $spacing-md;
  }

  .layer-actions {
    display: flex;
    gap: $spacing-sm;
  }
}

.mobile-filter-bar {
  display: flex;
  gap: $spacing-sm;
  flex-wrap: wrap;
  align-items: center;

  .mobile-action-button {
    height: 36px;
    padding: 0 16px;
    background: linear-gradient(135deg, rgba($color-primary, 0.1) 0%, rgba($color-primary, 0.08) 100%);
    border: 1px solid rgba($color-primary, 0.2);
    color: $color-primary;
    font-weight: $font-weight-medium;
    font-size: 14px;
    border-radius: $border-radius-base;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    white-space: nowrap;

    &:hover {
      background: linear-gradient(135deg, rgba($color-primary, 0.18) 0%, rgba($color-primary, 0.12) 100%);
      border-color: rgba($color-primary, 0.35);
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba($color-primary, 0.25);
    }

    :deep(.el-icon) {
      margin-right: 6px;
      font-size: 16px;
    }
  }
}

.capabilities-table {
  flex: 1;

  .table-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-weight: $font-weight-medium;

    .mobile-filter-bar {
      display: flex;
    }
  }
}

// 大屏设备隐藏移动端筛选栏（>1365px）
@media (min-width: 1366px) {
  .capabilities-table .table-header .mobile-filter-bar {
    display: none !important;
  }
}
</style>
