<template>
  <div class="settings-container">
    <el-card class="settings-card">
      <template #header>
        <div class="card-header">
          <h2>账号设置</h2>
        </div>
      </template>

      <div class="settings-content">
        <el-tabs v-model="activeTab" class="settings-tabs">
          <el-tab-pane label="基本信息"  name="basic">
            <el-card class="form-card">
              <el-form :model="basicForm" label-width="80px" class="settings-form">
                <el-form-item label="用户名">
                  <el-input v-model="basicForm.username" placeholder="请输入用户名" size="large" />
                </el-form-item>
                <el-form-item label="邮箱">
                  <el-input v-model="basicForm.email" placeholder="请输入邮箱" size="large" />
                </el-form-item>
                <el-form-item label="手机号">
                  <el-input v-model="basicForm.phone" placeholder="请输入手机号" size="large" />
                </el-form-item>
              </el-form>
              <div class="form-actions">
                <el-button @click="resetBasicInfo">重置</el-button>
                <el-button type="primary" @click="saveBasicInfo">保存</el-button>
              </div>
            </el-card>
          </el-tab-pane>

          <el-tab-pane label="通知设置" name="notification">
            <el-card class="form-card">
              <el-form label-width="80px" class="settings-form">
                <el-form-item label="邮件通知">
                  <el-switch v-model="notificationSettings.email" />
                </el-form-item>
                <el-form-item label="系统消息">
                  <el-switch v-model="notificationSettings.system" />
                </el-form-item>
              </el-form>
              <div class="form-actions">
                <el-button type="primary" @click="saveNotificationSettings">保存设置</el-button>
              </div>
            </el-card>
          </el-tab-pane>
        </el-tabs>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import { useUserStore } from '@/store/userStore';

const userStore = useUserStore();
const activeTab = ref('basic');

// 默认值
const defaultBasicForm = {
  username: '管理员用户',
  email: 'admin@example.com',
  phone: '138****8888'
};

const defaultNotificationSettings = {
  email: true,
  system: true
};

// 从 localStorage 加载数据
const loadSavedData = () => {
  // 加载基本信息
  const savedBasicInfo = localStorage.getItem('user_basic_info');
  if (savedBasicInfo) {
    try {
      const parsed = JSON.parse(savedBasicInfo);
      basicForm.value = { ...defaultBasicForm, ...parsed };
    } catch (e) {
      basicForm.value = { ...defaultBasicForm };
    }
  } else {
    // 如果没有保存的数据，使用 userStore 中的数据
    if (userStore.userName) {
      basicForm.value.username = userStore.userName;
    }
    basicForm.value = { ...defaultBasicForm, ...basicForm.value };
  }

  // 加载通知设置
  const savedNotificationSettings = localStorage.getItem('user_notification_settings');
  if (savedNotificationSettings) {
    try {
      notificationSettings.value = JSON.parse(savedNotificationSettings);
    } catch (e) {
      notificationSettings.value = { ...defaultNotificationSettings };
    }
  } else {
    notificationSettings.value = { ...defaultNotificationSettings };
  }
};

const basicForm = ref({ ...defaultBasicForm });
const notificationSettings = ref({ ...defaultNotificationSettings });

// 保存基本信息
const saveBasicInfo = () => {
  // 保存到 localStorage
  localStorage.setItem('user_basic_info', JSON.stringify(basicForm.value));

  // 更新 userStore
  if (basicForm.value.username) {
    userStore.setUserName(basicForm.value.username);
  }

  ElMessage.success('基本信息保存成功');
};

// 重置基本信息
const resetBasicInfo = () => {
  basicForm.value = { ...defaultBasicForm };
  // 如果 userStore 有用户名，使用它
  if (userStore.userName) {
    basicForm.value.username = userStore.userName;
  }
  ElMessage.info('已重置为默认值');
};

// 保存通知设置
const saveNotificationSettings = () => {
  // 保存到 localStorage
  localStorage.setItem('user_notification_settings', JSON.stringify(notificationSettings.value));
  ElMessage.success('通知设置保存成功');
};

