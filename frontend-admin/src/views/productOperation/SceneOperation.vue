<template>
  <div class="view-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <h3>高价值高频场景板块</h3>
          <el-tag type="warning" size="small">重点场景</el-tag>
        </div>
      </template>

      <div class="content">
        <div class="scenes-grid">
          <el-card v-for="scene in scenes" :key="scene.id" class="scene-card" shadow="hover">
            <div class="scene-header">
              <el-icon class="scene-icon" :style="{ color: scene.color }">
                <component :is="scene.icon" />
              </el-icon>
              <div class="scene-info">
                <div class="scene-name">{{ scene.name }}</div>
                <div class="scene-desc">{{ scene.description }}</div>
              </div>
            </div>
            <div class="scene-stats">
              <div class="stat">
                <div class="stat-value">{{ scene.usage }}</div>
                <div class="stat-label">使用次数</div>
              </div>
              <div class="stat">
                <div class="stat-value">{{ scene.users }}</div>
                <div class="stat-label">用户数</div>
              </div>
              <div class="stat">
                <div class="stat-value">{{ scene.revenue }}万</div>
                <div class="stat-label">月收入</div>
              </div>
            </div>
          </el-card>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, markRaw } from 'vue';
import { DataLine, Calendar, Filter, Search, TrendCharts } from '@element-plus/icons-vue';

const scenes = ref([
  { id: 1, name: '智能客服', description: 'AI驱动的客户服务场景', icon: markRaw(DataLine), color: '#409EFF', usage: '12.5K', users: 856, revenue: 234 },
  { id: 2, name: '数据分析', description: '实时数据分析和报表', icon: markRaw(TrendCharts), color: '#67C23A', usage: '8.3K', users: 642, revenue: 189 },
  { id: 3, name: '日程管理', description: '企业日程和会议管理', icon: markRaw(Calendar), color: '#E6A23C', usage: '15.2K', users: 1234, revenue: 312 },
  { id: 4, name: '内容筛选', description: '智能内容推荐和筛选', icon: markRaw(Filter), color: '#F56C6C', usage: '9.7K', users: 789, revenue: 267 },
  { id: 5, name: '智能搜索', description: '企业级智能搜索引擎', icon: markRaw(Search), color: '#909399', usage: '18.6K', users: 1456, revenue: 445 },
  { id: 6, name: '报表生成', description: '自动化报表生成工具', icon: markRaw(DataLine), color: '#409EFF', usage: '6.4K', users: 523, revenue: 156 },
]);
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
      }
    }

    .el-card__body {
      flex: 1;
      overflow: auto;
    }
  }
}

.scenes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: $spacing-lg;
}

.scene-card {
  transition: $transition-base;

  .scene-header {
    display: flex;
    align-items: flex-start;
    gap: $spacing-md;
    margin-bottom: $spacing-lg;

    .scene-icon {
      font-size: 32px;
      flex-shrink: 0;
    }

    .scene-info {
      flex: 1;

      .scene-name {
        font-size: $font-size-h3;
        font-weight: $font-weight-bold;
        color: $color-text-primary;
        margin-bottom: $spacing-xs;
      }

      .scene-desc {
        font-size: $font-size-small;
        color: $color-text-secondary;
      }
    }
  }

  .scene-stats {
    display: flex;
    justify-content: space-around;
    padding: $spacing-md 0;
    border-top: 1px solid $border-color-light;
    border-bottom: 1px solid $border-color-light;

    .stat {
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

  .scene-actions {
    display: flex;
    gap: $spacing-sm;
  }
}
</style>
