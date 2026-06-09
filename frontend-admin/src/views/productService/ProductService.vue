<template>
  <div class="view-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <h3>产品服务视图</h3>
          <el-tag type="success" size="small">服务中</el-tag>
        </div>
      </template>

      <div class="content">
        <div class="service-overview">
          <el-row :gutter="20">
            <el-col :span="6">
              <el-card class="overview-card" shadow="hover">
                <div class="overview-header">
                  <div class="overview-icon-wrapper" style="background: linear-gradient(135deg, #409EFF 0%, #66B1FF 100%);">
                    <el-icon><Service /></el-icon>
                  </div>
                  <div class="overview-content">
                    <div class="overview-value">24/7</div>
                    <div class="overview-label">服务可用性</div>
                    <div class="overview-desc">全天候运行</div>
                  </div>
                </div>
                <div class="overview-footer">
                  <div class="overview-trend positive">
                    <el-icon><CircleCheck /></el-icon>
                    <span>运行正常</span>
                  </div>
                </div>
              </el-card>
            </el-col>
            <el-col :span="6">
              <el-card class="overview-card" shadow="hover">
                <div class="overview-header">
                  <div class="overview-icon-wrapper" style="background: linear-gradient(135deg, #67C23A 0%, #85CE61 100%);">
                    <el-icon><Clock /></el-icon>
                  </div>
                  <div class="overview-content">
                    <div class="overview-value">< 2s</div>
                    <div class="overview-label">平均响应时间</div>
                    <div class="overview-desc">毫秒级响应</div>
                  </div>
                </div>
                <div class="overview-footer">
                  <div class="overview-trend positive">
                    <el-icon><ArrowUp /></el-icon>
                    <span>较上月 -0.3s</span>
                  </div>
                </div>
              </el-card>
            </el-col>
            <el-col :span="6">
              <el-card class="overview-card" shadow="hover">
                <div class="overview-header">
                  <div class="overview-icon-wrapper" style="background: linear-gradient(135deg, #E6A23C 0%, #EEBE77 100%);">
                    <el-icon><Warning /></el-icon>
                  </div>
                  <div class="overview-content">
                    <div class="overview-value">3</div>
                    <div class="overview-label">待处理问题</div>
                    <div class="overview-desc">低优先级</div>
                  </div>
                </div>
                <div class="overview-footer">
                  <div class="overview-trend">
                    <el-icon><ArrowDown /></el-icon>
                    <span>较上月 -5</span>
                  </div>
                </div>
              </el-card>
            </el-col>
            <el-col :span="6">
              <el-card class="overview-card" shadow="hover">
                <div class="overview-header">
                  <div class="overview-icon-wrapper" style="background: linear-gradient(135deg, #F56C6C 0%, #F78989 100%);">
                    <el-icon><User /></el-icon>
                  </div>
                  <div class="overview-content">
                    <div class="overview-value">1,234</div>
                    <div class="overview-label">服务用户数</div>
                    <div class="overview-desc">活跃用户</div>
                  </div>
                </div>
                <div class="overview-footer">
                  <div class="overview-trend positive">
                    <el-icon><ArrowUp /></el-icon>
                    <span>较上月 +156</span>
                  </div>
                </div>
              </el-card>
            </el-col>
          </el-row>
        </div>

        <el-card class="service-list" shadow="never">
          <template #header>
            <div class="table-header">
              <span>服务列表</span>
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

          <el-table v-loading="loading" :data="filteredServiceData" stripe style="width: 100%">
            <el-table-column prop="name" label="服务名称" min-width="140" :sortable="false" />
            <el-table-column prop="type" label="服务类型" min-width="120" :sortable="false" />
            <el-table-column prop="status" label="状态" min-width="100" :sortable="false">
              <template #default="scope">
                <el-tag :type="scope.row.status === '运行中' ? 'success' : 'danger'">
                  {{ scope.row.status }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="uptime" label="运行时长" min-width="120" :sortable="false" />
            <el-table-column prop="requests" label="请求数" min-width="100" :sortable="false" />
            <el-table-column prop="responseTime" label="响应时间" min-width="120" :sortable="false">
              <template #default="scope">
                <span :style="{ color: scope.row.responseTime < 2 ? '#67c23a' : '#e6a23c' }">
                  {{ scope.row.responseTime }}s
                </span>
              </template>
            </el-table-column>
          </el-table>
        </el-card>

        <!-- 筛选弹窗 -->
        <el-dialog
          v-model="filterDialogVisible"
          title="筛选条件"
          width="400px"
          :close-on-click-modal="false"
          class="filter-dialog"
        >
          <el-form :model="filterForm" label-width="80px">
            <el-form-item label="状态">
              <el-select v-model="filterForm.status" placeholder="全部" clearable style="width: 100%">
                <el-option label="运行中" value="运行中" />
                <el-option label="已停止" value="已停止" />
              </el-select>
            </el-form-item>
            <el-form-item label="服务类型">
              <el-select v-model="filterForm.type" placeholder="全部" clearable style="width: 100%">
                <el-option label="网关" value="网关" />
                <el-option label="数据库" value="数据库" />
                <el-option label="缓存" value="缓存" />
                <el-option label="消息" value="消息" />
                <el-option label="存储" value="存储" />
              </el-select>
            </el-form-item>
          </el-form>
          <template #footer>
            <el-button @click="resetFilter">重置</el-button>
            <el-button type="primary" @click="applyFilter">应用筛选</el-button>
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
import { setupMenubarListeners, handleFilter } from '@/utils/menubarActions';
import { logger } from '@/utils/logger';
import { Service, Clock, Warning, User, CircleCheck, ArrowUp, ArrowDown, Refresh, Filter } from '@element-plus/icons-vue';

const route = useRoute();

// Loading状态
const loading = ref(false);

// 获取当前路由的操作按钮（用于移动端筛选栏）
const currentMenubarActions = computed(() => {
  return (route.meta.menubarActions as string[]) || [];
});

// 操作按钮映射
const actionMap: Record<string, { icon: any; text: string }> = {
  refresh: { icon: markRaw(Refresh), text: '刷新' },
  filter: { icon: markRaw(Filter), text: '筛选' }
};

const getActionIcon = (action: string) => {
  return actionMap[action]?.icon || Refresh;
};

const getActionText = (action: string) => {
  return actionMap[action]?.text || '操作';
};

// 移动端操作按钮处理
const handleMobileAction = (action: string) => {
  switch (action) {
    case 'refresh':
      refreshData();
      break;
    case 'filter':
      showFilter();
      break;
    default:
      logger.warn('Unknown mobile action', { action });
  }
};

const serviceData = ref([
  { name: 'API网关服务', type: '网关', status: '运行中', uptime: '15天', requests: '125K', responseTime: 1.2 },
  { name: '数据库服务', type: '数据库', status: '运行中', uptime: '30天', requests: '89K', responseTime: 0.8 },
  { name: '缓存服务', type: '缓存', status: '运行中', uptime: '12天', requests: '234K', responseTime: 0.5 },
  { name: '消息队列', type: '消息', status: '运行中', uptime: '8天', requests: '67K', responseTime: 1.5 },
  { name: '文件存储', type: '存储', status: '运行中', uptime: '20天', requests: '156K', responseTime: 2.1 },
]);

// 筛选相关
const filterDialogVisible = ref(false);
const filterForm = ref({
  status: '',
  type: ''
});

// 已应用的筛选条件（点击应用筛选后才更新）
const appliedFilter = ref({
  status: '',
  type: ''
});

// 筛选后的数据
const filteredServiceData = computed(() => {
  let result = [...serviceData.value];

  // 使用已应用的筛选条件
  if (appliedFilter.value.status) {
    result = result.filter(item => item.status === appliedFilter.value.status);
  }

  if (appliedFilter.value.type) {
    result = result.filter(item => item.type === appliedFilter.value.type);
  }

  return result;
});

// 刷新数据回调
const refreshData = () => {
  logger.info('Refreshing service data');
  loading.value = true;

  setTimeout(() => {
    // 真实刷新：更新运行时长和请求数
    serviceData.value = serviceData.value.map(item => {
      const daysMatch = item.uptime.match(/(\d+)/);
      const days = daysMatch ? parseInt(daysMatch[1]) + 1 : 1;
      const requestsNum = parseInt(item.requests.replace('K', '')) || 0;
      const newRequests = requestsNum + Math.floor(Math.random() * 10);
      const newResponseTime = parseFloat((Math.max(0.1, item.responseTime + (Math.random() * 0.4 - 0.2))).toFixed(1));

      return {
        ...item,
        uptime: `${days}天`,
        requests: `${newRequests}K`,
        responseTime: newResponseTime
      };
    });

    loading.value = false;
    logger.info('Refresh completed', { rowCount: serviceData.value.length });
  }, 800);
};

// 筛选回调
const showFilter = () => {
  logger.info('Showing service filter');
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
    status: '',
    type: ''
  };
  appliedFilter.value = {
    status: '',
    type: ''
  };
  ElMessage.info('筛选条件已重置');
};

