<template>
  <div class="view-container">
    <el-card class="main-card">
      <template #header>
        <div class="card-header">
          <h2 class="page-title">产品能力视图</h2>
          <div class="header-actions">
            <el-tag type="info" size="small">数据概览</el-tag>
          </div>
        </div>
      </template>

      <div class="content">
        <!-- 统计卡片 -->
        <div class="stats-grid">
          <el-card class="stat-card" shadow="hover">
            <div class="stat-item">
              <div class="stat-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
                <el-icon><DataBoard /></el-icon>
              </div>
              <div class="stat-content">
                <div class="stat-value">1,234</div>
                <div class="stat-label">产品总数</div>
                <div class="stat-trend positive">
                  <el-icon><ArrowUp /></el-icon>
                  <span>较上月 +12.5%</span>
                </div>
              </div>
            </div>
            <div class="stat-footer">
              <div class="stat-detail">
                <span class="detail-label">本月新增</span>
                <span class="detail-value">+156</span>
              </div>
            </div>
          </el-card>

          <el-card class="stat-card" shadow="hover">
            <div class="stat-item">
              <div class="stat-icon" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
                <el-icon><TrendCharts /></el-icon>
              </div>
              <div class="stat-content">
                <div class="stat-value">856</div>
                <div class="stat-label">活跃产品</div>
                <div class="stat-trend positive">
                  <el-icon><ArrowUp /></el-icon>
                  <span>活跃度 69.4%</span>
                </div>
              </div>
            </div>
            <div class="stat-footer">
              <div class="stat-detail">
                <span class="detail-label">在线用户</span>
                <span class="detail-value">12.5K</span>
              </div>
            </div>
          </el-card>

          <el-card class="stat-card" shadow="hover">
            <div class="stat-item">
              <div class="stat-icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
                <el-icon><Operation /></el-icon>
              </div>
              <div class="stat-content">
                <div class="stat-value">378</div>
                <div class="stat-label">新增产品</div>
                <div class="stat-trend positive">
                  <el-icon><ArrowUp /></el-icon>
                  <span>较上月 +8.2%</span>
                </div>
              </div>
            </div>
            <div class="stat-footer">
              <div class="stat-detail">
                <span class="detail-label">待审核</span>
                <span class="detail-value">23</span>
              </div>
            </div>
          </el-card>

          <el-card class="stat-card" shadow="hover">
            <div class="stat-item">
              <div class="stat-icon" style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);">
                <el-icon><Sort /></el-icon>
              </div>
              <div class="stat-content">
                <div class="stat-value">92.5%</div>
                <div class="stat-label">使用率</div>
                <div class="stat-trend positive">
                  <el-icon><ArrowUp /></el-icon>
                  <span>较上月 +2.1%</span>
                </div>
              </div>
            </div>
            <div class="stat-footer">
              <div class="stat-progress">
                <el-progress :percentage="92.5" :color="customColors" :stroke-width="6" />
              </div>
            </div>
          </el-card>
        </div>

        <!-- 数据表格/图表 -->
        <el-card class="table-card" shadow="never">
          <template #header>
            <div class="table-header">
              <span>{{ chartMode === 'table' ? '产品列表' : '产品图表' }}</span>
              <!-- 操作按钮栏（放在header右边） -->
              <div class="mobile-filter-bar">
                <el-button
                  v-for="action in currentMenubarActions"
                  :key="action"
                  class="mobile-action-button"
                  :icon="getActionIcon(action)"
                  @click="handleAction(action)"
                  size="default"
                >
                  {{ getActionText(action) }}
                </el-button>
              </div>
            </div>
          </template>

          <!-- 表格视图 -->
          <el-table v-if="chartMode === 'table'" v-loading="loading" :data="filteredTableData" stripe style="width: 100%">
            <el-table-column prop="name" label="产品名称" min-width="150" :sortable="false" />
            <el-table-column prop="category" label="产品类别" min-width="120" :sortable="false" />
            <el-table-column prop="status" label="状态" min-width="100" :sortable="false">
              <template #default="scope">
                <el-tag :type="scope.row.status === '活跃' ? 'success' : 'info'">
                  {{ scope.row.status }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="users" label="用户数" min-width="100" :sortable="false" />
            <el-table-column prop="usage" label="使用率" min-width="120" :sortable="false">
              <template #default="scope">
                <el-progress :percentage="scope.row.usage" :color="getProgressColor(scope.row.usage)" />
              </template>
            </el-table-column>
            <el-table-column prop="updateTime" label="更新时间" min-width="160" :sortable="false" />
          </el-table>

          <!-- 图表视图 -->
          <div v-else v-loading="loading" class="chart-view">
            <div class="chart-container">
              <div class="chart-section">
                <h4 class="chart-title">产品使用率分布</h4>
                <div class="bar-chart">
                  <div
                    v-for="item in filteredTableData"
                    :key="item.name"
                    class="bar-item"
                  >
                    <div class="bar-label">{{ item.name }}</div>
                    <div class="bar-wrapper">
                      <div
                        class="bar-fill"
                        :style="{
                          width: `${item.usage}%`,
                          background: getBarGradient(item.usage)
                        }"
                      >
                        <span class="bar-value">{{ item.usage }}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="chart-section">
                <h4 class="chart-title">产品用户数对比</h4>
                <div class="users-chart">
                  <div
                    v-for="item in filteredTableData"
                    :key="item.name"
                    class="users-item"
                  >
                    <div class="users-bar-wrapper">
                      <div
                        class="users-bar"
                        :style="{
                          height: `${(item.users / maxUsers) * 100}%`,
                          background: getUsersGradient(item.status)
                        }"
                      >
                        <span class="users-value">{{ item.users }}</span>
                      </div>
                    </div>
                    <div class="users-label">{{ item.name.substring(0, 4) }}</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="chart-legend">
              <div class="legend-item">
                <span class="legend-dot" style="background: #67c23a;"></span>
                <span>高使用率 (≥80%)</span>
              </div>
              <div class="legend-item">
                <span class="legend-dot" style="background: #e6a23c;"></span>
                <span>中使用率 (60-79%)</span>
              </div>
              <div class="legend-item">
                <span class="legend-dot" style="background: #f56c6c;"></span>
                <span>低使用率 (&lt;60%)</span>
              </div>
            </div>
          </div>
        </el-card>

        <!-- 筛选弹窗 -->
        <el-dialog
          v-model="filterDialogVisible"
          title="筛选条件"
          width="500px"
          :close-on-click-modal="false"
          class="filter-dialog"
        >
          <el-form :model="filterForm" label-width="80px">
            <el-form-item label="使用率">
              <el-slider
                v-model="filterForm.usageRange"
                range
                :min="0"
                :max="100"
                :format-tooltip="(val: number) => `${val}%`"
              />
            </el-form-item>
            <el-form-item label="状态">
              <el-select v-model="filterForm.status" placeholder="全部" clearable style="width: 100%">
                <el-option label="活跃" value="活跃" />
                <el-option label="测试" value="测试" />
              </el-select>
            </el-form-item>
          </el-form>
          <template #footer>
            <el-button @click="resetFilter">重置</el-button>
            <el-button type="primary" @click="applyFilter">应用筛选</el-button>
          </template>
        </el-dialog>

        <!-- 搜索弹窗 -->
        <el-dialog
          v-model="searchDialogVisible"
          title="搜索产品"
          width="400px"
          :close-on-click-modal="false"
          class="search-dialog"
        >
          <el-input
            v-model="searchKeyword"
            placeholder="请输入产品名称"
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
import { logger } from '@/utils/logger';
import { setupMenubarListeners } from '@/utils/menubarActions';
import { exportTableToCSV } from '@/utils/export';
import { DataBoard, TrendCharts, Operation, Sort, ArrowUp, Download, Refresh, Filter, Calendar, Search } from '@element-plus/icons-vue';

