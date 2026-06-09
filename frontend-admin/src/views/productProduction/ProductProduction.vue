<template>
  <div class="view-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <h3>产品生产视图</h3>
        </div>
      </template>

      <div class="content">
        <div class="production-stats">
          <el-card class="stat-item" shadow="hover">
            <div class="stat-header">
              <div class="stat-icon-wrapper" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
                <el-icon><List /></el-icon>
              </div>
              <div class="stat-content">
                <div class="stat-label">生产任务</div>
                <div class="stat-value">156</div>
                <div class="stat-desc">总任务数</div>
              </div>
            </div>
            <div class="stat-footer">
              <el-progress :percentage="75" :color="customColors" :stroke-width="8" />
              <div class="progress-text">完成度 75%</div>
            </div>
          </el-card>

          <el-card class="stat-item" shadow="hover">
            <div class="stat-header">
              <div class="stat-icon-wrapper" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
                <el-icon><Loading /></el-icon>
              </div>
              <div class="stat-content">
                <div class="stat-label">进行中</div>
                <div class="stat-value">42</div>
                <div class="stat-desc">当前执行</div>
              </div>
            </div>
            <div class="stat-footer">
              <div class="stat-trend positive">
                <el-icon><ArrowUp /></el-icon>
                <span>较上月 +12%</span>
              </div>
              <div class="stat-detail">预计完成: 3天</div>
            </div>
          </el-card>

          <el-card class="stat-item" shadow="hover">
            <div class="stat-header">
              <div class="stat-icon-wrapper" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
                <el-icon><CircleCheck /></el-icon>
              </div>
              <div class="stat-content">
                <div class="stat-label">已完成</div>
                <div class="stat-value">98</div>
                <div class="stat-desc">本月完成</div>
              </div>
            </div>
            <div class="stat-footer">
              <div class="stat-trend positive">
                <el-icon><ArrowUp /></el-icon>
                <span>较上月 +8%</span>
              </div>
              <div class="stat-detail">完成率: 62.8%</div>
            </div>
          </el-card>

          <el-card class="stat-item" shadow="hover">
            <div class="stat-header">
              <div class="stat-icon-wrapper" style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);">
                <el-icon><DocumentChecked /></el-icon>
              </div>
              <div class="stat-content">
                <div class="stat-label">待审核</div>
                <div class="stat-value">16</div>
                <div class="stat-desc">待处理</div>
              </div>
            </div>
            <div class="stat-footer">
              <div class="stat-trend">
                <el-icon><ArrowDown /></el-icon>
                <span>较上月 -3%</span>
              </div>
              <div class="stat-detail">平均审核: 2小时</div>
            </div>
          </el-card>
        </div>

        <el-card class="table-card" shadow="never">
          <template #header>
            <div class="table-header">
              <span>生产任务列表</span>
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

          <el-table v-loading="loading" :data="filteredProductionData" stripe style="width: 100%">
            <el-table-column prop="id" label="任务ID" min-width="120" :sortable="false" />
            <el-table-column prop="name" label="产品名称" min-width="150" :sortable="false" />
            <el-table-column prop="type" label="产品类型" min-width="130" :sortable="false" />
            <el-table-column prop="progress" label="进度" min-width="180" :sortable="false">
              <template #default="scope">
                <el-progress :percentage="scope.row.progress" :color="getProgressColor(scope.row.progress)" />
              </template>
            </el-table-column>
            <el-table-column prop="status" label="状态" min-width="110" :sortable="false">
              <template #default="scope">
                <el-tag :type="getStatusType(scope.row.status)">
                  {{ scope.row.status }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="assignee" label="负责人" min-width="110" :sortable="false" />
            <el-table-column prop="deadline" label="截止日期" min-width="140" :sortable="false" />
          </el-table>
        </el-card>

        <!-- 时间筛选弹窗 -->
        <el-dialog
          v-model="dateFilterDialogVisible"
          title="时间筛选"
          width="400px"
          :close-on-click-modal="false"
          class="filter-dialog"
        >
          <el-form :model="dateFilterForm" label-width="80px">
            <el-form-item label="截止日期">
              <el-date-picker
                v-model="dateFilterForm.dateRange"
                type="daterange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                style="width: 100%"
              />
            </el-form-item>
          </el-form>
          <template #footer>
            <el-button @click="resetDateFilter">重置</el-button>
            <el-button type="primary" @click="applyDateFilter">应用筛选</el-button>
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
import { setupMenubarListeners, handleDateFilter } from '@/utils/menubarActions';
import { exportTableToCSV } from '@/utils/export';
import { logger } from '@/utils/logger';
import { ArrowUp, ArrowDown, List, Loading, CircleCheck, DocumentChecked, Download, Refresh, Calendar } from '@element-plus/icons-vue';
const customColors = [
  { color: '#f56c6c', percentage: 20 },
  { color: '#e6a23c', percentage: 40 },
  { color: '#5cb87a', percentage: 60 },
  { color: '#1989fa', percentage: 80 },
  { color: '#6f7ad3', percentage: 100 },
];

const productionData = ref([
  { id: 'PRD-001', name: '5G专网产品', type: '网络服务', progress: 85, status: '进行中', assignee: '张三', deadline: '2024-02-15' },
  { id: 'PRD-002', name: '云存储服务', type: '云服务', progress: 100, status: '已完成', assignee: '李四', deadline: '2024-01-30' },
  { id: 'PRD-003', name: 'AI智能分析', type: '人工智能', progress: 60, status: '进行中', assignee: '王五', deadline: '2024-02-20' },
  { id: 'PRD-004', name: '物联网平台', type: 'IoT', progress: 30, status: '进行中', assignee: '赵六', deadline: '2024-03-01' },
  { id: 'PRD-005', name: '大数据分析', type: '数据分析', progress: 100, status: '待审核', assignee: '孙七', deadline: '2024-01-25' },
]);

// Loading状态
const loading = ref(false);

// 时间筛选相关
const dateFilterDialogVisible = ref(false);
const dateFilterForm = ref({
  dateRange: null as [Date, Date] | null
});

// 已应用的时间筛选条件
const appliedDateFilter = ref({
  dateRange: null as [Date, Date] | null
});

// 筛选后的数据
const filteredProductionData = computed(() => {
  let result = [...productionData.value];

  // 使用已应用的时间筛选
  if (appliedDateFilter.value.dateRange) {
    const [startDate, endDate] = appliedDateFilter.value.dateRange;
    result = result.filter(item => {
      const deadline = new Date(item.deadline);
      return deadline >= startDate && deadline <= endDate;
    });
  }

  return result;
});

const getProgressColor = (percentage: number) => {
  if (percentage >= 80) return '#67c23a';
  if (percentage >= 60) return '#e6a23c';
  if (percentage >= 40) return '#409eff';
  return '#f56c6c';
};

const getStatusType = (status: string) => {
  const map: Record<string, string> = {
    '进行中': 'warning',
    '已完成': 'success',
    '待审核': 'info',
    '已暂停': 'danger',
  };
  return map[status] || 'info';
};

const route = useRoute();

// 获取当前路由的操作按钮（用于移动端筛选栏）
const currentMenubarActions = computed(() => {
  return (route.meta.menubarActions as string[]) || [];
});

// 操作按钮映射
const actionMap: Record<string, { icon: any; text: string }> = {
  export: { icon: markRaw(Download), text: '导出数据' },
  refresh: { icon: markRaw(Refresh), text: '刷新' },
  'date-filter': { icon: markRaw(Calendar), text: '时间筛选' }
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
    case 'date-filter':
      showDateFilter();
      break;
    default:
      logger.warn('Unknown mobile action', { action });
  }
};

