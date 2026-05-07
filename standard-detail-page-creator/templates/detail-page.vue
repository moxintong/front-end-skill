<template>
  <div class="detail-page">
    <!-- 锚点导航 -->
    <div class="anchor-nav">
      <el-menu :default-active="activeAnchor" mode="horizontal">
        <el-menu-item v-for="item in navItems" :key="item.id" :index="item.id" @click="scrollTo(item.id)">
          {{ item.title }}
        </el-menu-item>
      </el-menu>
    </div>
    
    <!-- 信息区块 -->
    <div v-for="section in sections" :key="section.id" :id="section.id" class="info-section">
      <h2 class="section-title">{{ section.title }}</h2>
      <div class="info-card">
        <!-- 子区块 -->
        <div v-for="subSection in section.subSections" :key="subSection.id">
          <h3 class="sub-section-title">{{ subSection.title }}</h3>
          <div class="info-grid">
            <!-- 信息项 -->
            <div v-for="item in subSection.items" :key="item.key" :class="['info-item', item.fullWidth ? 'full-width' : '']">
              <div class="info-label">{{ item.label }}</div>
              <div class="info-value">{{ item.value }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DetailPage',
  data() {
    return {
      activeAnchor: 'basic-info',
      navItems: [
        { id: 'basic-info', title: '基本信息' },
        { id: 'detail-info', title: '详细信息' },
        { id: 'related-info', title: '相关信息' }
      ],
      sections: [
        {
          id: 'basic-info',
          title: '基本信息',
          subSections: [
            {
              id: 'basic-details',
              title: '',
              items: [
                { key: 'name', label: '单位名称', value: '' },
                { key: 'code', label: '统一社会信用代码', value: '' },
                { key: 'legal', label: '法定代表人', value: '' },
                { key: 'contact', label: '联系方式', value: '' },
                { key: 'district', label: '所属区', value: '' },
                { key: 'address', label: '企业地址', value: '' },
                { key: 'status', label: '企业状态', value: '' },
                { key: 'type', label: '监管对象类型', value: '' }
              ]
            }
          ]
        },
        {
          id: 'detail-info',
          title: '详细信息',
          subSections: [
            {
              id: 'task-info',
              title: '监管任务信息',
              items: [
                { key: 'checkType', label: '检查类型', value: '' },
                { key: 'checkCount', label: '本年度检查次数', value: '' },
                { key: 'checkDate', label: '检查日期', value: '' },
                { key: 'checkTime', label: '检查时间', value: '' },
                { key: 'isNormal', label: '是否正常经营', value: '' },
                { key: 'business', label: '本次检查监管业务', value: '' }
              ]
            },
            {
              id: 'equipment-info',
              title: '特种设备现场安全监管',
              items: [
                { key: 'eqCheckType', label: '检查类型', value: '' },
                { key: 'eqUnitType', label: '特种设备单位类别', value: '' },
                { key: 'eqType', label: '特种设备类型', value: '' },
                { key: 'contact', label: '联系人', value: '' },
                { key: 'position', label: '职务', value: '' },
                { key: 'phone', label: '联系电话', value: '' },
                { key: 'safetyManager', label: '安全管理负责人', value: '' }
              ]
            }
          ]
        },
        {
          id: 'related-info',
          title: '相关信息',
          subSections: [
            {
              id: 'notice',
              title: '告知',
              items: [
                { key: 'checkUnit', label: '检查单位', value: '' },
                { key: 'checkLocation', label: '检查地点', value: '' },
                { key: 'isAvoid', label: '你（单位）是否申请回避', value: '' },
                { key: 'checker1', label: '检查人员1', value: '' },
                { key: 'checker2', label: '检查人员2', value: '' },
                { key: 'notice', label: '告知事项', value: '', fullWidth: true }
              ]
            }
          ]
        }
      ]
    }
  },
  methods: {
    scrollTo(anchor) {
      this.activeAnchor = anchor
      const element = document.getElementById(anchor)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@import './style.scss';
</style>
