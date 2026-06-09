<template>
  <div class="help-container">
    <el-card class="help-card">
      <template #header>
        <div class="card-header">
          <h2>帮助中心</h2>
        </div>
      </template>

      <div class="help-content">
        <el-row :gutter="20">
          <el-col :span="8">
            <el-card
              class="help-category"
              :class="{ 'is-active': activeCategory === 'guide' }"
              shadow="hover"
              @click="activeCategory = 'guide'"
            >
              <div class="category-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
                <el-icon><Document /></el-icon>
              </div>
              <h3>使用指南</h3>
              <p>了解平台基本功能和操作流程</p>
            </el-card>
          </el-col>

          <el-col :span="8">
            <el-card
              class="help-category"
              :class="{ 'is-active': activeCategory === 'faq' }"
              shadow="hover"
              @click="activeCategory = 'faq'"
            >
              <div class="category-icon" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
                <el-icon><QuestionFilled /></el-icon>
              </div>
              <h3>常见问题</h3>
              <p>查看常见问题及解决方案</p>
            </el-card>
          </el-col>

          <el-col :span="8">
            <el-card
              class="help-category"
              :class="{ 'is-active': activeCategory === 'contact' }"
              shadow="hover"
              @click="activeCategory = 'contact'"
            >
              <div class="category-icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
                <el-icon><Service /></el-icon>
              </div>
              <h3>联系支持</h3>
              <p>获取技术支持和服务帮助</p>
            </el-card>
          </el-col>
        </el-row>

        <div class="help-detail" v-if="activeCategory">
          <el-divider class="detail-divider" />

          <el-card v-if="activeCategory === 'guide'" class="detail-card guide-card">
            <template #header>
              <div class="detail-header">
                <el-icon class="header-icon"><Document /></el-icon>
                <h3>使用指南</h3>
              </div>
            </template>
            <el-collapse v-model="activeGuide" class="detail-collapse">
              <el-collapse-item name="1">
                <template #title>
                  <span>产品能力视图</span>
                </template>
                <p>产品能力视图展示了所有产品的详细信息，包括产品总数、活跃产品、新增产品和使用率等关键指标。</p>
                <p>您可以通过表格查看每个产品的详细数据，包括产品名称、类别、状态、用户数和使用率等信息。</p>
              </el-collapse-item>
              <el-collapse-item name="2">
                <template #title>
                  <span>产品运营视图</span>
                </template>
                <p>产品运营视图包含客户运营板块和高价值高频场景板块。</p>
                <p>客户运营板块显示客户数据，包括客户名称、类型、等级、使用产品数、月收入和状态等信息。</p>
                <p>高价值高频场景板块展示场景卡片，包括场景名称、描述、价值评分和使用频率等信息。</p>
              </el-collapse-item>
              <el-collapse-item name="3">
                <template #title>
                  <span>产品生产视图</span>
                </template>
                <p>产品生产视图显示生产任务相关信息，包括生产任务总数、进行中任务、已完成任务和待审核任务。</p>
                <p>您可以通过表格查看每个任务的详细信息，包括任务ID、产品名称、类型、进度、状态、负责人和截止日期。</p>
              </el-collapse-item>
              <el-collapse-item name="4">
                <template #title>
                  <span>产品服务视图</span>
                </template>
                <p>产品服务视图展示服务概览和服务列表。</p>
                <p>服务概览包括服务可用性、平均响应时间、待处理问题和服务用户数等指标。</p>
                <p>服务列表显示每个服务的详细信息，包括服务名称、类型、状态、运行时长、请求数和响应时间。</p>
              </el-collapse-item>
            </el-collapse>
          </el-card>

          <el-card v-if="activeCategory === 'faq'" class="detail-card faq-card">
            <template #header>
              <div class="detail-header">
                <el-icon class="header-icon"><QuestionFilled /></el-icon>
                <h3>常见问题</h3>
              </div>
            </template>
            <el-collapse v-model="activeFaq" class="detail-collapse">
              <el-collapse-item name="4">
                <template #title>
                  <span>如何查看个人中心？</span>
                </template>
                <p>点击右上角用户头像，选择"个人中心"即可查看个人信息和数据统计。</p>
                <p>个人中心包括基本信息、头像设置和数据统计等内容。</p>
              </el-collapse-item>
              <el-collapse-item name="5">
                <template #title>
                  <span>侧边栏如何折叠？</span>
                </template>
                <p>点击页面左上角的菜单图标可以折叠或展开侧边栏。</p>
                <p>在小屏幕设备上，侧边栏会自动折叠以节省空间。</p>
              </el-collapse-item>
            </el-collapse>
          </el-card>

          <el-card v-if="activeCategory === 'contact'" class="detail-card contact-card">
            <template #header>
              <div class="detail-header">
                <el-icon class="header-icon"><Service /></el-icon>
                <h3>联系支持</h3>
              </div>
            </template>
            <div class="contact-content">
              <el-card class="contact-info-card">
                <el-descriptions :column="1" border>
                  <el-descriptions-item label="技术支持邮箱">support@example.com</el-descriptions-item>
                  <el-descriptions-item label="技术支持电话">400-888-8888</el-descriptions-item>
                  <el-descriptions-item label="工作时间">周一至周五 9:00-18:00</el-descriptions-item>
                </el-descriptions>
              </el-card>

              <div class="contact-form">
                <h4>提交问题</h4>
                <el-form :model="contactForm" :rules="contactFormRules" ref="contactFormRef" label-width="80px">
                  <el-form-item label="问题类型" prop="type">
                    <el-select v-model="contactForm.type" placeholder="请选择问题类型" style="width: 100%">
                      <el-option label="功能问题" value="function" />
                      <el-option label="技术问题" value="technical" />
                      <el-option label="其他问题" value="other" />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="问题描述" prop="description">
                    <el-input v-model="contactForm.description" type="textarea" :rows="4" placeholder="请详细描述您的问题" />
                  </el-form-item>
                  <el-form-item label="联系方式" prop="contact">
                    <el-input v-model="contactForm.contact" placeholder="请输入您的邮箱或手机号" />
                  </el-form-item>
                  <el-form-item>
                    <el-button @click="resetContact">重置</el-button>
                    <el-button type="primary" @click="submitContact">提交</el-button>
                  </el-form-item>
                </el-form>
              </div>
            </div>
          </el-card>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ElMessage, FormInstance, FormRules } from 'element-plus';