// 导出数据
const handleExport = () => {
  logger.info('Exporting production data');

  const exportData = filteredProductionData.value.map(row => ({
    任务ID: row.id,
    产品名称: row.name,
    产品类型: row.type,
    进度: `${row.progress}%`,
    状态: row.status,
    负责人: row.assignee,
    截止日期: row.deadline
  }));

  exportTableToCSV(
    exportData,
    ['任务ID', '产品名称', '产品类型', '进度', '状态', '负责人', '截止日期'],
    ['任务ID', '产品名称', '产品类型', '进度', '状态', '负责人', '截止日期'],
    '生产任务数据'
  );
};

// 刷新数据回调
const refreshData = () => {
  logger.info('Refreshing production data');
  loading.value = true;

  setTimeout(() => {
    // 真实刷新：更新进度和状态
    productionData.value = productionData.value.map(item => {
      const newProgress = Math.min(100, item.progress + Math.floor(Math.random() * 5));
      let newStatus = item.status;

      if (newProgress >= 100 && item.status === '进行中') {
        newStatus = '待审核';
      }

      return {
        ...item,
        progress: newProgress,
        status: newStatus
      };
    });

    loading.value = false;
    logger.info('Refresh completed', { rowCount: productionData.value.length });
  }, 800);
};

// 时间筛选回调
const showDateFilter = () => {
  logger.info('Showing date filter');
  dateFilterDialogVisible.value = true;
};