const route = useRoute();
const title = '产品能力视图';

// Loading状态
const loading = ref(false);

// 图表模式：'table' | 'chart'
const chartMode = ref<'table' | 'chart'>('table');

// 获取当前路由的操作按钮（用于移动端筛选栏）
const currentMenubarActions = computed(() => {
  return (route.meta.menubarActions as string[]) || [];
});

// 操作按钮映射
const actionMap: Record<string, { icon: any; text: string }> = {
  export: { icon: markRaw(Download), text: '导出数据' },
  refresh: { icon: markRaw(Refresh), text: '刷新' },
  'chart-switch': { icon: markRaw(DataBoard), text: '图表切换' },
  filter: { icon: markRaw(Filter), text: '筛选' },
  'date-filter': { icon: markRaw(Calendar), text: '时间筛选' },
  search: { icon: markRaw(Search), text: '搜索' }
};

const getActionIcon = (action: string) => {
  return actionMap[action]?.icon || Download;
};

const getActionText = (action: string) => {
  return actionMap[action]?.text || '操作';
};

const tableData = ref([
  { name: '5G专网产品', category: '网络服务', status: '活跃', users: 1234, usage: 85, updateTime: '2024-01-20 10:30' },
  { name: '云存储服务', category: '云服务', status: '活跃', users: 856, usage: 92, updateTime: '2024-01-19 14:20' },
  { name: 'AI智能分析', category: '人工智能', status: '活跃', users: 642, usage: 78, updateTime: '2024-01-18 09:15' },
  { name: '物联网平台', category: 'IoT', status: '测试', users: 234, usage: 45, updateTime: '2024-01-17 16:45' },
  { name: '大数据分析', category: '数据分析', status: '活跃', users: 567, usage: 88, updateTime: '2024-01-16 11:30' },
]);