// 设置事件监听
let cleanup: (() => void) | null = null;

onMounted(() => {
  const actions = (route.meta.menubarActions as string[]) || [];
  cleanup = setupMenubarListeners(actions, {
    refresh: refreshData,
    filter: () => handleFilter(showFilter)
  });
  logger.debug('Menubar listeners setup for ProductService', { actions });
});

onUnmounted(() => {
  if (cleanup) {
    cleanup();
    logger.debug('Menubar listeners cleaned up for ProductService');
  }
});
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.view-container {
  padding: 0;
  height: 100%;
  background: linear-gradient(135deg, #F5F0FF 0%, #EDE0FF 50%, #E5D0FF 100%);
  border-radius: $border-radius-lg;
  box-shadow: 0 4px 20px rgba(144, 147, 153, 0.08);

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

.service-overview {
  margin-bottom: $spacing-lg;

  .overview-card {
    .overview-header {
      display: flex;
      align-items: flex-start;
      gap: $spacing-md;
      margin-bottom: $spacing-md;

      .overview-icon-wrapper {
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

      .overview-content {
        flex: 1;

        .overview-value {
          font-size: 24px;
          font-weight: $font-weight-bold;
          color: $color-text-primary;
          line-height: 1.2;
          margin-bottom: 4px;
        }

        .overview-label {
          font-size: $font-size-small;
          color: $color-text-secondary;
          margin-bottom: 2px;
        }

        .overview-desc {
          font-size: $font-size-small;
          color: $color-text-secondary;
          opacity: 0.8;
        }
      }
    }

    .overview-footer {
      padding-top: $spacing-md;
      border-top: 1px solid $border-color-light;

      .overview-trend {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: $font-size-small;
        color: $color-text-secondary;

        &.positive {
          color: $color-success;
        }

        .el-icon {
          font-size: 14px;
        }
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

.service-list {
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
  .service-list .table-header .mobile-filter-bar {
    display: none !important;
  }
}
</style>