// 应用时间筛选
const applyDateFilter = () => {
  logger.info('Applying date filter', dateFilterForm.value);
  dateFilterDialogVisible.value = false;
  loading.value = true;

  // 将表单筛选条件应用到实际筛选
  appliedDateFilter.value = { ...dateFilterForm.value };

  setTimeout(() => {
    loading.value = false;
    ElMessage.success('时间筛选已应用');
  }, 500);
};

// 重置时间筛选
const resetDateFilter = () => {
  dateFilterForm.value = {
    dateRange: null
  };
  appliedDateFilter.value = {
    dateRange: null
  };
  ElMessage.info('时间筛选已重置');
};

// 设置事件监听
let cleanup: (() => void) | null = null;

onMounted(() => {
  const actions = (route.meta.menubarActions as string[]) || [];
  cleanup = setupMenubarListeners(actions, {
    export: handleExport,
    refresh: refreshData,
    'date-filter': () => handleDateFilter(showDateFilter)
  });
  logger.debug('Menubar listeners setup for ProductProduction', { actions });
});

onUnmounted(() => {
  if (cleanup) {
    cleanup();
    logger.debug('Menubar listeners cleaned up for ProductProduction');
  }
});
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.view-container {
  padding: 0;
  height: 100%;
  background: linear-gradient(135deg, #FFF5F0 0%, #FFEBE0 50%, #FFE1D0 100%);
  border-radius: $border-radius-lg;
  box-shadow: 0 4px 20px rgba(255, 152, 0, 0.08);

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

.production-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: $spacing-lg;
  margin-bottom: $spacing-lg;

  .stat-item {
    border: 2px solid rgba($color-primary, 0.1);
    border-radius: $border-radius-lg;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.9) 100%);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, rgba($color-primary, 0.3) 0%, rgba($color-primary, 0.1) 100%);
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    &:hover {
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba($color-primary, 0.15);
      border-color: rgba($color-primary, 0.2);

      &::before {
        opacity: 1;
      }

      .stat-icon-wrapper {
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
      }
    }

    .stat-header {
      display: flex;
      align-items: flex-start;
      gap: $spacing-lg;
      margin-bottom: $spacing-md;
      padding: $spacing-sm 0;

      .stat-icon-wrapper {
        width: 64px;
        height: 64px;
        border-radius: $border-radius-lg;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 28px;
        flex-shrink: 0;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        overflow: hidden;

        &::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, transparent 100%);
          pointer-events: none;
        }

        .el-icon {
          position: relative;
          z-index: 1;
          filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
        }
      }

      .stat-content {
        flex: 1;
        min-width: 0;

        .stat-label {
          font-size: $font-size-body;
          color: $color-text-regular;
          margin-bottom: $spacing-xs;
          font-weight: $font-weight-medium;
        }

        .stat-value {
          font-size: 32px;
          font-weight: $font-weight-bold;
          color: $color-text-primary;
          line-height: 1.2;
          margin-bottom: 4px;
          letter-spacing: -0.5px;
          background: linear-gradient(135deg, $color-text-primary 0%, color-mix(in srgb, $color-text-primary 90%, white 10%) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .stat-desc {
          font-size: $font-size-small;
          color: $color-text-secondary;
        }
      }
    }

    .stat-footer {
      padding-top: $spacing-md;
      border-top: 1px solid rgba($color-primary, 0.1);
      background: linear-gradient(135deg, rgba($color-primary, 0.02) 0%, transparent 100%);
      border-radius: 0 0 $border-radius-lg $border-radius-lg;

      .progress-text {
        font-size: $font-size-small;
        color: $color-text-secondary;
        margin-top: $spacing-xs;
        text-align: center;
        font-weight: $font-weight-medium;
      }

      .stat-trend {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-size: $font-size-small;
        color: $color-text-secondary;
        margin-bottom: $spacing-xs;
        padding: 2px 8px;
        border-radius: $border-radius-base;
        background: rgba($color-text-secondary, 0.05);

        &.positive {
          color: $color-success;
          background: rgba($color-success, 0.1);
        }

        &.negative {
          color: $color-danger;
          background: rgba($color-danger, 0.1);
        }

        .el-icon {
          font-size: 14px;
        }
      }

      .stat-detail {
        font-size: $font-size-small;
        color: $color-text-secondary;
        margin-top: $spacing-xs;
        font-weight: $font-weight-medium;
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

.table-card {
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
  .table-card .table-header .mobile-filter-bar {
    display: none !important;
  }
}
</style>