// 组件挂载时加载保存的数据
onMounted(() => {
  loadSavedData();
});
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.settings-container {
  padding: 0;
  height: 100%;
  background: linear-gradient(135deg, #FFF5F0 0%, #FFEBE0 50%, #FFE1D0 100%);
  border-radius: $border-radius-lg;
}

.settings-card {
  height: 100%;

  .card-header {
    h2 {
      font-size: $font-size-h2;
      font-weight: $font-weight-bold;
      color: $color-text-primary;
      margin: 0;
    }
  }
}

.settings-content {
  .settings-tabs {
    :deep(.el-tabs__header) {
      border-bottom: 2px solid rgba(0, 145, 213, .1);
      background: linear-gradient(135deg, rgba($color-primary, 0.08) 0%, rgba($color-primary, 0.03) 100%);
      border-radius: $border-radius-lg $border-radius-lg 0 0;
      padding: $spacing-xs;
      margin: 0;
    }

    :deep(.el-tabs__nav-wrap) {
      &::after {
        display: none;
      }
    }

    :deep(.el-tabs__item) {
      font-size: $font-size-body;
      font-weight: $font-weight-medium;
      color: $color-text-regular;
      padding: $spacing-sm $spacing-lg;
      border-radius: $border-radius-base;
      transition: $transition-base;
      margin-right: $spacing-sm;

      &:hover {
        color: $color-primary;
        background: rgba($color-primary, 0.05);
      }

      &.is-active {
        color: $color-primary;
        font-weight: $font-weight-medium; // 保持与未激活状态相同的字重
        background: rgba(255, 255, 255, 0.9);
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
      }
    }

    :deep(.el-tabs__active-bar) {
      display: none;
    }

    :deep(.el-tabs__content) {
      padding: $spacing-xl;
      background: linear-gradient(135deg,rgba(0,145,213,.08) 0%,rgba(0,145,213,.03) 100%);
      border-radius: 0 0 $border-radius-lg $border-radius-lg;
    }
  }

  .form-card {
    background: $bg-color-white;
    border-radius: $border-radius-lg;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
    border: 2px solid rgba($color-primary, 0.1);
    position: relative;
    overflow: hidden;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, $color-primary 0%, color-mix(in srgb, $color-primary 85%, white 15%) 50%, $color-primary 100%);
    }

    :deep(.el-card__body) {
      padding: $spacing-xl;
    }
  }

  .form-section {
    margin-bottom: $spacing-xl;

    &:last-child {
      margin-bottom: 0;
    }

    .section-title {
      font-size: $font-size-h3;
      font-weight: $font-weight-bold;
      color: $color-text-primary;
      margin: 0 0 $spacing-lg 0;
      padding-bottom: $spacing-md;
      border-bottom: 2px solid rgba($color-primary, 0.1);
      display: flex;
      align-items: center;
      gap: $spacing-sm;

      &::before {
        content: '';
        width: 4px;
        height: 20px;
        background: linear-gradient(180deg, $color-primary 0%, color-mix(in srgb, $color-primary 85%, white 15%) 100%);
        border-radius: 2px;
      }
    }
  }

  .settings-form {
    max-width: 700px;
    margin-bottom: $spacing-xl;

    :deep(.el-form-item) {
      margin-bottom: $spacing-lg;

      .el-form-item__label {
        font-weight: $font-weight-medium;
        color: $color-text-primary;
      }

      .el-input__wrapper {
        border-radius: $border-radius-base;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
        transition: $transition-base;

        &:hover {
          box-shadow: 0 2px 8px rgba($color-primary, 0.12);
        }

        &.is-focus {
          box-shadow: 0 2px 8px rgba($color-primary, 0.2);
        }
      }
    }
  }

  .form-actions {
    display: flex;
    justify-content: flex-end;
    gap: $spacing-md;
    padding-top: $spacing-lg;
    margin-top: $spacing-xl;
    border-top: 1px solid rgba($color-primary, 0.1);

    .el-button {
      min-width: 100px;
      padding: $spacing-sm $spacing-lg;
      border-radius: $border-radius-base;
      font-weight: $font-weight-medium;
      transition: $transition-base;

      &:hover {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      }

      &.el-button--primary {
        box-shadow: 0 2px 8px rgba($color-primary, 0.3);

        &:hover {
          box-shadow: 0 4px 12px rgba($color-primary, 0.4);
        }
      }
    }
  }

  :deep(.el-divider) {
    margin: $spacing-xl 0;
    border-color: rgba($color-primary, 0.1);
  }
}
</style>
