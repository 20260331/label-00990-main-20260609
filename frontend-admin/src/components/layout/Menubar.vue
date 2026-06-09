<template>
  <div class="menubar-container">
    <div class="menubar-left">
      <div class="system-name-wrapper">
        <el-icon class="logo-icon-small"><DataBoard /></el-icon>
        <h1 class="system-name">中国移动政企数智化平台</h1>
      </div>
    </div>

    <!-- 中间操作按钮区域 -->
    <div class="menubar-middle">
      <el-button
        v-for="action in currentMenubarActions"
        :key="action"
        class="action-button"
        :icon="getActionIcon(action)"
        @click.stop="(event: Event) => handleActionClick(event, action)"
      >
        {{ getActionText(action) }}
      </el-button>
    </div>

    <div class="menubar-right">
      <el-dropdown trigger="click" placement="bottom-end">
        <div class="user-info">
          <div class="avatar-wrapper">
            <el-avatar :size="40" class="user-avatar">
              <el-icon><UserFilled /></el-icon>
            </el-avatar>
            <div class="avatar-badge"></div>
          </div>
          <div class="user-details">
            <span class="user-name">{{ userStore.userName || '管理员' }}</span>
          </div>
          <el-icon class="dropdown-icon"><ArrowDown /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu class="user-dropdown-menu">
            <el-dropdown-item :icon="User" @click="handleNavigate('/user/profile')">
              <span>个人中心</span>
            </el-dropdown-item>
            <el-dropdown-item :icon="Setting" @click="handleNavigate('/user/settings')">
              <span>账号设置</span>
            </el-dropdown-item>
            <el-dropdown-item :icon="QuestionFilled" @click="handleNavigate('/user/help')">
              <span>帮助中心</span>
            </el-dropdown-item>
            <el-dropdown-item divided :icon="SwitchButton" @click="handleLogout" class="logout-item">
              <span class="logout-text">退出登录</span>
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, markRaw } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useUserStore } from '@/store/userStore';
import { logger } from '@/utils/logger';
import {
  Download, Refresh, Filter, Calendar, Search, ArrowDown, User, Setting, QuestionFilled, SwitchButton, UserFilled, Sort, DataBoard, DataLine
} from '@element-plus/icons-vue';

const route = useRoute();
const router = useRouter();
const userStore = useUserStore();

const actionMap: Record<string, { icon: any; text: string }> = {
  export: { icon: markRaw(Download), text: '导出数据' },
  refresh: { icon: markRaw(Refresh), text: '刷新' },
  'chart-switch': { icon: markRaw(DataLine), text: '图表切换' },
  filter: { icon: markRaw(Filter), text: '筛选' },
  'date-filter': { icon: markRaw(Calendar), text: '时间筛选' },
  rank: { icon: markRaw(Sort), text: '排名' },
  search: { icon: markRaw(Search), text: '搜索' }
};

const currentMenubarActions = ref<string[]>([]);

const getCurrentActions = () => {
  return (route.meta.menubarActions as string[]) || [];
};

const handleActionClick = (event: Event, action: string) => {
  // 阻止事件冒泡，防止触发其他点击事件（如侧边栏折叠）
  event.stopPropagation();
  event.preventDefault();
  
  const eventName = `menubar:${action}`;
  logger.info('Dispatching menubar action event', { action, eventName });
  const customEvent = new CustomEvent(eventName);
  window.dispatchEvent(customEvent);
  logger.debug('Event dispatched', { eventName });
};

const getActionIcon = (action: string) => {
  return actionMap[action]?.icon || Download;
};

const getActionText = (action: string) => {
  return actionMap[action]?.text || '操作';
};

const handleNavigate = (path: string) => {
  router.push(path);
};

const handleLogout = () => {
  userStore.logout();
  router.push('/login');
};

watch(
  () => route.meta.menubarActions,
  () => {
    currentMenubarActions.value = getCurrentActions();
    logger.debug('Menubar actions updated', { actions: currentMenubarActions.value });
  },
  { immediate: true }
);
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.menubar-container {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 $spacing-lg;
  background: $color-primary;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  position: relative;
  z-index: $z-index-sticky;
}

.menubar-left {
  display: flex;
  align-items: center;
  gap: $spacing-md;
  flex: 0 0 auto;

  .system-name-wrapper {
    display: flex;
    align-items: center;
    gap: $spacing-md;

    .logo-icon-small {
      font-size: 24px;
      color: #fff;
    }
  }

  .system-name {
    font-size: $font-size-h3;
    font-weight: $font-weight-bold;
    color: #ffffff;
    margin: 0;
    letter-spacing: 0.5px;
  }
}

