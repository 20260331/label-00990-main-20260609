<template>
  <div class="view-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <div class="header-left">
            <h3>客户运营板块</h3>
            <el-tag type="success" size="small">运营中</el-tag>
          </div>
          <!-- 移动端操作按钮栏 -->
          <div class="mobile-filter-bar" @click.stop>
            <el-button
              v-for="action in currentMenubarActions"
              :key="action"
              class="mobile-action-button"
              :icon="getActionIcon(action)"
              @click.stop="handleMobileAction(action)"
              size="default"
            >
              {{ getActionText(action) }}
            </el-button>
          </div>
        </div>
      </template>

      <div class="content">
        <el-table v-loading="loading" :data="filteredData" stripe style="width: 100%">
          <el-table-column prop="name" label="客户名称" min-width="180" :sortable="false" />
          <el-table-column prop="type" label="客户类型" min-width="150" :sortable="false" />
          <el-table-column prop="level" label="客户等级" min-width="140" :sortable="false">
            <template #default="scope">
              <el-tag :type="scope.row.level === 'VIP' ? 'danger' : scope.row.level === '重要' ? 'warning' : 'info'">
                {{ scope.row.level }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="products" label="使用产品数" min-width="140" :sortable="false" />
          <el-table-column prop="revenue" label="月收入" min-width="180" :sortable="false">
            <template #default="scope">
              <span style="color: #67c23a; font-weight: 600;">¥{{ scope.row.revenue.toLocaleString() }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="status" label="状态" min-width="120" :sortable="false">
            <template #default="scope">
              <el-tag :type="scope.row.status === '活跃' ? 'success' : 'info'">
                {{ scope.row.status }}
              </el-tag>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-card>

    <!-- 筛选弹窗 -->
    <el-dialog
      v-model="filterDialogVisible"
      title="筛选条件"
      width="500px"
      :close-on-click-modal="false"
    >
      <el-form :model="filterForm" label-width="80px">
        <el-form-item label="客户类型">
          <el-select v-model="filterForm.type" placeholder="全部" clearable style="width: 100%">
            <el-option label="金融" value="金融" />
            <el-option label="科技" value="科技" />
            <el-option label="互联网" value="互联网" />
            <el-option label="通信" value="通信" />
          </el-select>
        </el-form-item>
        <el-form-item label="客户等级">
          <el-select v-model="filterForm.level" placeholder="全部" clearable style="width: 100%">
            <el-option label="VIP" value="VIP" />
            <el-option label="重要" value="重要" />
            <el-option label="普通" value="普通" />
          </el-select>
        </el-form-item>
        <el-form-item label="月收入">
          <el-slider
            v-model="filterForm.revenueRange"
            range
            :min="0"
            :max="300000"
            :step="10000"
            :format-tooltip="(val: number) => `¥${val.toLocaleString()}`"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="resetFilter">重置</el-button>
        <el-button type="primary" @click="applyFilter">应用筛选</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, markRaw } from 'vue';
import { useRoute } from 'vue-router';
import { ElMessage } from 'element-plus';
import { Download, Refresh, Filter } from '@element-plus/icons-vue';
import { exportTableToCSV } from '@/utils/export';
import { logger } from '@/utils/logger';
import { setupMenubarListeners } from '@/utils/menubarActions';

const route = useRoute();
const loading = ref(false);

// 获取父路由的操作按钮
const currentMenubarActions = computed(() => {
  const matchedRoutes = [...route.matched].reverse();
  const routeWithActions = matchedRoutes.find(r => r.meta.menubarActions);
  const actions = (routeWithActions?.meta.menubarActions as string[]) || [];
  return actions;
});

// 操作按钮映射
const actionMap: Record<string, { icon: any; text: string }> = {
  export: { icon: markRaw(Download), text: '导出数据' },
  refresh: { icon: markRaw(Refresh), text: '刷新' },
  filter: { icon: markRaw(Filter), text: '筛选' }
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
    case 'filter':
      handleFilter();
      break;
    default:
      logger.warn('Unknown mobile action', { action });
  }
};

