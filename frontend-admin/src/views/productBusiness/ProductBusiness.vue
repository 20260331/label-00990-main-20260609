<template>
  <div class="view-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <h3>产品经营视图</h3>
        </div>
      </template>

      <div class="content">
        <div class="revenue-stats">
          <el-card class="revenue-card" shadow="hover">
            <div class="revenue-header">
              <div class="revenue-icon-wrapper" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
                <el-icon><TrendCharts /></el-icon>
              </div>
              <div class="revenue-content">
                <div class="revenue-label">总营收</div>
                <div class="revenue-value">¥12,345,678</div>
                <div class="revenue-desc">本月累计</div>
              </div>
            </div>
            <div class="revenue-footer">
              <div class="revenue-trend positive">
                <el-icon><ArrowUp /></el-icon>
                <span>+15.6% 较上月</span>
              </div>
              <div class="revenue-detail">
                <span class="detail-item">日均: ¥398K</span>
              </div>
            </div>
          </el-card>

          <el-card class="revenue-card" shadow="hover">
            <div class="revenue-header">
              <div class="revenue-icon-wrapper" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
                <el-icon><User /></el-icon>
              </div>
              <div class="revenue-content">
                <div class="revenue-label">新增客户</div>
                <div class="revenue-value">234</div>
                <div class="revenue-desc">本月新增</div>
              </div>
            </div>
            <div class="revenue-footer">
              <div class="revenue-trend positive">
                <el-icon><ArrowUp /></el-icon>
                <span>+8.2% 较上月</span>
              </div>
              <div class="revenue-detail">
                <span class="detail-item">活跃: 1,856</span>
              </div>
            </div>
          </el-card>

          <el-card class="revenue-card" shadow="hover">
            <div class="revenue-header">
              <div class="revenue-icon-wrapper" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
                <el-icon><Goods /></el-icon>
              </div>
              <div class="revenue-content">
                <div class="revenue-label">产品销量</div>
                <div class="revenue-value">1,856</div>
                <div class="revenue-desc">本月销量</div>
              </div>
            </div>
            <div class="revenue-footer">
              <div class="revenue-trend positive">
                <el-icon><ArrowUp /></el-icon>
                <span>+12.3% 较上月</span>
              </div>
              <div class="revenue-detail">
                <span class="detail-item">平均: 60/天</span>
              </div>
            </div>
          </el-card>

          <el-card class="revenue-card" shadow="hover">
            <div class="revenue-header">
              <div class="revenue-icon-wrapper" style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);">
                <el-icon><DataLine /></el-icon>
              </div>
              <div class="revenue-content">
                <div class="revenue-label">客户留存率</div>
                <div class="revenue-value">92.5%</div>
                <div class="revenue-desc">本月留存</div>
              </div>
            </div>
            <div class="revenue-footer">
              <div class="revenue-trend positive">
                <el-icon><ArrowUp /></el-icon>
                <span>+2.1% 较上月</span>
              </div>
              <div class="revenue-progress">
                <el-progress :percentage="92.5" :color="customColors" :stroke-width="6" />
              </div>
            </div>
          </el-card>
        </div>

        <el-card class="ranking-card" shadow="never">
          <template #header>
            <div class="table-header">
              <span>产品排名</span>
              <!-- 移动端操作按钮栏（小屏设备显示，放在header右边） -->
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

          <el-table
            v-loading="loading"
            :data="filteredData"
            stripe
            style="width: 100%"
          >
            <el-table-column type="index" label="排名" min-width="100" :sortable="false" />
            <el-table-column prop="name" label="产品名称" min-width="200" :sortable="false" />
            <el-table-column prop="revenue" label="营收" min-width="180" :sortable="false">
              <template #default="scope">
                <span style="color: #67c23a; font-weight: 600;">¥{{ scope.row.revenue.toLocaleString() }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="growth" label="增长率" min-width="150" :sortable="false">
              <template #default="scope">
                <span :style="{ color: scope.row.growth > 0 ? '#67c23a' : '#f56c6c' }">
                  {{ scope.row.growth > 0 ? '+' : '' }}{{ scope.row.growth }}%
                </span>
              </template>
            </el-table-column>
            <el-table-column prop="customers" label="客户数" min-width="150" :sortable="false" />
            <el-table-column prop="marketShare" label="市场份额" min-width="180" :sortable="false">
              <template #default="scope">
                <el-progress :percentage="scope.row.marketShare" :color="getProgressColor(scope.row.marketShare)" />
              </template>
            </el-table-column>
          </el-table>
        </el-card>

        <!-- 排名设置弹窗 -->
        <el-dialog
          v-model="rankDialogVisible"
          title="排名设置"
          width="500px"
          :close-on-click-modal="false"
        >
          <el-form :model="{ rankField, rankOrder }" label-width="100px">
            <el-form-item label="排名依据">
              <el-radio-group v-model="rankField">
                <el-radio label="revenue">营收</el-radio>
                <el-radio label="growth">增长率</el-radio>
                <el-radio label="customers">客户数</el-radio>
                <el-radio label="marketShare">市场份额</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item label="排序方式">
              <el-radio-group v-model="rankOrder">
                <el-radio label="desc">降序（从高到低）</el-radio>
                <el-radio label="asc">升序（从低到高）</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-form>
          <template #footer>
            <el-button @click="resetRank">重置</el-button>
            <el-button type="primary" @click="applyRank">应用</el-button>
          </template>
        </el-dialog>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, markRaw } from 'vue';