import { Document, QuestionFilled, Service } from '@element-plus/icons-vue';

const activeCategory = ref('');
const activeGuide = ref(['1']);
const activeFaq = ref(['1']);
const contactFormRef = ref<FormInstance>();

const contactForm = ref({
  type: '',
  description: '',
  contact: ''
});

// 联系方式验证规则（邮箱或手机号）
const validateContact = (_rule: any, value: any, callback: any) => {
  if (!value) {
    callback(new Error('请输入联系方式'));
    return;
  }

  // 邮箱正则
  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  // 手机号正则（支持11位手机号，1开头）
  const phoneRegex = /^1[3-9]\d{9}$/;

  if (emailRegex.test(value) || phoneRegex.test(value)) {
    callback();
  } else {
    callback(new Error('请输入正确的邮箱或手机号'));
  }
};

// 表单验证规则
const contactFormRules: FormRules = {
  type: [
    { required: true, message: '请选择问题类型', trigger: 'change' }
  ],
  description: [
    { required: true, message: '请输入问题描述', trigger: 'blur' },
    { min: 10, message: '问题描述至少需要10个字符', trigger: 'blur' }
  ],
  contact: [
    { required: true, validator: validateContact, trigger: 'blur' }
  ]
};

const submitContact = async () => {
  if (!contactFormRef.value) return;

  try {
    await contactFormRef.value.validate();
    ElMessage.success('问题提交成功，我们会在24小时内回复您');
    resetContact();
  } catch (error) {
    ElMessage.warning('请检查表单填写是否正确');
  }
};