// 原始数据
const originalData = [
  { name: '中国银行', type: '金融', level: 'VIP', products: 12, revenue: 125000, status: '活跃' },
  { name: '华为技术', type: '科技', level: '重要', products: 8, revenue: 98000, status: '活跃' },
  { name: '阿里巴巴', type: '互联网', level: '重要', products: 15, revenue: 156000, status: '活跃' },
  { name: '腾讯科技', type: '互联网', level: 'VIP', products: 10, revenue: 142000, status: '活跃' },
  { name: '中国移动', type: '通信', level: 'VIP', products: 20, revenue: 234000, status: '活跃' },
];

const customerData = ref([...originalData]);

// 筛选相关
const filterDialogVisible = ref(false);
const filterForm = ref({
  type: '',
  level: '',
  revenueRange: [0, 300000] as [number, number]
});

// 已应用的筛选条件
const appliedFilter = ref({
  type: '',
  level: '',
  revenueRange: [0, 300000] as [number, number]
});

// 筛选后的数据
const filteredData = computed(() => {
  let result = [...customerData.value];

  if (appliedFilter.value.type) {
    result = result.filter(item => item.type === appliedFilter.value.type);
  }

  if (appliedFilter.value.level) {
    result = result.filter(item => item.level === appliedFilter.value.level);
  }

  const [minRevenue, maxRevenue] = appliedFilter.value.revenueRange;
  result = result.filter(item => item.revenue >= minRevenue && item.revenue <= maxRevenue);

  return result;
});

// 导出数据
const handleExport = () => {
  logger.info('Exporting customer data');
  const exportData = filteredData.value.map(row => ({
    客户名称: row.name,
    客户类型: row.type,
    客户等级: row.level,
    使用产品数: row.products,
    月收入: `¥${row.revenue.toLocaleString()}`,
    状态: row.status
  }));

  exportTableToCSV(
    exportData,
    ['客户名称', '客户类型', '客户等级', '使用产品数', '月收入', '状态'],
    ['客户名称', '客户类型', '客户等级', '使用产品数', '月收入', '状态'],
    '客户运营数据'
  );
};

// 刷新数据
const refreshData = () => {
  logger.info('Refreshing customer data');
  loading.value = true;

  setTimeout(() => {
    customerData.value = customerData.value.map(item => ({
      ...item,
      revenue: item.revenue + Math.floor(Math.random() * 10000 - 5000),
      products: Math.max(1, item.products + Math.floor(Math.random() * 3 - 1))
    }));

    loading.value = false;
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

  appliedFilter.value = { ...filterForm.value };

  setTimeout(() => {
    loading.value = false;
    // 移除提示消息，静默应用筛选
  }, 500);
};

// 重置筛选
const resetFilter = () => {
  filterForm.value = {
    type: '',
    level: '',
    revenueRange: [0, 300000]
  };
  appliedFilter.value = {
    type: '',
    level: '',
    revenueRange: [0, 300000]
  };
  ElMessage.info('筛选条件已重置');
};

// 设置菜单栏事件监听器（大屏幕）
let cleanup: (() => void) | null = null;

onMounted(() => {
  const actions = (route.meta.menubarActions as string[]) || [];
  // 从父路由获取操作按钮配置
  const matchedRoutes = [...route.matched].reverse();
  const routeWithActions = matchedRoutes.find(r => r.meta.menubarActions);
  const parentActions = (routeWithActions?.meta.menubarActions as string[]) || [];

  cleanup = setupMenubarListeners(parentActions.length > 0 ? parentActions : actions, {
    export: handleExport,
    refresh: refreshData,
    filter: handleFilter
  });
  logger.debug('Menubar listeners setup for CustomerOperation', { actions: parentActions.length > 0 ? parentActions : actions });
});

onUnmounted(() => {
  if (cleanup) {
    cleanup();
    cleanup = null;
  }
});
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.view-container {
  padding: 0;
  height: 100%;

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

        .header-left {
          display: flex;
          align-items: center;
          gap: $spacing-sm;

          h3 {
            margin: 0;
          }
        }
      }
    }

    .el-card__body {
      flex: 1;
      overflow: auto;
    }
  }
}

.mobile-filter-bar {
  display: flex !important;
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

// 大屏设备隐藏移动端筛选栏（>1365px）
@media (min-width: 1366px) {
  .mobile-filter-bar {
    display: none !important;
  }
}
</style>