import { useRoute } from 'vue-router';
import { ElMessage } from 'element-plus';
import { setupMenubarListeners } from '@/utils/menubarActions';
import { exportTableToCSV } from '@/utils/export';
import { logger } from '@/utils/logger';
import { TrendCharts, User, Goods, DataLine, ArrowUp, Download, Refresh } from '@element-plus/icons-vue';

const route = useRoute();

// 获取当前路由的操作按钮（用于移动端筛选栏）
const currentMenubarActions = computed(() => {
  return (route.meta.menubarActions as string[]) || [];
});

// 操作按钮映射
const actionMap: Record<string, { icon: any; text: string }> = {
  export: { icon: markRaw(Download), text: '导出数据' },
  refresh: { icon: markRaw(Refresh), text: '刷新' },
  rank: { icon: markRaw(TrendCharts), text: '排名' }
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
    case 'rank':
      handleRank();
      break;
    default:
      logger.warn('Unknown mobile action', { action });
  }
};

// 原始数据
const initialData = [
  { name: '5G专网产品', revenue: 3456789, growth: 18.5, customers: 1234, marketShare: 85 },
  { name: '云存储服务', revenue: 2890123, growth: 15.2, customers: 856, marketShare: 72 },
  { name: 'AI智能分析', revenue: 2345678, growth: 22.3, customers: 642, marketShare: 68 },
  { name: '物联网平台', revenue: 1890456, growth: 12.8, customers: 523, marketShare: 55 },
  { name: '大数据分析', revenue: 1567890, growth: 8.9, customers: 456, marketShare: 48 },
];

const originalData = ref([...initialData]);

// 显示数据（经过筛选和搜索）
const rankingData = ref([...initialData]);

// Loading状态
const loading = ref(false);

// 显示的数据
const filteredData = computed(() => {
  return [...rankingData.value];
});

const customColors = [
  { color: '#f56c6c', percentage: 20 },
  { color: '#e6a23c', percentage: 40 },
  { color: '#5cb87a', percentage: 60 },
  { color: '#1989fa', percentage: 80 },
  { color: '#6f7ad3', percentage: 100 },
];

const getProgressColor = (percentage: number) => {
  if (percentage >= 70) return '#67c23a';
  if (percentage >= 50) return '#e6a23c';
  return '#409eff';
};

// 导出数据
const handleExport = () => {
  logger.info('Exporting business data');

  // 导出当前显示的数据（经过筛选和搜索后的数据）
  const exportData = filteredData.value.map((row, index) => ({
    排名: index + 1,
    产品名称: row.name,
    营收: `¥${row.revenue.toLocaleString()}`,
    增长率: `${row.growth > 0 ? '+' : ''}${row.growth}%`,
    客户数: row.customers,
    市场份额: `${row.marketShare}%`
  }));

  exportTableToCSV(
    exportData,
    ['排名', '产品名称', '营收', '增长率', '客户数', '市场份额'],
    ['排名', '产品名称', '营收', '增长率', '客户数', '市场份额'],
    '产品经营数据'
  );
};

// 刷新数据回调
const refreshData = () => {
  logger.info('Refreshing business data');
  loading.value = true;

  // 模拟真实请求交互
  setTimeout(() => {
    // 真实刷新：更新营收和增长率
    const updatedData = originalData.value.map(item => ({
      ...item,
      revenue: item.revenue + Math.floor(Math.random() * 100000 - 50000),
      growth: Math.max(-10, Math.min(30, item.growth + (Math.random() * 2 - 1))),
      customers: item.customers + Math.floor(Math.random() * 20 - 10),
      marketShare: Math.max(0, Math.min(100, item.marketShare + (Math.random() * 2 - 1)))
    }));

    // 更新原始数据
    originalData.value = updatedData;
    rankingData.value = [...updatedData];

    loading.value = false;
    logger.info('Refresh completed', { rowCount: rankingData.value.length });
  }, 1200);
};