.menubar-middle {
  display: flex;
  align-items: center;
  gap: $spacing-md;
  flex: 1;
  justify-content: center;
  padding: 0 $spacing-lg;

  .action-button {
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.1) 100%);
    border: 1px solid rgba(255, 255, 255, 0.2);
    color: rgba(255, 255, 255, 0.9);
    font-size: $font-size-small;
    font-weight: $font-weight-medium;
    padding: $spacing-sm $spacing-md;
    border-radius: $border-radius-base;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    backdrop-filter: blur(8px);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    margin-left: 0;

    &:hover {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.18) 100%);
      border-color: rgba(255, 255, 255, 0.35);
      color: #ffffff;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(255, 255, 255, 0.1);
      transform: translateY(-1px);
    }

    &:active {
      transform: translateY(0);
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
    }

    :deep(.el-icon) {
      margin-right: 4px;
      font-size: 16px;
    }
  }
}

.menubar-right {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  flex: 0 0 auto;

  .user-info {
    display: flex;
    align-items: center;
    gap: $spacing-md;
    cursor: pointer;
    padding: $spacing-xs $spacing-lg;
    border-radius: $border-radius-lg;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    border: 1px solid rgba(255, 255, 255, 0.15);
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.08) 100%);
    backdrop-filter: blur(12px);
    position: relative;
    overflow: hidden;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
      transition: left 0.5s;
    }

    &:hover {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0.12) 100%);
      border-color: rgba(255, 255, 255, 0.3);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.1);

      &::before {
        left: 100%;
      }
    }

  }

  .avatar-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;

    .user-avatar {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.15) 100%);
      border: 2.5px solid rgba(255, 255, 255, 0.4);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.3);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

      .user-info:hover & {
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.4);
        border-color: rgba(255, 255, 255, 0.5);
      }
    }

    .avatar-badge {
      position: absolute;
      bottom: 0;
      right: 0;
      width: 12px;
      height: 12px;
      background: linear-gradient(135deg, #67c23a 0%, #85ce61 100%);
      border: 2px solid rgba(255, 255, 255, 0.9);
      border-radius: 50%;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
      animation: pulse 2s infinite;
    }
  }

  @keyframes pulse {
    0%, 100% {
      opacity: 1;
      transform: scale(1);
    }
    50% {
      opacity: 0.8;
      transform: scale(1.1);
    }
  }

  .user-details {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
    min-width: 60px;
  }

  .user-name {
    font-size: $font-size-body;
    color: rgba(255, 255, 255, 0.95);
    font-weight: $font-weight-bold;
    line-height: 1.3;
    letter-spacing: 0.3px;
  }

  .user-role {
    font-size: $font-size-small;
    color: rgba(255, 255, 255, 0.7);
    font-weight: $font-weight-normal;
    line-height: 1.2;
  }

  .dropdown-icon {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.75);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    margin-left: $spacing-xs;
  }

  .user-info:hover .dropdown-icon {
    color: #ffffff;
  }

  // 下拉菜单美化
  :deep(.user-dropdown-menu) {
    border-radius: $border-radius-lg;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.15);
    background: linear-gradient(135deg, #2d2d2d 0%, #1f1f1f 100%);
    padding: 0;
    margin-top: $spacing-md;
    overflow: hidden;
    min-width: 200px;
    .el-dropdown-menu__item {
      padding: $spacing-md $spacing-lg;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
      margin: 2px $spacing-xs;
      border-radius: $border-radius-base;
      color: rgba(255, 255, 255, 0.85);
      display: flex;
      align-items: center;
      gap: $spacing-sm;

      &:hover {
        background: linear-gradient(90deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.06) 100%);
        color: #ffffff;
        box-shadow: inset 4px 0 0 rgba(255, 255, 255, 0.3);
      }

      &.logout-item {
        margin-top: $spacing-sm;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        padding-top: $spacing-md;

        .logout-text {
          color: #f56c6c;
          font-weight: $font-weight-medium;
        }

        &:hover {
          background: linear-gradient(90deg, rgba(245, 108, 108, 0.2) 0%, rgba(245, 108, 108, 0.1) 100%);
          box-shadow: inset 4px 0 0 #f56c6c;
        }
      }
    }
  }
}

// 小屏设备隐藏中间操作按钮（≤1365px）
@media (max-width: 1365px) {
  .menubar-middle {
    display: none;
  }
}

@media (max-width: 768px) {
  .system-name {
    font-size: $font-size-body;
  }

  .user-details {
    display: none;
  }

  .user-info {
    padding: $spacing-xs;
  }
}
</style>
