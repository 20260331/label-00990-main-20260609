<template>
  <div class="login-container">
    <!-- 左侧内容区 -->
    <div class="login-left">
      <div class="left-content">
        <h1 class="main-title">中国移动政企数智化平台</h1>
        <p class="subtitle">Enterprise Digital Intelligence Platform</p>

        <!-- 功能特性卡片 -->
        <div class="features-section">
          <div class="feature-card">
            <div class="feature-icon" style="background: linear-gradient(135deg, #409EFF 0%, #66B1FF 100%);">
              <el-icon><TrendCharts /></el-icon>
            </div>
            <div class="feature-content">
              <h3>数据驱动决策</h3>
              <p>实时监控产品动态，洞察市场趋势</p>
            </div>
          </div>

          <div class="feature-card">
            <div class="feature-icon" style="background: linear-gradient(135deg, #67C23A 0%, #85CE61 100%);">
              <el-icon><DocumentChecked /></el-icon>
            </div>
            <div class="feature-content">
              <h3>精准分析报告</h3>
              <p>AI智能分析，生成专业产品报告</p>
            </div>
          </div>

          <div class="feature-card">
            <div class="feature-icon" style="background: linear-gradient(135deg, #E6A23C 0%, #EEBE77 100%);">
              <el-icon><Promotion /></el-icon>
            </div>
            <div class="feature-content">
              <h3>行业洞察</h3>
              <p>深度挖掘政企行业数据价值</p>
            </div>
          </div>
        </div>

        <!-- 统计数据 -->
        <div class="stats-section">
          <div class="stat-card">
            <div class="stat-value">10K+</div>
            <div class="stat-label">产品数据</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">500+</div>
            <div class="stat-label">行业报告</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">99%</div>
            <div class="stat-label">准确率</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 右侧登录表单区 -->
    <div class="login-right">
      <div class="login-form-card">
        <div class="welcome-section">
          <h2 class="welcome-title">欢迎回来</h2>
          <p class="welcome-subtitle">请登录您的账号</p>
        </div>

        <div class="login-form">
          <div class="form-content">
            <div class="form-item">
              <el-input
                v-model="form.username"
                placeholder="请输入用户名或邮箱"
                size="large"
                class="login-input user-input"
              >
                <template #prefix>
                  <el-icon><User /></el-icon>
                </template>
              </el-input>
            </div>

            <div class="form-item">
              <el-input
                v-model="form.password"
                type="password"
                placeholder="请输入密码"
                size="large"
                class="login-input"
                show-password
                @keyup.enter="handleLogin"
              >
                <template #prefix>
                  <el-icon><Lock /></el-icon>
                </template>
              </el-input>
            </div>

            <div class="form-options">
              <el-link type="primary" underline="never" class="forgot-link" @click="handleForgotPassword">忘记密码？</el-link>
            </div>

            <el-button
              type="primary"
              size="large"
              class="login-button"
              :loading="loading"
              @click="handleLogin"
            >
              {{ loading ? '登录中...' : '立即登录' }}
            </el-button>


          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '@/store/userStore';
import { ElMessage } from 'element-plus';
import { User, Lock, TrendCharts, DocumentChecked, Promotion } from '@element-plus/icons-vue';

const router = useRouter();
const userStore = useUserStore();

const form = ref({
  username: '',
  password: ''
});

const loading = ref(false);

const handleLogin = async () => {
  if (!form.value.username || !form.value.password) {
    ElMessage.warning('请输入用户名和密码');
    return;
  }

  loading.value = true;

  // 默认账号：admin / admin123
  const defaultUsername = 'admin';
  const defaultPassword = 'admin123';

  // 模拟登录请求
  setTimeout(() => {
    if (form.value.username === defaultUsername && form.value.password === defaultPassword) {
      userStore.setToken('demo-token-' + Date.now());
      userStore.setRoles(['集团管总']);
      userStore.setUserName('管理员用户');
      ElMessage.success('登录成功');
      loading.value = false;
      // 直接跳转到首页，路由守卫会处理路由加载
      router.push('/product-ability').catch(() => {
        // 如果路由还未加载，等待一下再跳转
        setTimeout(() => {
          router.push('/product-ability');
        }, 300);
      });
    } else {
      ElMessage.error('用户名或密码错误');
      loading.value = false;
    }
  }, 1000);
};

const handleForgotPassword = () => {
  ElMessage.info('请联系管理员');
};
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.login-container {
  display: flex;
  min-height: 100vh;
  width: 100%;
}

// 左侧内容区
.login-left {
  flex: 1;
  background: linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 50%, #90CAF9 100%);
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: $spacing-xl;

  // 背景装饰图案
  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -20%;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%);
    border-radius: 50%;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -30%;
    left: -10%;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
    border-radius: 50%;
  }
}

.left-content {
  position: relative;
  z-index: 1;
  max-width: 600px;
  width: 100%;

  .main-title {
    font-size: 48px;
    font-weight: $font-weight-bold;
    color: $color-primary;
    margin: 0 0 $spacing-sm 0;
    line-height: 1.2;
  }

  .subtitle {
    font-size: $font-size-body;
    color: $color-text-regular;
    margin: 0 0 $spacing-xl * 2 0;
  }
}