// 筛选相关
const filterDialogVisible = ref(false);
const filterForm = ref({
  usageRange: [0, 100] as [number, number],
  status: ''
});

// 已应用的筛选条件
const appliedFilter = ref({
  usageRange: [0, 100] as [number, number],
  status: ''
});

// 搜索相关
const searchDialogVisible = ref(false);
const searchKeyword = ref('');
const appliedSearchKeyword = ref('');

// 筛选后的数据
const filteredTableData = computed(() => {
  let result = [...tableData.value];

  // 使用已应用的筛选条件
  const [minUsage, maxUsage] = appliedFilter.value.usageRange;
  result = result.filter(item =>
    item.usage >= minUsage && item.usage <= maxUsage
  );

  if (appliedFilter.value.status) {
    result = result.filter(item => item.status === appliedFilter.value.status);
  }

  // 应用已确认的搜索关键词
  if (appliedSearchKeyword.value.trim()) {
    const keyword = appliedSearchKeyword.value.trim().toLowerCase();
    result = result.filter(item =>
      item.name.toLowerCase().includes(keyword) ||
      item.category.toLowerCase().includes(keyword)
    );
  }

  return result;
});

// 计算最大用户数（用于图表）
const maxUsers = computed(() => {
  return Math.max(...filteredTableData.value.map(item => item.users), 1);
});

// 获取柱状图渐变色
const getBarGradient = (usage: number) => {
  if (usage >= 80) return 'linear-gradient(90deg, #67c23a 0%, #85ce61 100%)';
  if (usage >= 60) return 'linear-gradient(90deg, #e6a23c 0%, #f0c78a 100%)';
  return 'linear-gradient(90deg, #f56c6c 0%, #f89898 100%)';
};

// 获取用户数柱状图渐变色
const getUsersGradient = (status: string) => {
  if (status === '活跃') return 'linear-gradient(180deg, #409eff 0%, #79bbff 100%)';
  return 'linear-gradient(180deg, #909399 0%, #c0c4cc 100%)';
};

const customColors = [
  { color: '#f56c6c', percentage: 20 },
  { color: '#e6a23c', percentage: 40 },
  { color: '#5cb87a', percentage: 60 },
  { color: '#1989fa', percentage: 80 },
  { color: '#6f7ad3', percentage: 100 },
];

const getProgressColor = (percentage: number) => {
  if (percentage >= 80) return '#67c23a';
  if (percentage >= 60) return '#e6a23c';
  return '#f56c6c';
};

// 统一的按钮处理函数
const handleAction = (action: string) => {
  switch (action) {
    case 'export':
      handleExport();
      break;
    case 'refresh':
      handleRefresh();
      break;
    case 'chart-switch':
      handleChartSwitch();
      break;
    case 'filter':
      handleFilter();
      break;
    case 'date-filter':
      handleDateFilter();
      break;
    case 'search':
      handleSearch();
      break;
    default:
      logger.warn('Unknown menubar action', { action });
  }
};

// 导出数据
const handleExport = () => {
  logger.info('Exporting product ability data');

  // 准备导出数据：将表格数据转换为可导出的格式
  const exportData = filteredTableData.value.map(row => ({
    产品名称: row.name,
    产品类别: row.category,
    状态: row.status,
    用户数: row.users,
    使用率: `${row.usage}%`,
    更新时间: row.updateTime
  }));

  exportTableToCSV(
    exportData,
    ['产品名称', '产品类别', '状态', '用户数', '使用率', '更新时间'],
    ['产品名称', '产品类别', '状态', '用户数', '使用率', '更新时间'],
    '产品能力数据'
  );
};

