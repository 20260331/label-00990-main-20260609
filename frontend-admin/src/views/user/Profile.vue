<template>
  <div class="profile-container">
    <el-card class="profile-card">
      <template #header>
        <div class="card-header">
          <h2>个人中心</h2>
        </div>
      </template>

      <div class="profile-content">
        <div class="profile-section">
          <!-- 信息区域 -->
          <div class="info-section">
            <div class="info-card">
              <div class="info-header">
                <h4 class="info-title">基本信息</h4>
              </div>
              <div class="info-grid">
                <div class="info-item">
                  <div class="info-label">
                    <el-icon class="label-icon">
                      <User />
                    </el-icon>
                    <span>用户名</span>
                  </div>
                  <div class="info-value">{{ userName }}</div>
                </div>
                <div class="info-item">
                  <div class="info-label">
                    <el-icon class="label-icon">
                      <Key />
                    </el-icon>
                    <span>用户ID</span>
                  </div>
                  <div class="info-value">U-{{ Math.random().toString(36).substr(2, 9).toUpperCase() }}</div>
                </div>
                <div class="info-item">
                  <div class="info-label">
                    <el-icon class="label-icon">
                      <UserFilled />
                    </el-icon>
                    <span>角色</span>
                  </div>
                  <div class="info-value">
                    <el-tag v-for="role in userRoles" :key="role" type="primary" class="role-tag">
                      {{ role }}
                    </el-tag>
                  </div>
                </div>
                <div class="info-item">
                  <div class="info-label">
                    <el-icon class="label-icon">
                      <Message />
                    </el-icon>
                    <span>邮箱</span>
                  </div>
                  <div class="info-value">admin@example.com</div>
                </div>
                <div class="info-item">
                  <div class="info-label">
                    <el-icon class="label-icon">
                      <Phone />
                    </el-icon>
                    <span>手机号</span>
                  </div>
                  <div class="info-value">138****8888</div>
                </div>
                <div class="info-item">
                  <div class="info-label">
                    <el-icon class="label-icon">
                      <OfficeBuilding />
                    </el-icon>
                    <span>部门</span>
                  </div>
                  <div class="info-value">政企产品部</div>
                </div>
                <div class="info-item">
                  <div class="info-label">
                    <el-icon class="label-icon">
                      <Calendar />
                    </el-icon>
                    <span>注册时间</span>
                  </div>
                  <div class="info-value">2024-01-01</div>
                </div>
                <div class="info-item">
                  <div class="info-label">
                    <el-icon class="label-icon">
                      <Clock />
                    </el-icon>
                    <span>最后登录</span>
                  </div>
                  <div class="info-value">2024-01-20 10:30</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="stats-section">
          <h4 class="info-title">数据统计</h4>
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-main">
                <div class="stat-icon" style="background: linear-gradient(135deg, #36D1DC 0%, #5B86E5 100%);">
                  <el-icon><Operation /></el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-value">378</div>
                  <div class="stat-label">新增产品</div>
                  <div class="stat-trend positive">
                    <el-icon><CaretTop /></el-icon>
                    <span>较上月 +8.2%</span>
                  </div>
                </div>
              </div>

            </div>

            <div class="stat-card">
              <div class="stat-main">
                <div class="stat-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
                  <el-icon><Document /></el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-value">156</div>
                  <div class="stat-label">处理任务</div>
                  <div class="stat-trend positive">
                    <el-icon><CaretTop /></el-icon>
                    <span>较上月 +12.5%</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="stat-card">
              <div class="stat-main">
                <div class="stat-icon" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
                  <el-icon><View /></el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-value">1,234</div>
                  <div class="stat-label">查看次数</div>
                  <div class="stat-trend positive">
                    <el-icon><CaretTop /></el-icon>
                    <span>较上月 +8.3%</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="stat-card">
              <div class="stat-main">
                <div class="stat-icon" style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);">
                  <el-icon><Clock /></el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-value">256h</div>
                  <div class="stat-label">在线时长</div>
                  <div class="stat-trend positive">
                    <el-icon><CaretTop /></el-icon>
                    <span>较上月 +15.6%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useUserStore } from '@/store/userStore';
