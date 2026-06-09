<template>
  <div class="layout-container">
    <!-- Menubar 固定在顶部 -->
    <Menubar />

    <div class="layout-body">
      <!-- 侧边栏 -->
      <Sidebar />

      <div class="main-content">
        <Breadcrumb />
        <div class="view-content">
           <router-view v-slot="{ Component }">
              <transition name="fade-transform" mode="out-in">
                <component :is="Component" />
              </transition>
            </router-view>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';
import Sidebar from './Sidebar.vue';
import Breadcrumb from './Breadcrumb.vue';
import Menubar from './Menubar.vue';
import { useAppStore } from '@/store/appStore';

const appStore = useAppStore();

const MOBILE_BREAKPOINT = 1365;

const checkMobile = () => {
  const isMobile = window.innerWidth <= MOBILE_BREAKPOINT;
  appStore.setIsMobile(isMobile);
};

onMounted(() => {
  checkMobile();
  window.addEventListener('resize', checkMobile);
});

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile);
});
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.layout-container {
  width: 100%;
  height: 100vh;
  overflow: hidden;
  background: $bg-color-page;
  display: flex;
  flex-direction: column;
}

.layout-body {
  display: flex;
  flex: 1;
  overflow: hidden;
  position: relative;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
  background: $bg-color-page;
}

.view-content {
  flex: 1;
  padding: $spacing-lg;
  overflow: auto;
  box-sizing: border-box;
  background: $bg-color-page;
}

// 小屏设备减少内边距
@media (max-width: 1365px) {
  .view-content {
    padding: $spacing-md;
  }
}

.fade-transform-enter-active,
.fade-transform-leave-active {
  transition: all 0.3s;
}

.fade-transform-enter-from {
  opacity: 0;
  transform: translateX(-30px);
}

.fade-transform-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>