// 刷新数据
const handleRefresh = () => {
  logger.info('Refreshing product ability data');
  loading.value = true;

  // 真实刷新：重新生成数据（模拟从服务器获取新数据）
  setTimeout(() => {
    // 模拟数据更新：添加一些随机变化
    const now = new Date();
    const timeStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    tableData.value = tableData.value.map(item => ({
      ...item,
      users: item.users + Math.floor(Math.random() * 50 - 25), // 随机变化
      usage: Math.min(100, Math.max(0, item.usage + Math.floor(Math.random() * 10 - 5))), // 随机变化
      updateTime: timeStr
    }));

    loading.value = false;
    logger.info('Refresh completed', { rowCount: tableData.value.length });
  }, 800);
};

// 筛选
const handleFilter = () => {
  logger.info('Showing filter');
  filterDialogVisible.value = true;
};

// 应用筛选
const applyFilter = () => {
  logger.info('Applying filter', filterForm.value);
  filterDialogVisible.value = false;
  loading.value = true;

  // 将表单筛选条件应用到实际筛选
  appliedFilter.value = { ...filterForm.value };

  setTimeout(() => {
    loading.value = false;
    ElMessage.success('筛选条件已应用');
  }, 500);
};

// 重置筛选
const resetFilter = () => {
  filterForm.value = {
    usageRange: [0, 100],
    status: ''
  };
  appliedFilter.value = {
    usageRange: [0, 100],
    status: ''
  };
  ElMessage.info('筛选条件已重置');
};

// 时间筛选
const handleDateFilter = () => {
  logger.info('Showing date filter');
  ElMessage.info('打开时间筛选');
};

// 图表切换
const handleChartSwitch = () => {
  logger.info('Switching chart mode', { from: chartMode.value });
  chartMode.value = chartMode.value === 'table' ? 'chart' : 'table';
  ElMessage.success(`已切换到${chartMode.value === 'table' ? '表格' : '图表'}视图`);
};

