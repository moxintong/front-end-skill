# 输出示例

## 生成的文件

```
detail-page/
├── index.vue          # 详情页
└── style.scss         # 样式文件
```

## index.vue

```vue
<template>
  <div class="detail-page">
    <!-- 锚点导航 -->
    <div class="anchor-nav">
      <el-menu :default-active="activeAnchor" mode="horizontal">
        <el-menu-item index="basic-info" @click="scrollTo('basic-info')">基本信息</el-menu-item>
        <el-menu-item index="detail-info" @click="scrollTo('detail-info')">详细信息</el-menu-item>
        <el-menu-item index="related-info" @click="scrollTo('related-info')">相关信息</el-menu-item>
      </el-menu>
    </div>
    
    <!-- 基本信息 -->
    <div id="basic-info" class="info-section">
      <h2 class="section-title">基本信息</h2>
      <div class="info-card">
        <div class="info-grid">
          <div class="info-item">
            <div class="info-label">单位名称</div>
            <div class="info-value">广州市XXXXXXXXX有限公司</div>
          </div>
          <div class="info-item">
            <div class="info-label">统一社会信用代码</div>
            <div class="info-value">91440101300000000H</div>
          </div>
          <div class="info-item">
            <div class="info-label">法定代表人</div>
            <div class="info-value">闵XX</div>
          </div>
          <div class="info-item">
            <div class="info-label">联系方式</div>
            <div class="info-value">18666666666</div>
          </div>
          <div class="info-item">
            <div class="info-label">所属区</div>
            <div class="info-value">广州市XX区XX街道XX巷（在营、开业、在册）</div>
          </div>
          <div class="info-item">
            <div class="info-label">企业地址</div>
            <div class="info-value">XX路XX号XX楼XX房（在营、开业、在册）</div>
          </div>
          <div class="info-item">
            <div class="info-label">企业状态</div>
            <div class="info-value">存续（在营、开业、在册）</div>
          </div>
          <div class="info-item">
            <div class="info-label">监管对象类型</div>
            <div class="info-value">工商营业机构</div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 详细信息 -->
    <div id="detail-info" class="info-section">
      <h2 class="section-title">详细信息</h2>
      <div class="info-card">
        <h3 class="sub-section-title">监管任务信息</h3>
        <div class="info-grid">
          <div class="info-item">
            <div class="info-label">检查类型</div>
            <div class="info-value">飞行检查</div>
          </div>
          <div class="info-item">
            <div class="info-label">本年度检查次数</div>
            <div class="info-value">312</div>
          </div>
          <div class="info-item">
            <div class="info-label">检查日期</div>
            <div class="info-value">2024-06-04</div>
          </div>
          <div class="info-item">
            <div class="info-label">检查时间</div>
            <div class="info-value">18:08-19:08</div>
          </div>
          <div class="info-item">
            <div class="info-label">是否正常经营</div>
            <div class="info-value">是</div>
          </div>
          <div class="info-item">
            <div class="info-label">本次检查监管业务</div>
            <div class="info-value">特种设备现场安全监管、食品销售风险分级、食品生产风险分级</div>
          </div>
        </div>
        
        <h3 class="sub-section-title">特种设备现场安全监管</h3>
        <div class="info-grid">
          <div class="info-item">
            <div class="info-label">检查类型</div>
            <div class="info-value">证后监督检查</div>
          </div>
          <div class="info-item">
            <div class="info-label">特种设备单位类别</div>
            <div class="info-value">使用、生产、经营</div>
          </div>
          <div class="info-item">
            <div class="info-label">特种设备类型</div>
            <div class="info-value">锅炉、压力容器、电梯</div>
          </div>
          <div class="info-item">
            <div class="info-label">联系人</div>
            <div class="info-value">——</div>
          </div>
          <div class="info-item">
            <div class="info-label">职务</div>
            <div class="info-value">——</div>
          </div>
          <div class="info-item">
            <div class="info-label">联系电话</div>
            <div class="info-value">——</div>
          </div>
          <div class="info-item">
            <div class="info-label">安全管理负责人</div>
            <div class="info-value">——</div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 相关信息 -->
    <div id="related-info" class="info-section">
      <h2 class="section-title">相关信息</h2>
      <div class="info-card">
        <h3 class="sub-section-title">告知</h3>
        <div class="info-grid">
          <div class="info-item">
            <div class="info-label">检查单位</div>
            <div class="info-value">广州市XX区市场监督管理局</div>
          </div>
          <div class="info-item">
            <div class="info-label">检查地点</div>
            <div class="info-value">XX路XX号XX楼XX</div>
          </div>
          <div class="info-item">
            <div class="info-label">你（单位）是否申请回避</div>
            <div class="info-value">否</div>
          </div>
          <div class="info-item">
            <div class="info-label">检查人员1</div>
            <div class="info-value">张三 <el-tag size="small">张三</el-tag></div>
          </div>
          <div class="info-item">
            <div class="info-label">检查人员2</div>
            <div class="info-value">李四 <el-tag size="small">李四</el-tag></div>
          </div>
        </div>
        <div class="info-item full-width">
          <div class="info-label">告知事项</div>
          <div class="info-value">我们是广州市市场监督管理局检查人员，现出示执法证件。我们依法对你（单位）进行日常监督检查，请予配合。依照法律规定，监督检查人员少于两人或者所出示的执法证件与身份不符的，你（单位）有权拒绝检查。</div>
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
      activeAnchor: 'basic-info'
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
```

## style.scss

```scss
/* 详情页样式 */
.detail-page {
  padding: 20px;
  background-color: #f5f7fa;
  
  /* 锚点导航 */
  .anchor-nav {
    margin-bottom: 30px;
    background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    padding: 0 20px;
    
    .el-menu {
      border-bottom: none;
    }
    
    .el-menu-item {
      font-size: 14px;
      padding: 0 20px;
      height: 60px;
      line-height: 60px;
      
      &:hover {
        color: #1890ff;
      }
      
      &.is-active {
        color: #1890ff;
        border-bottom: 2px solid #1890ff;
      }
    }
  }
  
  /* 信息区块 */
  .info-section {
    margin-bottom: 30px;
    
    /* 区块标题 */
    .section-title {
      position: relative;
      font-size: 18px;
      font-weight: 600;
      color: #333;
      margin-bottom: 20px;
      padding-left: 12px;
      
      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 4px;
        background-color: #1890ff;
        border-radius: 2px;
      }
    }
    
    /* 子区块标题 */
    .sub-section-title {
      font-size: 16px;
      font-weight: 500;
      color: #333;
      margin: 20px 0 15px 0;
      padding-left: 10px;
      border-left: 3px solid #1890ff;
    }
    
    /* 信息卡片 */
    .info-card {
      background-color: #fff;
      border-radius: 8px;
      box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
      padding: 20px;
    }
    
    /* 信息网格 */
    .info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin-bottom: 20px;
    }
    
    /* 信息项 */
    .info-item {
      &.full-width {
        grid-column: 1 / -1;
      }
      
      /* 标签 */
      .info-label {
        font-size: 14px;
        color: #666;
        margin-bottom: 8px;
        font-weight: 400;
      }
      
      /* 值 */
      .info-value {
        font-size: 14px;
        color: #333;
        line-height: 1.5;
        
        /* 处理标签 */
        .el-tag {
          margin-left: 8px;
        }
      }
    }
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .detail-page {
    padding: 10px;
    
    .info-section {
      .info-grid {
        grid-template-columns: 1fr;
        gap: 15px;
      }
      
      .info-card {
        padding: 15px;
      }
    }
  }
}
```
