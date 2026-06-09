<template>
  <div class="not-found-container" :class="{ 'fullscreen': !isLoggedIn, 'in-layout': isLoggedIn }">
    <div class="not-found-content">
      <!-- 404 数字动画 -->
      <div class="error-code">
        <span class="code-digit">4</span>
        <span class="code-digit">0</span>
        <span class="code-digit">4</span>
      </div>

      <!-- 错误信息 -->
      <div class="error-info">
        <h1 class="error-title">页面未找到</h1>
        <p class="error-description">
          抱歉，您访问的页面不存在或已被移除
        </p>
        <p class="error-path" v-if="currentPath">
          <span class="path-label">访问路径：</span>
          <code class="path-value">{{ currentPath }}</code>
        </p>
      </div>

      <!-- 操作按钮 -->
      <div class="error-actions">
        <el-button
          v-if="isLoggedIn"
          type="primary"
          size="large"
          :icon="HomeFilled"
          @click="goHome"
        >
          返回首页
        </el-button>
        <el-button
          size="large"
          :icon="ArrowLeft"
          @click="goBack"
        >
          {{ isLoggedIn ? '返回上一页' : '返回登录页' }}
        </el-button>
      </div>

      <!-- 装饰性元素 -->
      <div class="decoration">
        <div class="decoration-circle circle-1"></div>
        <div class="decoration-circle circle-2"></div>
        <div class="decoration-circle circle-3"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { HomeFilled, ArrowLeft } from '@element-plus/icons-vue';
import { useUserStore } from '@/store/userStore';

const router = useRouter();
const route = useRoute();
const userStore = useUserStore();

const currentPath = computed(() => route.path);
const isLoggedIn = computed(() => !!userStore.token);

// 只在未登录时禁用页面滚动（满屏模式）
onMounted(() => {
  if (!isLoggedIn.value) {
    // 未登录时：禁用body滚动（满屏模式）
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
  }
});

// 恢复页面滚动
onUnmounted(() => {
  if (!isLoggedIn.value) {
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
  }
});

const goHome = () => {
  router.push('/product-ability');
};

const goBack = () => {
  if (isLoggedIn.value) {
    // 已登录用户：返回上一页或首页
    if (window.history.length > 1) {
      router.go(-1);
    } else {
      router.push('/product-ability');
    }
  } else {
    // 未登录用户：跳转到登录页
    router.push('/login');
  }
};
</script>

<style lang="scss">
@use '@/styles/variables.scss' as *;

// 只在未登录时全局禁用滚动（满屏模式）
.not-found-container.fullscreen ~ * {
  html,
  body {
    overflow: hidden !important;
    height: 100% !important;
  }
}
</style>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.not-found-container {
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: $spacing-lg;
  box-sizing: border-box;
  margin: 0;

  // 未登录时：满屏显示
  &.fullscreen {
    height: 100vh;
    max-height: 100vh;
    width: 100vw;
    max-width: 100vw;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    overflow: hidden;
    z-index: 9999;
  }

  // 已登录时：在主内容区显示
  &.in-layout {
    min-height: calc(100vh - 155px); // 减去header和breadcrumb的高度
    width: 100%;
    position: relative;
    border-radius: $border-radius-lg;
    margin: 0;
    padding: $spacing-xl;
    background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  }
}