const resetContact = () => {
  contactFormRef.value?.resetFields();
  contactForm.value = {
    type: '',
    description: '',
    contact: ''
  };
};
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.help-container {
  padding: 0;
  height: 100%;
  background: linear-gradient(135deg, #F5F0FF 0%, #EDE0FF 50%, #E5D0FF 100%);
  border-radius: $border-radius-lg;
}

.help-card {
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

.help-content {
  .help-category {
    text-align: center;
    cursor: pointer;
    transition: $transition-base;
    border: 2px solid transparent;

    &.is-active {
      border-color: $color-primary;
      background: linear-gradient(135deg, rgba($color-primary, 0.08) 0%, rgba($color-primary, 0.05) 100%);
      box-shadow: 0 4px 12px rgba($color-primary, 0.15);
    }

    .category-icon {
      width: 64px;
      height: 64px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 32px;
      margin-bottom: $spacing-md;
    }

    h3 {
      font-size: $font-size-h3;
      font-weight: $font-weight-bold;
      color: $color-text-primary;
      margin: $spacing-sm 0;
    }

    p {
      font-size: $font-size-small;
      color: $color-text-secondary;
      margin: 0;
    }
  }

  .help-detail {
    margin-top: $spacing-xl * 2;

    .detail-divider {
      margin: $spacing-xl 0;
      border-color: rgba($color-primary, 0.2);
    }

    .detail-card {
      background: $bg-color-white;
      border-radius: $border-radius-lg;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
      border: 2px solid rgba($color-primary, 0.15);
      margin-bottom: $spacing-lg;
      position: relative;
      overflow: hidden;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 4px;
        background: linear-gradient(90deg, $color-primary 0%, color-mix(in srgb, $color-primary 85%, white 15%) 50%, $color-primary 100%);
      }

      &.guide-card::before {
        background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
      }

      &.faq-card::before {
        background: linear-gradient(90deg, #f093fb 0%, #f5576c 100%);
      }

      &.contact-card::before {
        background: linear-gradient(90deg, #4facfe 0%, #00f2fe 100%);
      }

      :deep(.el-card__header) {
        background: linear-gradient(135deg, rgba($color-primary, 0.05) 0%, rgba($color-primary, 0.02) 100%);
        border-bottom: 2px solid rgba($color-primary, 0.1);
        padding: $spacing-lg $spacing-xl;
      }

      :deep(.el-card__body) {
        padding: $spacing-xl;
      }

      .detail-header {
        display: flex;
        align-items: center;
        gap: $spacing-md;

        .header-icon {
          font-size: 24px;
          color: $color-primary;
        }

        h3 {
          font-size: $font-size-h2;
          font-weight: $font-weight-bold;
          color: $color-text-primary;
          margin: 0;
        }
      }

      .detail-collapse {
        :deep(.el-collapse-item) {
          margin-bottom: $spacing-md;
          border: 1px solid rgba($color-primary, 0.1);
          border-radius: $border-radius-base;
          overflow: hidden;
          background: linear-gradient(135deg, #FAFBFC 0%, #F5F7FA 100%);
          transition: $transition-base;

          &:hover {
            border-color: rgba($color-primary, 0.2);
            box-shadow: 0 2px 8px rgba($color-primary, 0.1);
          }

          .el-collapse-item__header {
            padding: $spacing-md $spacing-lg;
            font-weight: $font-weight-medium;
            color: $color-text-primary;
            background: transparent;
            border-bottom: 1px solid rgba($color-primary, 0.1);
            display: flex;
            align-items: center;
            justify-content: space-between;

            &:hover {
              background: rgba($color-primary, 0.05);
            }

            // 确保默认箭头显示在右侧
            .el-collapse-item__arrow {
              margin-left: auto;
              margin-right: 0;
              color: $color-text-secondary;
              transition: transform 0.3s ease;
            }
          }

          // 展开状态下旋转箭头
          &.is-active .el-collapse-item__header .el-collapse-item__arrow {
            transform: rotate(180deg);
            color: $color-primary;
          }

          .el-collapse-item__content {
            padding: $spacing-lg;
            background: $bg-color-white;
          }

          p {
            font-size: $font-size-body;
            color: $color-text-regular;
            line-height: 1.8;
            margin-bottom: $spacing-md;

            &:last-child {
              margin-bottom: 0;
            }
          }
        }
      }

      .contact-content {
        .contact-info-card {
          background: linear-gradient(135deg, #FAFBFC 0%, #F5F7FA 100%);
          border: 1px solid rgba($color-primary, 0.1);
          border-radius: $border-radius-lg;
          margin-bottom: $spacing-xl;

          :deep(.el-descriptions) {
            .el-descriptions__label {
              font-weight: $font-weight-medium;
              color: $color-text-primary;
            }

            .el-descriptions__content {
              color: $color-text-regular;
            }
          }
        }

        .contact-form {
          margin-top: $spacing-xl;
          padding: $spacing-xl;
          background: linear-gradient(135deg, #FAFBFC 0%, #F5F7FA 100%);
          border-radius: $border-radius-lg;
          border: 1px solid rgba($color-primary, 0.1);

          h4 {
            font-size: $font-size-h3;
            font-weight: $font-weight-bold;
            color: $color-text-primary;
            margin-bottom: $spacing-lg;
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

          :deep(.el-form-item) {
            margin-bottom: $spacing-lg;

            .el-form-item__label {
              font-weight: $font-weight-medium;
              color: $color-text-primary;
            }

            .el-input__wrapper,
            .el-textarea__inner {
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

          :deep(.el-form-item:last-child) {
            margin-top: $spacing-xl;
            padding-top: $spacing-lg;
            border-top: 1px solid rgba($color-primary, 0.1);
            display: flex;
            justify-content: flex-end;
            gap: $spacing-md;

            .el-button {
              min-width: 100px;
            }
          }
        }
      }
    }
  }
}
</style>