import { UserFilled, Document, View, Clock, User, Key, Message, Phone, OfficeBuilding, Calendar, CaretTop, Operation } from '@element-plus/icons-vue';

const userStore = useUserStore();

// 使用计算属性确保安全访问
const userName = computed(() => userStore?.userName || '管理员用户');
const userRoles = computed(() => userStore?.roles || ['管理员']);
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.profile-container {
  padding: 0;
  height: 100%;
  background: linear-gradient(135deg, #F0F7FF 0%, #E8F4FF 50%, #E0F2FF 100%);
  border-radius: $border-radius-lg;
}

.profile-card {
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

.profile-content {
  .profile-section {
    margin-bottom: $spacing-xl * 2;

    .info-title {
      font-size: $font-size-h3;
      font-weight: $font-weight-bold;
      color: $color-text-primary;
      margin: 0;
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

    .info-section {
      .info-card {
        background: $bg-color-white;
        border-radius: $border-radius-lg;
        padding: $spacing-xl;
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
        border: 2px solid rgba($color-primary, 0.1);

        .info-header {
          margin-bottom: $spacing-lg;
          padding-bottom: $spacing-md;
          border-bottom: 2px solid rgba($color-primary, 0.1);


        }

        .info-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: $spacing-lg;

          .info-item {
            padding: $spacing-md;
            background: linear-gradient(135deg, #FAFBFC 0%, #F5F7FA 100%);
            border-radius: $border-radius-base;
            border: 1px solid rgba($color-primary, 0.08);
            transition: $transition-base;

            &:hover {
              background: linear-gradient(135deg, #F0F7FF 0%, #E8F4FF 100%);
              border-color: rgba($color-primary, 0.2);
              box-shadow: 0 4px 12px rgba($color-primary, 0.1);
            }

            .info-label {
              display: flex;
              align-items: center;
              gap: $spacing-xs;
              font-size: $font-size-small;
              color: $color-text-secondary;
              margin-bottom: $spacing-xs;
              font-weight: $font-weight-medium;

              .label-icon {
                font-size: 16px;
                color: $color-primary;
              }
            }

            .info-value {
              font-size: $font-size-body;
              color: $color-text-primary;
              font-weight: $font-weight-medium;

              .role-tag {
                margin-right: $spacing-xs;
                border-radius: $border-radius-base;
              }
            }
          }
        }
      }
    }
  }

  .stats-section {
    .info-title {
      font-size: $font-size-h3;
      font-weight: $font-weight-bold;
      color: $color-text-primary;
      margin: 0 0 $spacing-lg 0;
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

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: $spacing-lg;

      @media (max-width: 768px) {
        grid-template-columns: 1fr;
        gap: $spacing-md;
      }

      .stat-card {
        background: $bg-color-white;
        border-radius: $border-radius-lg;
        padding: $spacing-xl;
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
        border: 1px solid rgba(0, 0, 0, 0.04);
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

        &:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
        }

        .stat-main {
          display: flex;
          align-items: flex-start;
          gap: $spacing-lg;
          margin-bottom: $spacing-lg;

          .stat-icon {
            width: 72px;
            height: 72px;
            border-radius: 16px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 32px;
            flex-shrink: 0;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);

            .el-icon {
              filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
            }
          }

          .stat-info {
            flex: 1;
            min-width: 0;

            .stat-value {
              font-size: 36px;
              font-weight: $font-weight-bold;
              color: $color-text-primary;
              line-height: 1.1;
              margin-bottom: 4px;
            }

            .stat-label {
              font-size: $font-size-body;
              color: $color-text-regular;
              margin-bottom: $spacing-sm;
            }

            .stat-trend {
              display: inline-flex;
              align-items: center;
              gap: 4px;
              padding: 6px 12px;
              border-radius: 20px;
              font-size: $font-size-small;
              font-weight: $font-weight-medium;

              .el-icon {
                font-size: 14px;
              }

              &.positive {
                color: $color-success;
                background: rgba($color-success, 0.1);
              }

              &.negative {
                color: $color-danger;
                background: rgba($color-danger, 0.1);
              }
            }
          }
        }
      }
    }
  }
}
</style>