// 搜索
const handleSearch = () => {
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

// 使用统一的事件监听工具
let cleanup: (() => void) | null = null;

onMounted(() => {
  const actions = (route.meta.menubarActions as string[]) || [];
  cleanup = setupMenubarListeners(actions, {
    export: handleExport,
    refresh: handleRefresh,
    filter: handleFilter,
    'date-filter': handleDateFilter,
    search: handleSearch,
    'chart-switch': handleChartSwitch
  });
  logger.debug('Menubar listeners setup for ProductAbility', { actions });
});

onUnmounted(() => {
  if (cleanup) {
    cleanup();
    logger.debug('Menubar listeners cleaned up for ProductAbility');
  }
});
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.view-container {
  padding: 0;
  height: 100%;
  background: linear-gradient(135deg, #F0F7FF 0%, #E8F4FF 50%, #E0F2FF 100%);
  border-radius: $border-radius-lg;
  box-shadow: 0 4px 20px rgba(0, 145, 213, 0.08);
}

.main-card {
  height: 100%;
  display: flex;
  flex-direction: column;

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .page-title {
      font-size: $font-size-h2;
      font-weight: $font-weight-bold;
      color: $color-text-primary;
      margin: 0;
    }
  }
}

.content {
  flex: 1;

  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: $spacing-md;

  .stat-card {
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
      transform: translateY(-4px);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba($color-primary, 0.15);
      border-color: rgba($color-primary, 0.2);

      &::before {
        opacity: 1;
      }

      .stat-icon {
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
      }
    }

    .stat-item {
      display: flex;
      align-items: flex-start;
      gap: $spacing-lg;
      padding: $spacing-sm 0;

      .stat-icon {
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

        .stat-value {
          font-size: 32px;
          font-weight: $font-weight-bold;
          color: $color-text-primary;
          line-height: 1.2;
          margin-bottom: $spacing-xs;
          letter-spacing: -0.5px;
          background: linear-gradient(135deg, $color-text-primary 0%, color-mix(in srgb, $color-text-primary 90%, white 10%) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .stat-label {
          font-size: $font-size-body;
          color: $color-text-regular;
          margin-bottom: $spacing-sm;
          font-weight: $font-weight-medium;
        }

        .stat-trend {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: $font-size-small;
          padding: 2px 8px;
          border-radius: $border-radius-base;
          background: rgba($color-success, 0.1);
          color: $color-success;
          font-weight: $font-weight-medium;
          margin-top: $spacing-xs;

          &.positive {
            background: rgba($color-success, 0.1);
            color: $color-success;
          }

          &.negative {
            background: rgba($color-danger, 0.1);
            color: $color-danger;
          }

          .el-icon {
            font-size: 14px;
          }
        }
      }
    }

    .stat-footer {
      margin-top: $spacing-md;
      padding-top: $spacing-md;
      border-top: 1px solid rgba($color-primary, 0.1);
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: linear-gradient(135deg, rgba($color-primary, 0.02) 0%, transparent 100%);
      border-radius: 0 0 $border-radius-lg $border-radius-lg;

      .stat-detail {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        padding: 0 $spacing-xs;

        .detail-label {
          font-size: $font-size-small;
          color: $color-text-secondary;
          font-weight: $font-weight-normal;
        }

        .detail-value {
          font-size: $font-size-body;
          font-weight: $font-weight-bold;
          color: $color-primary;
          padding: 2px 8px;
          background: rgba($color-primary, 0.08);
          border-radius: $border-radius-base;
        }
      }

      .stat-progress {
        width: 100%;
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
  display: flex;
  flex-direction: column;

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

// 图表视图样式
.chart-view {
  padding: $spacing-md;
  min-height: 400px;

  .chart-container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: $spacing-xl;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  }

  .chart-section {
    background: linear-gradient(135deg, #fafbfc 0%, #f5f7fa 100%);
    border-radius: $border-radius-lg;
    padding: $spacing-lg;
    border: 1px solid rgba($color-primary, 0.1);

    .chart-title {
      font-size: $font-size-body;
      font-weight: $font-weight-bold;
      color: $color-text-primary;
      margin: 0 0 $spacing-lg 0;
      padding-bottom: $spacing-sm;
      border-bottom: 2px solid rgba($color-primary, 0.1);
    }
  }

  // 横向柱状图
  .bar-chart {
    display: flex;
    flex-direction: column;
    gap: $spacing-md;

    .bar-item {
      display: flex;
      align-items: center;
      gap: $spacing-md;

      .bar-label {
        width: 100px;
        font-size: $font-size-small;
        color: $color-text-regular;
        text-align: right;
        flex-shrink: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .bar-wrapper {
        flex: 1;
        height: 28px;
        background: rgba($color-primary, 0.05);
        border-radius: $border-radius-base;
        overflow: hidden;

        .bar-fill {
          height: 100%;
          border-radius: $border-radius-base;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          padding-right: $spacing-sm;
          transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          min-width: 50px;

          .bar-value {
            font-size: $font-size-small;
            font-weight: $font-weight-bold;
            color: white;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
          }
        }
      }
    }
  }

  // 纵向柱状图
  .users-chart {
    display: flex;
    justify-content: space-around;
    align-items: flex-end;
    height: 200px;
    padding-top: $spacing-md;

    .users-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: $spacing-sm;
      flex: 1;
      max-width: 60px;

      .users-bar-wrapper {
        width: 40px;
        height: 160px;
        background: rgba($color-primary, 0.05);
        border-radius: $border-radius-base;
        display: flex;
        align-items: flex-end;
        overflow: hidden;

        .users-bar {
          width: 100%;
          border-radius: $border-radius-base;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding-top: $spacing-xs;
          transition: height 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          min-height: 30px;

          .users-value {
            font-size: 11px;
            font-weight: $font-weight-bold;
            color: white;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
          }
        }
      }

      .users-label {
        font-size: 11px;
        color: $color-text-secondary;
        text-align: center;
        white-space: nowrap;
      }
    }
  }

  .chart-legend {
    display: flex;
    justify-content: center;
    gap: $spacing-lg;
    margin-top: $spacing-lg;
    padding-top: $spacing-md;
    border-top: 1px solid rgba($color-primary, 0.1);

    .legend-item {
      display: flex;
      align-items: center;
      gap: $spacing-xs;
      font-size: $font-size-small;
      color: $color-text-secondary;

      .legend-dot {
        width: 12px;
        height: 12px;
        border-radius: 50%;
      }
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