// 排名相关状态
const rankDialogVisible = ref(false);
const rankField = ref<'revenue' | 'growth' | 'customers' | 'marketShare'>('revenue');
const rankOrder = ref<'desc' | 'asc'>('desc');

// 排名功能
const handleRank = () => {
  logger.info('Showing rank options');
  rankDialogVisible.value = true;
};

// 应用排名
const applyRank = () => {
  logger.info('Applying rank', { field: rankField.value, order: rankOrder.value });

  const sortedData = [...rankingData.value].sort((a, b) => {
    let aValue: number;
    let bValue: number;

    switch (rankField.value) {
      case 'revenue':
        aValue = a.revenue;
        bValue = b.revenue;
        break;
      case 'growth':
        aValue = a.growth;
        bValue = b.growth;
        break;
      case 'customers':
        aValue = a.customers;
        bValue = b.customers;
        break;
      case 'marketShare':
        aValue = a.marketShare;
        bValue = b.marketShare;
        break;
      default:
        aValue = a.revenue;
        bValue = b.revenue;
    }

    if (rankOrder.value === 'desc') {
      return bValue - aValue;
    } else {
      return aValue - bValue;
    }
  });

  rankingData.value = sortedData;
  rankDialogVisible.value = false;

  const fieldNames: Record<string, string> = {
    revenue: '营收',
    growth: '增长率',
    customers: '客户数',
    marketShare: '市场份额'
  };

  const orderNames: Record<string, string> = {
    desc: '降序',
    asc: '升序'
  };

  ElMessage.success(`已按${fieldNames[rankField.value]}${orderNames[rankOrder.value]}排序`);
};

// 重置排名
const resetRank = () => {
  rankField.value = 'revenue';
  rankOrder.value = 'desc';
  rankingData.value = [...originalData.value];
  rankDialogVisible.value = false;
  ElMessage.info('排名已重置为默认（按营收降序）');
};

// 设置事件监听
let cleanup: (() => void) | null = null;

onMounted(() => {
  const actions = (route.meta.menubarActions as string[]) || [];
  cleanup = setupMenubarListeners(actions, {
    export: handleExport,
    refresh: refreshData,
    rank: handleRank
  });
  logger.debug('Menubar listeners setup for ProductBusiness', { actions });
});

onUnmounted(() => {
  if (cleanup) {
    cleanup();
    logger.debug('Menubar listeners cleaned up for ProductBusiness');
  }
});
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.view-container {
  padding: 0;
  height: 100%;
  background: linear-gradient(135deg, #F0FDF4 0%, #E8FCE8 50%, #E0FBE0 100%);
  border-radius: $border-radius-lg;
  box-shadow: 0 4px 20px rgba(103, 194, 58, 0.08);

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

.revenue-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: $spacing-md;
  margin-bottom: $spacing-lg;

  .revenue-card {
    .revenue-header {
      display: flex;
      align-items: flex-start;
      gap: $spacing-md;
      margin-bottom: $spacing-md;

      .revenue-icon-wrapper {
        width: 48px;
        height: 48px;
        border-radius: $border-radius-lg;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 24px;
        flex-shrink: 0;
      }

      .revenue-content {
        flex: 1;

        .revenue-label {
          font-size: $font-size-small;
          color: $color-text-secondary;
          margin-bottom: $spacing-xs;
        }

        .revenue-value {
          font-size: 24px;
          font-weight: $font-weight-bold;
          color: $color-text-primary;
          line-height: 1.2;
          margin-bottom: 4px;
        }

        .revenue-desc {
          font-size: $font-size-small;
          color: $color-text-secondary;
        }
      }
    }

    .revenue-footer {
      padding-top: $spacing-md;
      border-top: 1px solid $border-color-light;

      .revenue-trend {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: $font-size-small;
        color: $color-text-secondary;
        margin-bottom: $spacing-xs;

        &.positive {
          color: $color-success;
        }

        .el-icon {
          font-size: 14px;
        }
      }

      .revenue-detail {
        font-size: $font-size-small;
        color: $color-text-secondary;
        margin-top: $spacing-xs;

        .detail-item {
          display: inline-block;
          padding: 2px 8px;
          background: rgba($color-primary, 0.08);
          border-radius: $border-radius-sm;
        }
      }

      .revenue-progress {
        margin-top: $spacing-xs;
      }
    }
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

.ranking-card {
  flex: 1;

  .table-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-weight: $font-weight-medium;

    .mobile-filter-bar {
      display: flex !important;
    }
  }
}

// 大屏设备隐藏移动端筛选栏（>1365px）
@media (min-width: 1366px) {
  .ranking-card .table-header .mobile-filter-bar {
    display: none !important;
  }
}
</style>