.not-found-content {
  position: relative;
  z-index: 1;
  text-align: center;
  max-width: 600px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.error-code {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: $spacing-md;
  margin-bottom: $spacing-lg;
  font-family: 'Arial', sans-serif;
  font-weight: $font-weight-bold;

  .code-digit {
    font-size: clamp(60px, 12vw, 120px);
    line-height: 1;
    background: linear-gradient(135deg, $color-primary 0%, color-mix(in srgb, $color-primary 85%, white 15%) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: float 3s ease-in-out infinite;
    text-shadow: 0 4px 20px rgba($color-primary, 0.3);
    position: relative;

    &:nth-child(1) {
      animation-delay: 0s;
    }

    &:nth-child(2) {
      animation-delay: 0.2s;
    }

    &:nth-child(3) {
      animation-delay: 0.4s;
    }
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

.error-info {
  margin-bottom: $spacing-lg;

  .error-title {
    font-size: clamp($font-size-h2, 4vw, $font-size-h1);
    font-weight: $font-weight-bold;
    color: $color-text-primary;
    margin: 0 0 $spacing-sm 0;
    line-height: 1.2;
  }

  .error-description {
    font-size: clamp($font-size-small, 2vw, $font-size-body);
    color: $color-text-regular;
    margin: 0 0 $spacing-md 0;
    line-height: 1.6;
  }

  .error-path {
    margin-top: $spacing-md;
    padding: $spacing-sm $spacing-md;
    background: rgba($color-primary, 0.05);
    border-radius: $border-radius-base;
    border: 1px solid rgba($color-primary, 0.1);
    font-size: clamp(10px, 1.5vw, $font-size-small);

    .path-label {
      color: $color-text-secondary;
      margin-right: $spacing-xs;
    }

    .path-value {
      color: $color-primary;
      font-weight: $font-weight-medium;
      font-family: 'Monaco', 'Menlo', 'Courier New', monospace;
      background: rgba($color-primary, 0.1);
      padding: 2px 6px;
      border-radius: $border-radius-sm;
    }
  }
}

.error-actions {
  display: flex;
  gap: $spacing-md;
  justify-content: center;
  flex-wrap: wrap;

  :deep(.el-button) {
    padding: 12px 32px;
    font-size: $font-size-body;
    font-weight: $font-weight-medium;
    border-radius: $border-radius-lg;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
    }

    &.el-button--primary {
      background: linear-gradient(135deg, $color-primary 0%, color-mix(in srgb, $color-primary 85%, white 15%) 100%);
      border: none;

      &:hover {
        background: linear-gradient(135deg, color-mix(in srgb, $color-primary 95%, black 5%) 0%, $color-primary 100%);
      }
    }
  }
}

.decoration {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;

  .decoration-circle {
    position: absolute;
    border-radius: 50%;
    background: linear-gradient(135deg, rgba($color-primary, 0.1) 0%, rgba($color-primary, 0.05) 100%);
    animation: float-circle 20s ease-in-out infinite;

    &.circle-1 {
      width: 200px;
      height: 200px;
      top: 10%;
      left: 10%;
      animation-delay: 0s;
    }

    &.circle-2 {
      width: 150px;
      height: 150px;
      top: 60%;
      right: 15%;
      animation-delay: 5s;
    }

    &.circle-3 {
      width: 100px;
      height: 100px;
      bottom: 20%;
      left: 20%;
      animation-delay: 10s;
    }
  }
}

@keyframes float-circle {
  0%, 100% {
    transform: translate(0, 0) scale(1);
    opacity: 0.3;
  }
  33% {
    transform: translate(30px, -30px) scale(1.1);
    opacity: 0.5;
  }
  66% {
    transform: translate(-20px, 20px) scale(0.9);
    opacity: 0.4;
  }
}

// 响应式设计
@media (max-width: 768px) {
  .not-found-container {
    padding: $spacing-md;
  }

  .error-code {
    margin-bottom: $spacing-md;
  }

  .error-info {
    margin-bottom: $spacing-md;
  }

  .error-actions {
    flex-direction: column;
    gap: $spacing-sm;

    :deep(.el-button) {
      width: 100%;
      padding: 10px 24px;
    }
  }
}

@media (max-height: 600px) {
  .error-code {
    margin-bottom: $spacing-sm;

    .code-digit {
      font-size: clamp(50px, 10vh, 80px);
    }
  }

  .error-info {
    margin-bottom: $spacing-sm;

    .error-title {
      font-size: clamp($font-size-h3, 3vh, $font-size-h2);
      margin-bottom: $spacing-xs;
    }

    .error-description {
      font-size: clamp(11px, 1.8vh, $font-size-small);
      margin-bottom: $spacing-xs;
    }

    .error-path {
      margin-top: $spacing-xs;
      padding: $spacing-xs $spacing-sm;
    }
  }

  .error-actions {
    margin-top: $spacing-sm;
  }
}
</style>