.features-section {
  margin-bottom: $spacing-xl * 2;

  .feature-card {
    display: flex;
    align-items: flex-start;
    gap: $spacing-md;
    background: rgba(255, 255, 255, 0.9);
    border-radius: $border-radius-lg;
    padding: $spacing-lg;
    margin-bottom: $spacing-md;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    transition: $transition-base;

    &:hover {
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
    }

    .feature-icon {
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

    .feature-content {
      flex: 1;

      h3 {
        font-size: $font-size-h3;
        font-weight: $font-weight-bold;
        color: $color-text-primary;
        margin: 0 0 $spacing-xs 0;
      }

      p {
        font-size: $font-size-body;
        color: $color-text-secondary;
        margin: 0;
        line-height: 1.5;
      }
    }
  }
}

.stats-section {
  display: flex;
  gap: $spacing-md;

  .stat-card {
    flex: 1;
    background: rgba(255, 255, 255, 0.9);
    border-radius: $border-radius-lg;
    padding: $spacing-lg;
    text-align: center;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);

    .stat-value {
      font-size: 32px;
      font-weight: $font-weight-bold;
      color: $color-primary;
      margin-bottom: $spacing-xs;
      line-height: 1.2;
    }

    .stat-label {
      font-size: $font-size-small;
      color: $color-text-secondary;
    }
  }
}

// 右侧登录表单区
.login-right {
  flex: 0 0 500px;
  background: $bg-color-white;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: $spacing-xl;
}

.login-form-card {
  width: 100%;
  max-width: 400px;

  .welcome-section {
    margin-bottom: $spacing-xl;

    .welcome-title {
      font-size: 28px;
      font-weight: $font-weight-bold;
      color: $color-text-primary;
      margin: 0 0 $spacing-xs 0;
    }

    .welcome-subtitle {
      font-size: $font-size-body;
      color: $color-text-secondary;
      margin: 0;
    }
  }

  .login-form {
    .form-content {
      .form-item {
        margin-bottom: $spacing-lg;




        .login-input {
          :deep(.el-input__wrapper) {
            border-radius: $border-radius-lg;
            border: 2px solid rgba($color-primary, 0.2);
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
            transition: $transition-base;
            background: $bg-color-white;

            &:hover {
              border-color: rgba($color-primary, 0.4);
              box-shadow: 0 4px 12px rgba($color-primary, 0.15);
            }

            &.is-focus {
              border-color: $color-primary;
              box-shadow: 0 4px 16px rgba($color-primary, 0.25);
            }
          }

          :deep(.el-input__inner) {
            color: $color-text-primary;
            font-size: $font-size-body;
            background: #fff !important;

            // 覆盖浏览器自动填充背景色
            &:-webkit-autofill,
            &:-webkit-autofill:hover,
            &:-webkit-autofill:focus,
            &:-webkit-autofill:active {
              -webkit-box-shadow: 0 0 0 30px white inset !important;
              box-shadow: 0 0 0 30px white inset !important;
              -webkit-text-fill-color: $color-text-primary !important;
            }
          }

          :deep(.el-input__prefix) {
            color: $color-text-secondary;
            transition: $transition-base;
          }

          :deep(.el-input__wrapper.is-focus .el-input__prefix) {
            color: $color-primary;
          }
        }

        .user-input{
          :deep(.el-input__wrapper) {
            padding-right: 36px;
          }
        }
      }

      .form-options {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        margin-bottom: $spacing-xl;

        .forgot-link {
          font-size: $font-size-small;
          color: $color-primary;
          cursor: pointer;
          transition: $transition-base;

          &:hover {
            color: color-mix(in srgb, $color-primary 90%, black 10%);
            text-decoration: underline;
          }
        }
      }

      .login-button {
        width: 100%;
        height: 48px;
        font-size: $font-size-body;
        font-weight: $font-weight-medium;
        border-radius: $border-radius-base;
        background: $color-primary;
        border: none;
        box-shadow: 0 4px 12px rgba($color-primary, 0.3);
        transition: $transition-base;
        margin-bottom: $spacing-md;

        &:hover {
          background: color-mix(in srgb, $color-primary 95%, black 5%);
          box-shadow: 0 6px 16px rgba($color-primary, 0.4);
        }

      }

    }
  }
}

// 响应式设计
@media (max-width: 1024px) {
  .login-container {
    flex-direction: column;
  }

  .login-left {
    flex: 0 0 auto;
    min-height: 400px;
    padding: $spacing-lg;

    .left-content {
      .main-title {
        font-size: 36px;
      }

      .features-section {
        margin-bottom: $spacing-lg;

        .feature-card {
          padding: $spacing-md;
        }
      }

      .stats-section {
        .stat-card {
          padding: $spacing-md;

          .stat-value {
            font-size: 24px;
          }
        }
      }
    }
  }

  .login-right {
    flex: 1;
    padding: $spacing-lg;
  }
}

@media (max-width: 768px) {
  .login-left {
    .left-content {
      .main-title {
        font-size: 28px;
      }

      .features-section {
        .feature-card {
          .feature-icon {
            width: 40px;
            height: 40px;
            font-size: 20px;
          }
        }
      }

      .stats-section {
        flex-direction: column;
        gap: $spacing-sm;
      }
    }
  }
}
</style>
